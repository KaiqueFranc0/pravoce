import { useEffect, useRef } from 'react'
import { mountTable } from './table'
import './tarot.css'

export function Tarot({waiting,onDescend}:{waiting:boolean,onDescend:()=>void}) {
  const root = useRef<HTMLElement>(null)
  useEffect(()=>{
    const controller = new AbortController()
    mountTable(root.current!,controller.signal)
    return ()=>controller.abort()
  },[])
  return <section className="tarot" ref={root} inert={waiting}>
    <picture><source media="(orientation:portrait)" srcSet="/assets/tarot/mobile.webp"/>
      <img src="/assets/tarot/desktop.webp" alt="" onError={e=>e.currentTarget.hidden=true}/></picture>
    <button className="descent" aria-label="Descer a escada" onClick={onDescend}>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 6h5v5h5v5h5v5h5M13 3l8 8m-6 0h6V5"/></svg>
    </button>
    <header><h1>Três cartas para você</h1><p id="hint" role="status"/></header>
    <div className="slots"/><div className="fan"/>
    <button id="repeat" hidden>Embaralhar de novo</button>
    <footer hidden><button className="gold">Ler o pergaminho</button><button className="next">Nova tiragem</button></footer>
    <dialog id="paper" aria-labelledby="title">
      <h2 id="title"/><div id="notes"/><p id="reading"/>
      <form method="dialog"><button className="gold">Voltar à mesa</button>
        <button className="dialogStairs" onClick={onDescend}>Descer a escada</button></form>
    </dialog>
  </section>
}
