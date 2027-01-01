import { useEffect, useRef } from 'react'
import { mountTable } from './table'
import './tarot.css'
import './sol.css'
import './horizontal.css'

export const landscapeTarot = '(min-aspect-ratio: 6/5) and (min-width: 768px)'

// Leave the illustration visible around the live controls, slots and fan.
const plate = 'M0.000000 0.000000H1.000000V1.000000H0.000000Z M0.094498 0.006376H0.246411V0.078640H0.094498Z M0.785885 0.005313H0.905502V0.078640H0.785885Z M0.184809 0.224230L0.203349 0.189160L0.208134 0.204038L0.202153 0.226355L0.204545 0.251860L0.208134 0.278427L0.215311 0.321998L0.216507 0.340064L0.221890 0.360255L0.209330 0.365569L0.192584 0.314559L0.184211 0.249734Z M0.306818 0.569607L0.324761 0.293305H0.668660L0.688995 0.569607Z M0.350478 0.570670H0.655502V0.631243H0.350478Z M.134 .723L.245 .669L.35 .632L.55 .632L.67 .647L.756 .671L.872 .735L.802 1H.188Z'

export function Tarot({waiting,onDescend}:{waiting:boolean,onDescend:()=>void}) {
  const root = useRef<HTMLElement>(null)
  useEffect(()=>{
    const controller = new AbortController()
    mountTable(root.current!,controller.signal)
    return ()=>controller.abort()
  },[])
  return <section className="tarot" id="sol" ref={root} inert={waiting} aria-label="Sol de Tinta">
    <div className="scene">
      <svg className="cuts" aria-hidden="true" width="0" height="0"><defs>
        <clipPath id="plate" clipPathUnits="objectBoundingBox"><path clipRule="evenodd" d={plate}/></clipPath>
      </defs></svg>
      <div className="reader">
        <picture>
          <source media={landscapeTarot} srcSet="/assets/tarot/sol-desktop.webp"/>
          <img src="/assets/tarot/sol-mobile.webp" alt="" onError={e=>e.currentTarget.hidden=true}/>
        </picture>
        <i/><i/>
      </div>
      <button className="descent" id="exit" aria-label="Descer a escada" onClick={onDescend}>Descer ↓</button>
      <div className="slots"/>
      <header><h1>Sua tiragem</h1><p id="hint" role="status"/></header>
      <div className="fan"/>
      <button id="again" hidden>↻ Embaralhar</button>
      <footer hidden><button className="gold">Ler a mensagem</button><button className="next">Nova tiragem</button></footer>
    </div>
    <div className="wings" aria-hidden="true"><div/><div/></div>
    <div className="veil" aria-hidden="true"><div/><div/></div>
    <dialog id="paper" aria-labelledby="title">
      <div aria-hidden="true">✦&emsp;☾&emsp;✦</div>
      <h2 id="title"/><p id="names"/><p id="advice"/><p id="memory"/>
      <form method="dialog"><button className="gold">Voltar à mesa</button>
        <button className="dialogStairs" onClick={onDescend}>Descer a escada</button>
      </form>
    </dialog>
  </section>
}
