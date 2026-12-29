import { useLayoutEffect, useRef, useState, type Ref } from 'react'
import { mountWardrobe } from './wardrobe'
import './closet.css'

type Props = {
  onDescend: () => void
  waiting?: boolean
  stairsRef?: Ref<HTMLButtonElement>
}

export function Closet({onDescend, waiting, stairsRef}: Props) {
  const root = useRef<HTMLElement>(null)
  const [failed,setFailed] = useState(false)
  useLayoutEffect(() => {
    if (!failed && root.current) return mountWardrobe(root.current, () => setFailed(true))
  },[failed])

  return <section ref={root} className="closet" aria-label="4º andar · Closet">
    <button ref={stairsRef} className="control action" id="stairs" disabled={waiting}
      onClick={onDescend} aria-label={waiting ? 'Preparando a descida…' : 'Descer a escada'}
      title="Descer para o 3º andar">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M2 6h5v5h5v5h5v5h5M13 3l8 8m-6 0h6V5"/>
      </svg>
    </button>
    {failed ? <p id="bubble" role="alert">O closet não carregou. Você pode continuar pela escada.</p> : <>
      <div className="stage">
        <img className="room" draggable={false} src="/assets/dollhouse/closet.webp"
          onError={() => setFailed(true)}
          alt="Boneca no centro do armário. Blusas à esquerda, saias e short à direita."/>
        <div className="door left"><i/><i/><i/></div>
        <div className="door right"><i/><i/><i/></div>
      </div>
      <span id="keys">Enter para pegar, seta em direção à boneca e Enter para vestir. Escape cancela. Enter na peça vestida a devolve.</span>
      <button className="control" id="thought" aria-label="Devolver todas as peças aos ganchos" disabled>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10a8 8 0 1 1 2 8M4 4v6h6"/></svg>
      </button>
      <p id="bubble" role="status">Arraste as roupas até a boneca.</p>
    </>}
    {waiting && <span className="sr" role="status">Preparando a descida…</span>}
  </section>
}
