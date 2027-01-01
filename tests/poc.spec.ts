import { test, expect, type Page } from '@playwright/test'

function phase(page:Page, value:string) {
  return expect(page.locator('main')).toHaveAttribute('data-phase', value, {timeout:8000})
}
for (const [width,height] of [[360,800],[390,844],[430,932],[1366,768],[1920,1080]]) {
  test(`abertura e descida em ${width}×${height}`, async ({page}, info) => {
    const errors:string[] = []
    page.on('pageerror', e => errors.push(e.message))
    await page.setViewportSize({width,height})
    await page.goto('/')
    await phase(page,'intro')
    await page.locator('.intro button').click()
    await phase(page,'closed')
    const chrome = info.project.name === 'chrome'
    const shot = async (name:string) => {
      if (chrome) await page.screenshot({path:`.local/preview/${width}-${name}.jpg`, quality:92})
    }
    if (chrome) await expect(page.locator('.present')).toHaveAttribute('data-render','glb',{timeout:10000})
    await page.waitForLoadState('load')
    await shot('presente')
    const button = page.locator('.action')
    expect((await button.boundingBox())!.height).toBeGreaterThanOrEqual(44)
    if (width<500) await page.locator('.hit').dblclick()
    else await button.press('Enter')
    await phase(page,'open')
    await expect(button).toHaveAccessibleName('Descer a escada')
    await shot('chave')
    await button.evaluate((b:HTMLElement) => { b.click(); b.click() })
    await expect(page.locator('main')).toHaveAttribute('data-phase',/^(descending|animated)$/)
    const mode = await page.locator('main').getAttribute('data-phase')
    console.log(info.project.name,width,mode)
    if (chrome) expect(mode).toBe('descending')
    if (chrome) {
      const player = page.locator('video')
      expect(await player.evaluate((v: HTMLVideoElement) => v.duration)).toBe(5)
      await page.waitForFunction(() => (document.querySelector('video')?.currentTime ?? 0) > .56)
      await shot('descida')
    }
    await phase(page,'landing')
    await expect(page.locator('.door-reveal')).toHaveCount(0)
    await shot('chegada')
    await expect(page.locator('#play')).toBeFocused()
    await expect(page.locator('main')).toHaveAttribute('data-scene','floor4')
    expect(errors).toEqual([])
  })
}

test('recupera abertura, descida interrompida e chegada', async ({page}) => {
  await page.goto('/')
  await page.locator('.intro button').click()
  await phase(page,'closed')
  await page.locator('.action').click()
  await page.reload()
  await phase(page,'open')
  await page.locator('.action').click()
  await expect(page.locator('main')).toHaveAttribute('data-phase',/^(descending|animated)$/)
  await page.reload()
  await phase(page,'landing')
  await page.reload()
  await phase(page,'landing')
})

test('rotação mantém uma única descida animada mesmo com movimento reduzido', async ({page}) => {
  await page.emulateMedia({ reducedMotion:'reduce' })
  await page.setViewportSize({width:360,height:800})
  const videos:string[] = []
  page.on('request', r => { if (r.url().endsWith('.mp4')) videos.push(r.url()) })
  await page.goto('/')
  await page.locator('.intro button').click()
  await phase(page,'closed')
  await page.locator('.action').press('Enter')
  await phase(page,'open')
  await page.setViewportSize({width:800,height:360})
  await expect(page.getByRole('button')).toHaveCount(1)
  await page.getByRole('button',{name:'Descer a escada'}).press('Enter')
  await expect(page.locator('main')).toHaveAttribute('data-phase',/^(descending|animated)$/)
  await phase(page,'landing')
  expect(videos.length).toBeGreaterThan(0)
})

test('falha de vídeo e modelo não impede a descida', async ({page}) => {
  await page.route(/(\.mp4|\.glb|-motion\.webp)$/, route => route.abort())
  await page.goto('/')
  await page.locator('.intro button').click()
  await phase(page,'closed')
  await page.locator('.action').click()
  await phase(page,'open')
  await expect(page.locator('.present img')).toHaveAttribute('src', /open.webp/)
  await page.locator('.action').click()
  await phase(page,'still')
  await phase(page,'landing')
})

test('sem WebGL a chave aparece no poster', async ({page}) => {
  await page.addInitScript(() => {
    Object.defineProperty(HTMLCanvasElement.prototype, 'getContext', { value: () => null })
  })
  await page.goto('/')
  await page.locator('.intro button').click()
  await phase(page,'closed')
  await page.locator('.action').click()
  await expect(page.locator('.present img')).toHaveAttribute('src', /opening.webp/)
  await phase(page,'open')
  await expect(page.locator('.present img')).toHaveAttribute('src', /open.webp/)
})

test('espera a chegada ficar pronta e suporta bloqueio de reprodução', async ({page}) => {
  await page.addInitScript(() => {
    HTMLMediaElement.prototype.play = () => Promise.reject(new Error('Playback blocked'))
  })
  let release!: () => void
  const delayed = new Promise<void>(resolve => { release = resolve })
  await page.route('**/*-end.webp', async route => {
    await delayed
    await route.continue()
  })
  await page.goto('/')
  await page.locator('.intro button').click()
  await phase(page,'closed')
  await page.locator('.action').click()
  await phase(page,'open')
  await page.locator('.action').click()
  await phase(page,'waiting')
  await expect(page.locator('.action')).toBeDisabled()
  release()
  await phase(page,'animated')
  const frame = await page.screenshot()
  await page.waitForTimeout(700)
  expect(frame.equals(await page.screenshot())).toBe(false)
  await phase(page,'landing')
})

test('anima a abertura e toca a descida com movimento reduzido no sistema',async ({page}) => {
  await page.emulateMedia({ reducedMotion:'reduce' })
  await page.setViewportSize({width:390,height:844})
  await page.goto('/')
  await page.locator('.intro button').click()
  await phase(page,'closed')
  await page.locator('.action').click()
  await phase(page,'opening')
  await expect(page.locator('.action')).toBeDisabled()
  const frame = await page.screenshot()
  await page.waitForTimeout(670)
  expect(frame.equals(await page.screenshot())).toBe(false)
  await phase(page,'open')
  await page.getByRole('button',{name:'Descer a escada'}).click()
  await expect(page.locator('main')).toHaveAttribute('data-phase',/^(descending|animated)$/)
  await phase(page,'landing')
})
