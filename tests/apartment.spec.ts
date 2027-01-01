import { expect, test, type Page } from '@playwright/test'
import { storageKey } from '../src/progress'
import { scoreKey } from '../src/scenes/NerdApartment/game'

async function enter(page:Page) {
  await page.addInitScript(key=>{
    Math.random=()=>0
    if(!localStorage.getItem(key)) localStorage.setItem(key,JSON.stringify({version:2,scene:'floor3',giftOpen:true}))
  },storageKey)
  await page.goto('/')
  await page.getByText('Aceitar desafio').click()
  await expect(page.locator('.choices button')).toHaveCount(5)
}

for(const [width,height] of [[360,800],[390,844],[430,932],[1366,768],[1920,1080],[800,360]]){
  test('Partida no apartamento '+width,async({page,browserName})=>{
    await page.setViewportSize({width,height})
    await page.emulateMedia({reducedMotion:width===390||width===1366?'no-preference':'reduce'})
    await enter(page)
    const cards=page.locator('.choices button')
    const points=page.locator('.score mark')
    const win=width===390||width===1920||width===800
    await expect(points).toHaveText(['0','0','0'])
    await cards.first().evaluate((b:HTMLButtonElement)=>{b.click();b.click()})
    await expect(cards.first()).toBeDisabled()
    await expect(points).toHaveText(['0','1','0'])
    await expect(cards.first()).toBeEnabled()
    await cards.nth(win?1:3).click()
    await expect(cards.first()).toBeEnabled()
    await expect(page.locator('.round-message')).toContainText(win?'Papel':'Lagarto')
    if(!win) await expect(page.locator('.lizard').first()).toBeVisible()
    const box=(await cards.first().boundingBox())!
    expect(box.y+box.height).toBeLessThanOrEqual(height+1)
    if(browserName==='chromium')await page.screenshot({path:'.local/preview/rodada-'+width+'.png'})
    await page.reload()
    await expect(points).toHaveText(win?['1','1','0']:['0','1','1'])
    await expect(cards.first()).toBeFocused()
    await cards.nth(win?4:2).press('Enter')
    const result=page.locator(win?'.won':'.lost')
    await expect(result).toBeVisible()
    await page.reload()
    await expect(result).toBeVisible()
    await page.evaluate(()=>Promise.all(document.getAnimations().map(a=>a.finished)))
    if(browserName==='chromium')await page.screenshot({path:'.local/preview/resultado-'+width+'.png'})
    await page.getByText('Continuar jogando').click()
    await cards.first().click()
    await expect(points).toHaveText(win?['2','2','0']:['0','2','2'])
    await page.reload()
    await expect(page.getByText('JOGO LIVRE')).toBeVisible()
  })
}

test('Sair durante a preparação cancela apenas a rodada pendente',async({page})=>{
  await page.route('**/nerd-apartment/sala.webp',route=>route.abort())
  await enter(page)
  const before=await page.evaluate(key=>localStorage.getItem(key),scoreKey)
  expect(before).toBeTruthy()
  await page.locator('.choices button').nth(2).click()
  await page.locator('#stairs').click()
  await expect(page.locator('main')).toHaveAttribute('data-scene','floor2',{timeout:12000})
  expect(await page.evaluate(key=>localStorage.getItem(key),scoreKey)).toBe(before)
})

test('Menu de revisitação preserva o placar e a saída',async({page})=>{
  await page.addInitScript(key=>localStorage.setItem(key,JSON.stringify({
    version:2,scene:'floor3',giftOpen:true,completed:true
  })),storageKey)
  await page.goto('/')
  await page.getByText('Aceitar desafio').click()
  await page.evaluate(()=>document.fonts.ready)
  await expect.poll(()=>page.evaluate(()=>Array.from(document.fonts).some(f=>f.family==='Anton'&&f.status==='loaded'))).toBe(true)
  const menu=page.locator('.floor-menu')
  for(const [width,height] of [[360,800],[390,844],[430,932],[800,360],[1366,768],[1920,1080]]){
    await page.setViewportSize({width,height})
    const m=(await menu.boundingBox())!
    for(const selector of ['.score','.exit']){
      const r=(await page.locator(selector).boundingBox())!
      expect(m.x+m.width<=r.x||m.y+m.height<=r.y).toBe(true)
    }
  }
  await menu.click()
  await expect(page.locator('.places')).toBeVisible()
})
