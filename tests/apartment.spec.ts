import { expect, test, type Page } from '@playwright/test'
import { storageKey } from '../src/progress'
import { scoreKey } from '../src/scenes/NerdApartment/game'

async function enter(page:Page) {
  await page.addInitScript(key=>{
    if(!localStorage.getItem(key)) localStorage.setItem(key,JSON.stringify({version:2,scene:'floor3',giftOpen:true}))
  },storageKey)
  await page.goto('/')
  await expect(page.locator('.choices button')).toHaveCount(5)
}

for(const [width,height] of [[360,800],[390,844],[430,932],[1366,768],[1920,1080],[800,360]]){
  test('Partida no apartamento '+width,async({page,browserName})=>{
    await page.setViewportSize({width,height})
    await page.emulateMedia({reducedMotion:width===390||width===1366?'no-preference':'reduce'})
    await enter(page)
    const cards=page.locator('.choices button')
    const points=page.locator('dd')
    const replay=page.getByRole('button',{name:'Jogar de novo'})
    await expect(points).toHaveText(['0','0','0'])
    await page.evaluate(()=>Promise.all(document.getAnimations().map(a=>a.finished)))
    if(browserName==='chromium')await page.screenshot({path:'.local/preview/sala-'+width+'.png'})
    await cards.nth(3).evaluate((b:HTMLButtonElement)=>{b.click();b.click()})
    await expect(cards.first()).toBeDisabled()
    await expect(replay).toBeVisible()
    await expect(page.locator('.lizard').first()).toBeVisible()
    await expect(page.locator('.rule')).toContainText('Lagarto')
    const expected=(await points.allTextContents())
    expect(expected.map(Number).reduce((a,b)=>a+b,0)).toBe(1)
    await page.evaluate(()=>Promise.all(document.getAnimations().map(a=>a.finished)))
    const box=(await replay.boundingBox())!
    expect(box.y+box.height).toBeLessThanOrEqual(height+1)
    if(browserName==='chromium')await page.screenshot({path:'.local/preview/rodada-'+width+'.png'})
    await page.reload()
    await expect(points).toHaveText(expected)
    await expect(cards.first()).toBeFocused()
    await page.keyboard.press('Enter')
    await expect(replay).toBeVisible()
    await replay.click()
    await expect(cards.first()).toBeEnabled()
    expect((await points.allTextContents()).map(Number).reduce((a,b)=>a+b,0)).toBe(2)
  })
}

test('Sair durante a preparação cancela apenas a rodada pendente',async({page})=>{
  await page.emulateMedia({reducedMotion:'no-preference'})
  await page.route('**/nerd-apartment/sala.webp',route=>route.abort())
  await enter(page)
  await page.locator('.choices button').first().click()
  await page.locator('.again').click()
  const before=await page.evaluate(key=>localStorage.getItem(key),scoreKey)
  expect(before).toBeTruthy()
  await page.locator('.choices button').nth(2).click()
  await page.locator('#stairs').click()
  await expect(page.locator('main')).toHaveAttribute('data-scene','floor2',{timeout:12000})
  expect(await page.evaluate(key=>localStorage.getItem(key),scoreKey)).toBe(before)
})
