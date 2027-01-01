import { useLayoutEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { aviso, musicHintKey, playlists, type Side } from '../../config/playlists'
import { playlistUrl } from './destination'
import { changeRecord } from './turntable'
import './music.css'

import { useSceneMotion } from '../../useSceneMotion'

type Props = {
  selected?: Side
  waiting: boolean
  completed?: boolean
  onDescend: () => void
  onSelect: (side?: Side) => void
  onLeave: () => void
}

function Cover({side}:{side:Side}) {
  const [failed,setFailed] = useState(false)
  return <div className="cover" aria-hidden="true">
    {failed ? <span>{playlists[side].titulo}</span> :
      <img src={'/assets/music-room/'+playlists[side].capa} alt="" onError={()=>setFailed(true)}/>}
  </div>
}

export function MusicRoom({selected,waiting,completed=false,onDescend,onSelect,onLeave}:Props){
  const motion = useSceneMotion()
  const room = useRef<HTMLElement>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const [current,setCurrent] = useState(selected)
  const [playing,setPlaying] = useState(!!selected)
  const [busy,setBusy] = useState(false)
  const [pending,setPending] = useState(false)
  const [hint,setHint] = useState(()=>{
    if (selected) return false
    try { return !localStorage.getItem(musicHintKey) } catch { return true }
  })
  const record = selected && playlists[selected]
  const url = record && playlistUrl(record.url)

  useLayoutEffect(()=>{
    if (selected) dialog.current?.showModal()
  },[selected])

  async function choose(side:Side) {
    const scene = room.current
    if (!scene || busy || waiting || selected) return
    setBusy(true)
    setPending(false)
    setHint(false)
    try { localStorage.setItem(musicHintKey,'1') } catch { /* Navegação privada */ }
    try {
      await changeRecord(scene,current,side,
        value=>flushSync(()=>setCurrent(value)), active=>flushSync(()=>setPlaying(active)))
    } catch {
      // Se o navegador interromper o movimento, manter a escolha acessível.
      setCurrent(side)
      setPlaying(true)
    } finally {
      setBusy(false)
    }
    if (scene.isConnected && !scene.inert) onSelect(side)
  }

  return <section ref={room} className={'music-room'+(playing?' playing':'')} data-motion={motion} inert={waiting} aria-busy={busy}>
    <header>
      <div className="brand">
        <svg viewBox="0 0 40 36" aria-hidden="true">
          {[4,10,15,7,12,8,4].map((n,i)=><path key={i} d={`M${3+5.5*i} ${18-n}v${2*n}`}
            stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>)}
        </svg>SALA DE MÚSICA
      </div>
      <button className="exit music-stairs" aria-label="Descer a escada" onClick={onDescend}>Descer <span>↓</span></button>
    </header>
    <div className="shelf records">
      {(['a','b'] as const).map(side=><div key={side} data-album={side} className={'album'+(current===side?' selected':'')}>
        <button className="pick" data-side={side} aria-label={playlists[side].titulo}
          aria-disabled={busy} aria-haspopup="dialog" onClick={()=>choose(side)}/>
        <div className={'disc '+(side==='a'?'one':'two')}/>
        <Cover side={side}/>
      </div>)}
    </div>
    <div className="deck" aria-hidden="true">
      <div className="machine">
        <div className="platter">
          <div className="mat"/>
          {current && <div className={'disc '+(current==='a'?'one':'two')+(playing?' spinning':'')}/>}
          <div className="pin"/>
        </div>
        <div className="joint"/><div className="slot"/><div className="knob"/><div className="tag"/>
        <div className="model">33 ⅓&emsp;●&emsp;45</div>
        <img className="arm" src="/assets/music-room/braco.svg" alt=""/>
      </div>
    </div>
    {hint && <div className="hint">Toque em um dos discos</div>}
    {record && <dialog ref={dialog} className="popup" aria-labelledby="name" aria-describedby="description warning"
      onClick={e=>{if(e.target===e.currentTarget) e.currentTarget.close()}}
      onClose={()=>{
        room.current?.querySelector<HTMLButtonElement>('[data-side="'+selected+'"]')?.focus({preventScroll:true})
        onSelect()
      }}>
      <div className="box">
        <h2 id="name">{record.titulo}</h2>
        <p id="description">{record.descricao}</p>
        <small id="warning">{completed?aviso.revisita:aviso.texto}</small>
        {url ? <a className="cta" href={url} target="_blank" rel="noopener noreferrer" onClick={onLeave}>{aviso.sair} ↗</a> :
          <button className="cta" onClick={()=>setPending(true)}>{aviso.sair} ↗</button>}
        {pending && <p role="status">{aviso.pendente}</p>}
        <button className="back" id="back" autoFocus onClick={()=>dialog.current?.close()}>{aviso.continuar}</button>
      </div>
    </dialog>}
  </section>
}
