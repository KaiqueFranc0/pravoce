import {test,expect} from '@playwright/test'
import {storageKey} from '../src/progress'
import {musicHintKey} from '../src/config/playlists'
import {scoreKey} from '../src/scenes/NerdApartment/game'
import {tarotKey} from '../src/scenes/Tarot/draw'

for(const [width,height] of [[390,844],[1366,768],[360,800],[430,932],[1920,1080]]){
  test('Carta, revisitação e reinício '+width,async({page},info)=>{
    test.setTimeout(55000)
    const motion=width===390||width===1366
    await page.setViewportSize({width,height})
    await page.emulateMedia({reducedMotion:motion?'no-preference':'reduce'})
    await page.addInitScript(([key,score])=>{
      if(localStorage.getItem('controle'))return
      localStorage.setItem('controle','preservar')
      localStorage.setItem(key,JSON.stringify({version:2,scene:'ground',giftOpen:true}))
      localStorage.setItem(score,JSON.stringify({win:7,loss:1,draw:0}))
    },[storageKey,scoreKey])
    const shot=async(name:string)=>{
      if(motion&&info.project.name==='chrome')await page.screenshot({path:'docs/terreo/integrado-'+name+'-'+width+'.png'})
    }
    await page.goto('/?movimento=auto')
    await page.waitForSelector('#envelope')
    await expect(page.locator('.ground header')).toHaveCount(0)
    await expect(page.locator('.floor-menu')).toHaveCount(0)
    if(motion)await page.waitForTimeout(2300)
    await shot('chegada')
    await page.locator('#envelope').click()
    if(motion){
      await page.waitForSelector('.ground video,.ground>img')
      await page.waitForTimeout(1250)
      await shot('abertura')
      await page.waitForSelector('#skip')
      await expect(page.locator('#message p:last-child span:last-child')).toHaveCSS('opacity','0')
      await expect(page.locator('#particles')).toHaveCount(0)
      await expect(page.locator('.ground .primary')).toHaveCount(0)
      if(width===390)await page.reload()
    }
    await page.waitForSelector('canvas#particles',{timeout:12000})
    await expect(page.locator('#message p:last-child span:last-child')).toHaveCSS('opacity','1')
    const particles=page.locator('#particles')
    const frame=()=>particles.evaluate((canvas:HTMLCanvasElement)=>canvas.toDataURL().length)
    const start=await frame()
    await page.waitForTimeout(motion?1350:100)
    const finish=await frame()
    expect(finish).toBeGreaterThan(10000)
    expect(start!==finish).toBe(motion)
    await shot('carta')
    await page.getByText('Fechar').click()
    await page.locator('#envelope').click()
    await expect(page.locator('#particles')).toHaveCount(0)
    await page.locator('.ground .primary').click()
    await page.reload()
    await expect(page.locator('.places')).toBeVisible()
    await shot('menu')
    for(const [i,scene] of ['rooftop','floor4','floor3','floor2','floor1','ground'].entries()){
      await page.locator('.places button').nth(i).click()
      await expect(page.locator('main')).toHaveAttribute('data-scene',scene)
      if(scene==='floor4')await page.locator('#play').click()
      if(scene==='floor3'){
        await page.getByText('Aceitar desafio').click()
        await expect(page.locator('.score mark').first()).toHaveText('7')
      }
      if(scene==='floor1'){
        await page.locator('[data-side=a]').click()
        await expect(page.locator('#warning')).toHaveText('Você pode voltar à sala musical quando quiser.')
        await page.keyboard.press('Escape')
      }
      if(scene==='ground')await page.getByText('Fechar').click()
      await page.locator('.floor-menu').click()
    }
    await page.getByText('Reiniciar experiência').click()
    await page.getByText('Cancelar').click()
    await page.getByText('Reiniciar experiência').click()
    await page.getByText('Apagar e recomeçar').click()
    await expect(page.locator('main')).toHaveAttribute('data-scene','intro')
    expect(await page.evaluate(keys=>keys.map(k=>localStorage.getItem(k)),[storageKey,scoreKey,tarotKey,musicHintKey,'controle'])).toEqual([null,null,null,null,'preservar'])
  })
}
