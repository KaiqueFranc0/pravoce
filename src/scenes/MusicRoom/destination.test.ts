import { expect, it } from 'vitest'
import { playlistUrl } from './destination'

const path = '/playlist/'+'a'.repeat(22)
it('aceita links de playlist com e sem idioma',()=>{
  for(const locale of ['','/intl-pt']){
    const url='https://open.spotify.com'+locale+path+'?si=test'
    expect(playlistUrl(url)).toBe(url)
  }
})
it.each(['','pendente','http://open.spotify.com'+path,'https://open.spotify.com.invalid'+path,
  'https://open.spotify.com/playlist/abc','https://open.spotify.com/track/'+'a'.repeat(22)
])('bloqueia destino ausente ou incorreto %s',value=>expect(playlistUrl(value)).toBeUndefined())
