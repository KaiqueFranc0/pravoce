import {expect,test} from '@playwright/test'
import {storageKey} from '../src/progress'
import {tarotKey} from '../src/scenes/Tarot/draw'

for (const [width,height] of [[390,844],[1366,768],[360,800],[430,932],[1920,1080]]) {
  test('Tarot '+width,async({page},info)=>{
    test.setTimeout(80000)
    await page.setViewportSize({width,height})
    await page.emulateMedia({reducedMotion:width===390||width===1366?'no-preference':'reduce'})
    await page.addInitScript(key=>{
      if(!localStorage.getItem(key))localStorage.setItem(key,JSON.stringify({version:2,giftOpen:true,scene:'floor2'}))
    },storageKey)
    await page.goto('/')
    const state=()=>page.evaluate(key=>JSON.parse(localStorage.getItem(key)!),tarotKey)
    const pick=()=>page.locator('.tarot .back:enabled').last().click()
    await page.waitForSelector('.back:enabled')
    if(info.project.name==='chrome')await page.screenshot({path:'.local/preview/sol-integrado-'+width+'.png'})
    const id=(await state()).id
    await pick()
    await pick()
    await page.reload()
    await expect(page.locator('.flip')).toHaveCount(2,{timeout:9000})
    expect((await state()).id).toBe(id)
    await expect(page.locator('.tarot footer')).toBeHidden()
    await pick()
    await page.waitForSelector('.tarot footer')
    expect((await state()).history).toEqual([id])
    await page.reload()
    await page.locator('.tarot footer .gold').click({timeout:10000})
    await expect(page.locator('#paper')).toBeVisible()
    expect((await state()).history).toEqual([id])
    if(width===360){
      await page.locator('#paper .gold').click()
      for(let i=1;i<6;i++){
        await page.locator('.tarot .next').click()
        await pick();await pick();await pick()
        await page.waitForSelector('.tarot footer')
      }
      const h=(await state()).history
      expect(new Set(h.slice(0,5)).size).toBe(5)
      expect(h[5]).not.toBe(h[4])
      await page.locator('.tarot .next').click()
      await page.locator('.descent').click()
    }else await page.locator('.dialogStairs').click()
    await expect(page.locator('main')).toHaveAttribute('data-scene','floor1',{timeout:12000})
  })
}
