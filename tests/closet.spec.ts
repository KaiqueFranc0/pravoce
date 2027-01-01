import {expect,test,type Page} from '@playwright/test'
import {storageKey} from '../src/progress'
import {quotes} from '../src/config/closet'

async function enter(page:Page,reduce=false){
  await page.addInitScript(key=>{
    if(!localStorage.getItem(key))localStorage.setItem(key,JSON.stringify({version:2,scene:'floor4',giftOpen:true}))
  },storageKey)
  await page.goto(reduce?'/?movimento=0':'/')
  await expect(page.locator('#tutorial')).toBeVisible()
  await page.locator('#play').click()
}

test('Falha do fundo não bloqueia a descida',async({page})=>{
  await page.route('**/flash/wide.png',route=>route.abort())
  await enter(page)
  await expect(page.getByRole('alert')).toBeVisible()
  await page.locator('#down').click()
  await expect(page.locator('main')).toHaveAttribute('data-scene','floor3',{timeout:12000})
})

for(const [width,height] of [[360,800],[390,844],[430,932],[1366,768],[1920,1080],[844,390]]){
  test('Cabine e falas '+width,async({page,browserName})=>{
    test.setTimeout(60000)
    await page.setViewportSize({width,height})
    const all=width===360
    await enter(page,all)
    const game=page.locator('.flash-closet')
    const show=page.locator('#show')
    const bubble=page.locator('#bubble')
    const doll=page.locator('#polly')
    const next=game.locator('.next')
    const capture=async(name:string)=>{
      if(browserName==='chromium'&&[390,1366].includes(width))
        await page.screenshot({path:'docs/closet/flash/integrado-'+width+'-'+name+'.png'})
    }
    await expect(show).toBeDisabled()
    await expect(doll).toHaveAttribute('src',/base.png$/)
    await page.locator('#help').click()
    await page.keyboard.press('Escape')
    const looks=all?[0,...Array.from({length:18},(_,i)=>i)]:[15]
    for(const [round,i] of looks.entries()){
      const expected=round===0?'Gostava mais das roupas que voce fazia':quotes[i].join(' ')
      const choices=[Math.floor(i/6),Math.floor(i/2)%3,i%2]
      for(const [row,n] of choices.entries()){
        if(n===2)await game.locator('.prev').nth(row).click()
        else for(let j=0;j<=n;j++)await next.nth(row).press('Enter')
      }
      const id=String(i+1).padStart(2,'0')
      await expect(doll).toHaveAttribute('src','/assets/dollhouse/flash/looks/'+id+'.png')
      if(!all){
        await page.waitForTimeout(450)
        await capture('escolha')
      }
      await show.click()
      if(!all){
        await expect(game).toHaveAttribute('data-state','advancing')
        await expect(bubble).toHaveCount(0)
      }
      await expect(game).toHaveAttribute('data-state','shown')
      if(!expected){
        await expect(bubble).toHaveCount(0)
        await page.locator('#again').click()
        await expect(game).toHaveAttribute('data-state','choosing')
        continue
      }
      await expect(bubble).toBeVisible()
      await expect(page.getByRole('status')).toHaveText(expected)
      const widths=await bubble.locator('text:not(.flower)').evaluateAll(nodes=>nodes.map(n=>(n as SVGTextElement).getComputedTextLength()))
      expect(Math.max(...widths),expected).toBeLessThan(117)
      if(!all){
        await page.waitForTimeout(300)
        await capture('resultado')
      }
      await page.locator('#again').click()
      await expect(doll).toHaveAttribute('src',/base.png$/)
      await expect(show).toBeDisabled()
      await expect(bubble).toHaveCount(0)
    }
  })
}
