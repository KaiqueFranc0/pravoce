import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { advance, initial, restore, routes, save, storageKey } from './progress'

beforeEach(() => {
  let stored: string | null = null
  vi.stubGlobal('localStorage', {
    setItem: (_: string, value: string) => { stored = value },
    removeItem: () => { stored = null },
    getItem: () => stored,
  })
})
afterEach(() => { vi.unstubAllGlobals() })

it.each(routes)('recupera de $from para $to', route => {
  const level = routes.indexOf(route)
  save({phase:'waiting',level})
  expect(restore().level).toBe(level)
  for(const phase of ['descending','animated','still'] as const) {
    save({phase,level})
    expect(restore()).toEqual({phase:'landing',level:level+1})
  }
  save(restore())
  expect(restore().level).toBe(level+1)
})
it('limita a jornada a cinco descidas e reinicia somente a demonstração', () => {
  let current = initial
  for(let i=0;i<8;i++) current = advance(current,'landing')
  expect(current.level).toBe(5)
  save(advance(current,'intro'))
  expect(restore()).toEqual(initial)
})
it('preserva abertura após recarga', () => {
  save({phase:'opening',level:0})
  expect(restore().phase).toBe('open')
})
it.each(['{','null','{"version":1}', '{"version":2,"scene":"invalid"}'])('tolera %s', value => {
  localStorage.setItem(storageKey,value)
  expect(restore()).toEqual(initial)
})
it('aceita armazenamento bloqueado', () => {
  vi.stubGlobal('localStorage',null)
  expect(() => save({phase:'open',level:0})).not.toThrow()
  expect(restore()).toEqual(initial)
})
it('permite o painel apenas após concluir e conserva a conclusão na escada',()=>{
  save({level:5,phase:'landing',letter:'reading',panel:true})
  expect(restore()).toEqual({level:5,phase:'landing',letter:'reading'})
  save({level:5,phase:'landing',letter:'read',completed:true,panel:true})
  expect(restore().panel).toBe(true)
  save({level:2,phase:'descending',completed:true})
  expect(restore()).toEqual({level:3,phase:'landing',completed:true})
})
