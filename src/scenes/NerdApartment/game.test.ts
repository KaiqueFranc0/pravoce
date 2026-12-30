import { afterEach, expect, it, vi } from 'vitest'
import { drawGesture, gestures, loadScore, resolveRound, scoreKey } from './game'

import {advance, loadSeries, storeSeries} from './series'

afterEach(()=>vi.unstubAllGlobals())

// Ordem das colunas: Pedra, Papel, Tesoura, Lagarto e Spock.
const matrix=['DLWWL','WDLLW','LWDWL','LWLDW','WLWLD']
gestures.forEach((player,i)=>gestures.forEach((rival,j)=>{
  it(player+' contra '+rival,()=>{
    const round=resolveRound(player,rival)
    expect(round.outcome).toBe(({W:'win',L:'loss',D:'draw'} as Record<string,string>)[matrix[i][j]])
    expect(round.rule).toContain(player)
    expect(round.rule).toContain(rival)
    expect(resolveRound(rival,player).rule).toBe(round.rule)
  })
}))
it('divide o intervalo em cinco partes iguais e permite repetir jogadas',()=>{
  const totals=gestures.map(()=>0)
  for(let i=0;i<10000;i++) totals[gestures.indexOf(drawGesture(()=>i/10000))]++
  expect(totals).toEqual([2000,2000,2000,2000,2000])
  expect(drawGesture(()=>0.99999)).toBe('Spock')
  expect(drawGesture(()=>0.99999)).toBe('Spock')
})
it('recupera resultados e tolera dados inválidos',()=>{
  const storage=new Map<string,string>()
  vi.stubGlobal('localStorage',{getItem:storage.get.bind(storage),setItem:storage.set.bind(storage)})
  for (const value of ['{','null','{"win":1,"loss":-2,"draw":0}']) {
    storage.set(scoreKey,value)
    expect(loadScore()).toEqual({win:0,draw:0,loss:0})
  }
  for(const key of ['win','draw','loss','loss'] as const) storeSeries(advance({...loadSeries(),phase:'free'},key))
  expect(loadScore()).toEqual({win:1,draw:1,loss:2})
})
it('mantém placar em memória sem localStorage',()=>{
  vi.stubGlobal('localStorage',null)
  const game=advance({...loadSeries(),phase:'match'},'draw')
  storeSeries(game)
  expect(game.score).toEqual({win:0,loss:0,draw:1})
})
