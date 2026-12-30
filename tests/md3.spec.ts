import { expect, test } from '@playwright/test'

import { storageKey } from '../src/progress'
test.use({reducedMotion:'reduce'})

test('Sala A4 mantém a sequência completa com movimento reduzido',async ({page})=>{
  await page.addInitScript(key=>{
    Math.random=()=>0
    localStorage.setItem(key,JSON.stringify({version:2,scene:'floor3',giftOpen:true}))
  },storageKey)
  await page.goto('/')
  const paper = page.locator('.paper')
  await expect(paper).toBeVisible()
  await expect.poll(()=>paper.evaluate(el=>el.getAnimations()[0]?.playState)).toBe('finished')
  await page.getByRole('button',{name:'Aceitar desafio'}).click()
  const arms = page.locator('.arm')
  const play = async (gesture:string)=>{
    await page.getByRole('button',{name:gesture,exact:true}).click()
    await expect.poll(()=>arms.evaluateAll(els=>els.filter(el=>el.getAnimations().some(
      a=>a.playState==='running' && Number(a.effect?.getTiming().duration)>=1000
    )).length)).toBe(2)
    await expect(page.getByRole('status')).toHaveText('Um, dois…')
    await expect(page.getByRole('status')).toContainText('Vitória!')
  }
  await play('Papel')
  await play('Spock')
  await expect(page.locator('.won')).toBeVisible()
  await expect.poll(()=>page.locator('.paper,figure').evaluateAll(els=>
    els.map(el=>el.getAnimations()[0]?.playState)
  )).toEqual(['finished','finished'])
  await page.getByRole('button',{name:'Continuar jogando'}).click()
  await play('Papel')
  await expect(page.locator('mark').first()).toHaveText('3')
})
