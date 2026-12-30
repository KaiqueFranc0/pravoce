import { expect, it } from 'vitest'
import { advance, initial, type Series } from './series'

const match: Series = {...initial,phase:'match'}

it('não conta jogadas antes da aposta nem enquanto o papel está aberto',()=>{
  expect(advance(initial,'win')).toBe(initial)
  const lost = advance(advance(match,'loss'),'loss')
  expect(lost.phase).toBe('result')
  expect(advance(lost,'win')).toBe(lost)
})

it('ignora empates na série, preserva a aposta e segue somando no jogo livre',()=>{
  let game = match
  for(const outcome of ['draw','loss','win','draw','draw'] as const) {
    game = advance(game,outcome)
    expect(game.phase).toBe('match')
  }
  game = advance(game,'win')
  expect(game.phase).toBe('result')
  game = {...game,phase:'free'}
  for(let i=0;i<100;i++) game=advance(game,'loss')
  expect(game).toEqual({phase:'free',wins:2,losses:1,score:{win:2,draw:3,loss:101}})
})
