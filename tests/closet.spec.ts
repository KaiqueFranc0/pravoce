import { expect, test, type Page } from '@playwright/test'
import { storageKey } from '../src/progress'

async function openFloor(page:Page) {
  await page.addInitScript(key => {
    if (!localStorage.getItem(key)) localStorage.setItem(key,JSON.stringify({
      version:2, scene:'floor4', giftOpen:true, transition:null,
    }))
  },storageKey)
  await page.goto('/')
  await expect(page.locator('main')).toHaveAttribute('data-scene','floor4')
}

test('Falha do armário não impede descer', async ({page}) => {
  await page.route('**/dollhouse/casinha.webp',route => route.abort())
  await openFloor(page)
  await expect(page.getByRole('alert')).toBeVisible()
  await page.getByRole('button',{name:'Descer a escada'}).click()
  await expect(page.locator('main')).toHaveAttribute('data-scene','floor3',{timeout:12000})
})

for (const [width, height] of [[360,800],[390,844],[430,932],[1366,768],[1920,1080]]) {
  test('Jaqueta rosa ' + width, async ({ page, browserName }) => {
    await page.setViewportSize({ width, height })
    await openFloor(page)
    const jacket = page.locator('#jacket')
    await expect(jacket).toHaveCSS('z-index', '2')
    await page.evaluate(() => Promise.all(Array.from(document.images, img => img.decode())))
    const box = (await jacket.boundingBox())!
    const stage = (await page.locator('.stage').boundingBox())!
    const x = stage.x + stage.width * (width < height ? .528 : .495)
    const y = stage.y + stage.height * (width < height ? .52 : .48)
    const sx = box.x + box.width / 2
    const sy = box.y + box.height / 2
    await jacket.click()
    await expect(jacket).toHaveAttribute('aria-pressed','false')
    await page.mouse.move(sx,sy)
    await page.mouse.down()
    await page.mouse.move(x,height * .82,{steps:6})
    await page.mouse.up()
    await expect.poll(async () => Math.abs((await jacket.boundingBox())!.x-box.x)).toBeLessThan(1)
    if (browserName === 'chromium' && width < height) {
      const session = await page.context().newCDPSession(page)
      await session.send('Emulation.setTouchEmulationEnabled',{enabled:true})
      await session.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:sx,y:sy}]})
      await session.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x,y}]})
      await session.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]})
    } else {
      await page.mouse.move(sx,sy)
      await page.mouse.down()
      await page.mouse.move(x,y,{steps:8})
      await page.mouse.up()
    }
    await expect(jacket).toHaveAttribute('aria-pressed','true')
    await expect(page.getByRole('status')).toContainText('minha cara')
    await page.locator('#thought').click()
    await jacket.press('Enter')
    await jacket.press('ArrowRight')
    await jacket.press('Enter')
    await expect(jacket).toHaveAttribute('aria-pressed','true')
    await page.setViewportSize({width:height,height:width})
    await expect(jacket).toHaveAttribute('aria-pressed','true')
    await page.locator('#stairs').click()
    await expect(page.locator('main')).toHaveAttribute('data-phase',/^(animated|descending)$/)
    await expect(page.locator('main')).toHaveAttribute('data-scene','floor3',{timeout:8000})
    await expect(page.locator('.closet')).toHaveCount(0)
  })
}

for (const [width,height] of [[360,800],[390,844],[430,932],[1366,768],[1920,1080]]) {
  test('Nove combinações e troca de categoria '+width, async ({page,browserName}) => {
    await page.setViewportSize({width,height})
    await page.emulateMedia({ reducedMotion:'reduce' })
    await openFloor(page)
    const garments = page.locator('.garment')
    await expect(garments).toHaveCount(6)
    const stage = (await page.locator('.stage').boundingBox())!
    const mobile = width < height
    const x = stage.x + stage.width * (mobile ? .527 : .496)
    const chest = stage.y + stage.height * (mobile ? .52 : .48)
    const waist = stage.y + stage.height * (mobile ? .56 : .54)
    const touch = mobile && browserName==='chromium' ? await page.context().newCDPSession(page) : null
    if (touch) await touch.send('Emulation.setTouchEmulationEnabled',{enabled:true})
    async function wear(id:string,y:number) {
      const button = page.locator('#'+id)
      const box = (await button.boundingBox())!
      const sx = box.x+box.width/2
      const sy = box.y+box.height/2
      if (touch) {
        await touch.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:sx,y:sy}]})
        await touch.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x,y}]})
        await touch.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]})
      } else {
        await page.mouse.move(sx,sy)
        await page.mouse.down()
        await page.mouse.move(x,y,{steps:3})
        await page.mouse.up()
      }
    }
    const dressed = page.locator('.garment[aria-pressed=true]')
    await wear('shorts',stage.y+stage.height*.37)
    await expect(dressed).toHaveCount(0)
    for(const top of ['star','jacket','ruffles']) {
      await wear(top,chest)
      const fitted = page.locator('#outfit .fabric[data-piece="'+top+'"]')
      await expect(fitted).toBeVisible()
      await expect(fitted.locator(':scope > g[transform]')).toHaveCount(2)
      for(const bottom of ['lilac','pink','shorts']) {
        await wear(bottom,waist)
        await expect(dressed).toHaveCount(2)
        await expect(page.locator('#'+top)).toHaveAttribute('aria-pressed','true')
        await expect(page.locator('#'+bottom)).toHaveAttribute('aria-pressed','true')
        const [upperLayer, lowerLayer] = await page.evaluate(([upper, lower]) =>
          [upper, lower].map(id => Number(getComputedStyle(document.getElementById(id)!).zIndex)),
          [top, bottom])
        expect(upperLayer).toBeGreaterThan(lowerLayer)
        await expect(page.locator('#outfit .fabric:last-child')).toHaveAttribute('data-piece',top)
        if (browserName==='chromium' && bottom==='shorts' && (width===390 || width===1366)) {
          await page.screenshot({path:'.local/preview/closet-integrado-'+width+'-'+top+'.jpg',quality:95})
        }
      }
    }
    await page.locator('#thought').click()
    await expect(dressed).toHaveCount(0)
    const skirt = page.locator('#pink')
    for(const key of ['Enter','ArrowLeft','Escape']) await skirt.press(key)
    await expect(dressed).toHaveCount(0)
    for(const key of ['Enter','ArrowLeft','Enter']) await skirt.press(key)
    await expect(skirt).toHaveAttribute('aria-pressed','true')
    await page.reload()
    await expect(garments).toHaveCount(6)
    await expect(dressed).toHaveCount(0)
  })
}
