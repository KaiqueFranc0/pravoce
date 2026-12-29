import { useLayoutEffect, useRef } from 'react'
import { aviso, playlists, type Side } from '../../config/playlists'
import { playlistUrl } from './destination'
import './music.css'

type Props = {
  selected?: Side
  waiting: boolean
  completed?: boolean
  onDescend: () => void
  onSelect: (side?: Side) => void
  onLeave: () => void
}

function Sleeve({side}:{side:Side}) {
  return <span className="sleeve">
    <img src={'/assets/music-room/' + playlists[side].capa} alt="" onError={event=>{
      const image=event.currentTarget
      const fallback='/assets/music-room/lado-'+side+'.svg'
      if(image.getAttribute('src')!==fallback) image.src=fallback
      else image.hidden=true
    }}/>
  </span>
}

export function MusicRoom({selected,waiting,completed=false,onDescend,onSelect,onLeave}:Props){
  const dialog = useRef<HTMLDialogElement>(null)
  const art = useRef<HTMLDivElement>(null)
  const open = useRef<HTMLButtonElement>(null)
  const start = useRef<DOMRect|null>(null)
  const origin = useRef<HTMLButtonElement>(null)
  const records = useRef<HTMLDivElement>(null)
  const record = selected && playlists[selected]
  const url = record && playlistUrl(record.url)

  useLayoutEffect(()=>{
    const from=start.current
    if(!selected) {
      origin.current?.focus({preventScroll:true})
      return
    }
    if(!art.current || !from) return
    start.current=null
    if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
      const to=art.current.getBoundingClientRect()
      art.current.animate([
        {transform:`translate(${from.left-to.left}px,${from.top-to.top}px) scale(${from.width/to.width})`},
        {transform:'none'},
      ],{duration:380,easing:'cubic-bezier(.2,.75,.2,1)'})
    }
    open.current?.focus({preventScroll:true})
  },[selected])

  function back(){
    origin.current=records.current?.querySelector<HTMLButtonElement>('[data-side="'+selected+'"]') ?? null
    onSelect()
  }

  return <section className={'music-room'+(selected?' selected':'')} inert={waiting}
    onKeyDown={e=>{if(e.key==='Escape' && selected && !dialog.current?.open) back()}}>
    <picture><source media="(orientation:portrait)" srcSet="/assets/music-room/celular.webp"/>
      <img src="/assets/music-room/desktop.webp" alt="" onError={e=>e.currentTarget.hidden=true}/>
    </picture>
    <button className="music-stairs" aria-label="Descer a escada" onClick={onDescend}>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 6h5v5h5v5h5v5h5M13 3l8 8m-6 0h6V5"/></svg>
    </button>
    <section className="choice" hidden={!!selected}>
      <h1>Escolha um disco</h1>
      <svg className="arrow" aria-hidden="true" viewBox="0 0 176 60" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M171 5C137 70 88 45 105 28S140 74 5 24m18-6L4 24l12 17"/></svg>
      <div className="records" ref={records}>
        {(['a','b'] as const).map(side=><button key={side} data-side={side}
          aria-label={'Lado '+side.toUpperCase()+', '+playlists[side].titulo}
          onClick={e=>{
            start.current=e.currentTarget.firstElementChild!.getBoundingClientRect()
            onSelect(side)
          }}>
          <Sleeve side={side}/><span>{playlists[side].titulo}</span>
        </button>)}
      </div>
    </section>
    {selected && record && <section className="detail" aria-labelledby="name">
      <div className="art" ref={art}><Sleeve side={selected}/></div>
      <div className="copy">
        <h2 id="name">{record.titulo}</h2>
        <p>{record.descricao}</p>
        <button ref={open} className="primary" onClick={()=>dialog.current?.showModal()}>
          Abrir no Spotify <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 16 16 4M5 4h11v11"/></svg>
        </button>
        <button id="back" onClick={back}>Voltar aos discos</button>
      </div>
    </section>}
    <dialog ref={dialog} aria-labelledby="warning">
      <h2 id="warning">{completed?'Abrir o Spotify?':aviso.titulo}</h2>
      <p>{completed?'Você pode voltar à sala musical quando quiser.':aviso.texto}</p>
      <form method="dialog">
        <button className="primary">{completed?'Voltar à sala':aviso.continuar}</button>
        {url ? <a href={url} target="_blank" rel="noopener noreferrer" onClick={()=>{
          onLeave()
          dialog.current?.close()
        }}>{completed?'Abrir no Spotify':aviso.sair} ↗</a> :
          <><button type="button" disabled aria-describedby="pending">{completed?'Abrir no Spotify':aviso.sair} ↗</button>
          <small id="pending">Prévia · Link da playlist pendente</small></>}
      </form>
    </dialog>
  </section>
}
