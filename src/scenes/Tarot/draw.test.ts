import { expect, test } from 'vitest'
import { reserve, finish } from './draw'
import { trios } from '../../config/tarot-trios'

test('cinco leituras distintas, cada uma com três cartas diferentes',()=>{
  expect(new Set(trios.map(t=>t.id)).size).toBe(5)
  for(const trio of trios) expect(new Set(trio.cartas.map(c=>c.nome)).size).toBe(3)
})

test('a reserva não consome o trio e a conclusão é idempotente',()=>{
  const history:string[]=[]
  for(let i=0;i<50;i++){
    const d=reserve(history)
    expect(d.id).not.toBe(history.at(-1))
    d.picks=[1,5]
    finish(d)
    expect(history).toHaveLength(i)
    d.picks.push(0)
    finish(d)
    finish(d)
    expect(history).toHaveLength(i+1)
    if(history.length%5===0)expect(new Set(history.slice(-5)).size).toBe(5)
  }
})
