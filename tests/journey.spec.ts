import { expect, test } from '@playwright/test'
import { intro } from '../src/config/messages'

for (const [width,height] of [[390,844],[1366,768]]) {
  test(`introdução e cinco descidas em ${width}x${height}`, async ({ page },info) => {
    test.setTimeout(85000)
    const errors:string[] = []
    page.on('pageerror',e=>errors.push(e.message))
    await page.setViewportSize({ width,height })
    await page.goto('/')
    const main = page.locator('main')
    const capture = async (name:string) => {
      if (info.project.name === 'chrome') await page.screenshot({path:`.local/preview/${width}-final-${name}.jpg`,quality:90})
    }
    await expect(page.locator('.message p')).toHaveText(intro)
    await page.getByText('Continuar').waitFor()
    await page.evaluate(() => Promise.all(document.getAnimations().map(a=>a.finished)))
    await capture('intro')
    await page.getByText('Continuar').click()
    await page.waitForSelector('[data-phase=closed]')
    await page.evaluate(() => Promise.all(document.getAnimations().map(a=>a.finished)))
    await capture('gift')
    await page.getByText('Abrir presente').click()
    await page.waitForSelector('[data-phase=open]')
    await capture('key')
    for(const destination of ['floor4','floor3','floor2','floor1','ground']){
      const button = page.getByRole('button',{name:'Descer a escada'})
      await button.dblclick()
      await expect(main).toHaveAttribute('data-phase',info.project.name==='chrome' ? 'descending' : /^(animated|descending)$/)
      if (info.project.name==='chrome') {
        const clip = await page.locator('video').evaluate((v: HTMLVideoElement) => [v.videoWidth,v.videoHeight,v.duration])
        expect(clip).toEqual(width<height ? [540,1152,5] : [1280,720,5])
      }
      await page.waitForTimeout(680)
      await capture(destination+'-stairs')
      if (info.project.name==='chrome') {
        await page.waitForFunction(() => (document.querySelector('video')?.currentTime ?? 0) >= 3.95, undefined, {timeout:6000})
        await capture(destination+'-door')
      }
      await expect(main).toHaveAttribute('data-scene',destination,{timeout:7000})
      await expect(main).toHaveAttribute('data-phase','landing')
      await expect(page.locator('.door-reveal')).toHaveCount(0)
      if(destination==='floor4'){
        await expect(page.locator('.garment')).toHaveCount(6)
        await expect(page.locator('#stairs')).toBeFocused()
        await page.evaluate(() => Promise.all(document.getAnimations().map(a=>a.finished)))
      }
      await capture(destination)
      if(destination==='floor2'){
        await page.reload()
        await expect(main).toHaveAttribute('data-scene',destination)
      }
      // Celular percorre a rota livre. Desktop participa de cada atividade.
      if(width===1366){
        if(destination==='floor4'){
          const jacket=page.locator('#jacket')
          for(const key of ['Enter','ArrowRight','Enter']) await jacket.press(key)
          await expect(jacket).toHaveAttribute('aria-pressed','true')
        }else if(destination==='floor3'){
          await page.getByText('Aceitar desafio').click()
          await page.locator('.choices button').first().click()
          await expect(page.locator('.round-message')).toContainText('Pedra')
        }else if(destination==='floor2'){
          for(let i=0;i<3;i++) await page.locator('.back:enabled').last().click()
          await page.locator('.tarot footer .gold').click()
          await page.locator('#paper .gold').click()
        }else if(destination==='floor1'){
          await page.locator('[data-side=a]').click()
          await page.locator('.copy .primary').click()
          await page.locator('dialog .primary').click()
        }
      }
    }
    await expect(page.locator('.floor-menu')).toHaveCount(0)
    await page.locator('#envelope').click()
    await expect(page.locator('.ground dialog')).toBeVisible({timeout:11000})
    await page.locator('#skip').click()
    await page.locator('.ground .primary').click()
    await page.getByText('Reiniciar experiência').click()
    await page.getByText('Apagar e recomeçar').click()
    await expect(main).toHaveAttribute('data-phase','intro')
    expect(errors).toEqual([])
  })
}
