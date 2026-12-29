import { expect, test } from '@playwright/test'

for (const reducedMotion of ['reduce','no-preference'] as const) {
  test(`frases em sequência e transição para o terraço (${reducedMotion})`, async ({page}) => {
    await page.emulateMedia({reducedMotion})
    await page.goto('/')
    const words = page.locator('.message span')
    await expect(words.first()).toHaveCSS('opacity','1')
    await expect(words.last()).toHaveCSS('opacity','0')
    await expect(words.last()).toHaveCSS('opacity','1')
    await page.locator('.intro button').click()
    await expect(page.locator('.intro button')).toBeDisabled()
    await expect(page.locator('.roof')).toBeAttached()
    await page.waitForFunction(() => {
      const intro = document.querySelector('.intro')
      if (!intro) return false
      const alpha = Number(getComputedStyle(intro).opacity)
      return alpha > .05 && alpha < .95
    }, undefined, {timeout:2000})
    await expect(page.locator('main')).toHaveAttribute('data-phase','closed')
    await expect(page.getByRole('button',{name:'Abrir presente'})).toBeFocused()
  })
}
