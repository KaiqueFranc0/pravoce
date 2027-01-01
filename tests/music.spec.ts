import { test, expect, type Page } from '@playwright/test'
import { storageKey } from '../src/progress'
import { aviso, playlists } from '../src/config/playlists'

async function enter(page:Page, path='/?movimento=auto') {
  await page.addInitScript(key=>{
    if(!localStorage.getItem(key))localStorage.setItem(key,JSON.stringify({version:2,scene:'floor1',giftOpen:true}))
  },storageKey)
  await page.goto(path)
  await page.locator('.music-room').waitFor()
}

test('Sala local mantém a sequência completa mesmo com redução no sistema',async({page})=>{
  await page.emulateMedia({reducedMotion:'reduce'})
  await enter(page,'/')
  await expect(page.locator('.music-room')).toHaveCSS('animation-duration','2s')
  await page.locator('[data-side=a]').click()
  const vinyl = page.locator('.platter .disc')
  await expect(vinyl).toBeVisible()
  await expect(page.locator('dialog')).toHaveCount(0)
  await expect.poll(()=>vinyl.evaluate(el=>getComputedStyle(el).transform)).not.toBe('none')
  await expect.poll(()=>page.locator('.arm').evaluate(el=>el.getAnimations().length),{intervals:[50]}).toBeGreaterThan(0)
  await expect(page.locator('dialog')).toBeVisible()
  await expect(vinyl).toHaveCSS('animation-name','music-spin')
  const start = await vinyl.evaluate(el=>getComputedStyle(el).rotate)
  await expect.poll(()=>vinyl.evaluate(el=>getComputedStyle(el).rotate)).not.toBe(start)
})

for(const [width,height] of [[390,844],[1366,768],[360,800],[430,932],[1920,1080],[844,390]]){
  test('Discos e retomada '+width,async({page},info)=>{
    test.setTimeout(45000)
    await page.setViewportSize({width,height})
    await page.emulateMedia({reducedMotion:width===390||width===1366?'no-preference':'reduce'})
    await enter(page)
    await expect(page.locator('.music-room')).toHaveAttribute('data-motion',width===390||width===1366?'full':'reduced')
    const capture = async (name:string)=>{
      await page.evaluate(()=>Promise.all([...document.images].map(i=>i.decode())))
      await page.evaluate(()=>Promise.allSettled(document.getAnimations().filter(a=>a.effect?.getTiming().iterations!==Infinity).map(a=>a.finished)))
      if(info.project.name==='chrome'&&[390,1366].includes(width))
        await page.screenshot({path:'docs/musica/integrada-'+name+'-'+width+'.png'})
    }
    await expect(page.locator('.hint')).toBeVisible()
    await capture('sala')
    for(const side of ['a','b'] as const){
      const button=page.locator('[data-side='+side+']')
      await button.click()
      await expect(page.locator('#name')).toHaveText(playlists[side].titulo)
      await capture(side)
      await expect(page.locator('dialog')).toBeVisible()
      await expect(page.locator('#warning')).toHaveText(aviso.texto)
      await expect(page.locator('.hint')).toHaveCount(0)
      await expect(page.locator('.platter .disc')).toHaveCount(1)
      await expect(page.locator('.platter .spinning')).toHaveClass(side==='a'?/one/:/two/)
      if (!playlists[side].url) {
        await page.locator('.cta').click()
        await expect(page.getByRole('status')).toHaveText(aviso.pendente)
      }
      if(side==='b'){
        await page.reload()
        await expect(page.locator('#name')).toHaveText(playlists[side].titulo)
      }
      await page.locator('#back').click()
      await expect(page.locator('dialog')).not.toBeVisible()
      await expect(button).toBeFocused()
    }
    await page.reload()
    await expect(page.locator('.records')).toBeVisible()
    await expect(page.locator('.hint')).toHaveCount(0)
    await page.locator('.music-stairs').click()
    await expect(page.locator('main')).toHaveAttribute('data-scene','ground',{timeout:12000})
  })
}

test('Confirmação de ambas as playlists com navegação interceptada',async({context,page})=>{
  const urls=['A','B'].map(letter=>'https://open.spotify.com/playlist/'+letter.repeat(22))
  const visits:string[]=[]
  await context.route('https://open.spotify.com/**',route=>{
    visits.push(route.request().url())
    return route.fulfill({body:'Teste local',contentType:'text/html'})
  })
  await page.route('**/src/config/playlists.ts*',async route=>{
    const response=await route.fetch()
    let i=0
    const body=(await response.text()).replace(/url:\s*"[^"]*"/g,()=> 'url: "'+urls[i++]+'"')
    await route.fulfill({response,body})
  })
  await enter(page)
  for(let i=0;i<2;i++){
    await page.locator('.records button').nth(i).press('Enter')
    await expect(page.locator('dialog')).toBeVisible()
    await page.keyboard.press('Escape')
    await expect(page.locator('dialog')).toHaveCount(0)
    expect(visits).toHaveLength(i)
    await page.locator('.records button').nth(i).press('Enter')
    const popup=context.waitForEvent('page',{timeout:5000})
    await page.locator('dialog a').click()
    const tab=await popup
    await tab.waitForLoadState()
    expect(await tab.evaluate(()=>window.opener===null)).toBe(true)
    expect(visits[i]).toBe(urls[i])
    await tab.close()
    await page.reload()
    await expect(page.locator('#name')).toHaveText(i?playlists.b.titulo:playlists.a.titulo)
    await page.locator('#back').click()
    await expect(page.locator('dialog')).toHaveCount(0)
    await expect(page.locator('.records button').nth(i)).toBeFocused()
  }
})
