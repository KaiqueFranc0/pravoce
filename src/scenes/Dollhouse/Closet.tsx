import { useLayoutEffect, useRef, useState, type Ref } from 'react'
import { mountWardrobe } from './wardrobe'
import './closet.css'

export const closetImage = '/assets/dollhouse/casinha.webp'

type Props = {
  onDescend: () => void
  waiting?: boolean
  stairsRef?: Ref<HTMLButtonElement>
}

export function Closet({onDescend, waiting, stairsRef}: Props) {
  const stage = useRef<HTMLDivElement>(null)
  const [failed,setFailed] = useState(false)
  useLayoutEffect(() => {
    if (!failed && stage.current) return mountWardrobe(stage.current)
  },[failed])

  return <section className="closet" aria-label="4º andar · Closet da Polly" aria-busy={waiting}>
    {failed ? <div className="closet-error">
      <p role="alert">O closet não carregou. Você pode continuar pela escada.</p>
      <button className="action" disabled={waiting} ref={stairsRef} onClick={onDescend}>Descer a escada</button>
    </div> : <div className="stage" ref={stage}>
      <svg xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" aria-hidden="true">
      <defs>
      <image id="art" href={closetImage} onError={() => setFailed(true)} width="1921" height="819"/>
      <filter id="soft"><feGaussianBlur stdDeviation="3.2" edgeMode="duplicate"/></filter>
      <clipPath id="toy">
        <path d="M560 818V668Q560 614 663 596L655 571V391Q638 390 646 356L654 352V204Q654 168 688 168L764 169V102H876Q881 38 1008 34Q1038 8 1109 19Q1152 -10 1206 15Q1279 12 1318 36Q1442 37 1456 101H1574V170H1640Q1684 169 1682 211V353Q1706 354 1690 390H1682V567L1668 595Q1772 617 1770 669V819Z"/>
        <path d="M0 819V637Q2 611 37 605L17 585V418H9V389H17V307Q17 280 62 283V241H85V197Q87 156 157 151Q225 113 285 150Q364 154 369 199V241H374V281Q417 282 415 312V387H421V418H415V586L396 605L421 624V819Z"/>
      </clipPath>
      <radialGradient id="peg" cx="30%" cy="20%" r="80%"><stop stopColor="#fff"/><stop offset=".5" stopColor="#ffe8f0"/><stop offset="1" stopColor="#b579a2"/></radialGradient>
      <linearGradient id="slot" x1="0" x2=".1" y2="1">
        <stop stopColor="#48869d"/><stop offset=".22" stopColor="#62adc3"/><stop offset="1" stopColor="#8ccedd"/>
      </linearGradient>
      <linearGradient id="ivory" x1="0" x2="0" y2="1">
        <stop stopColor="#fff2f6"/><stop offset=".5" stopColor="#fff6f8"/><stop offset="1" stopColor="#ffe9f1"/>
      </linearGradient>
      <filter id="softEdge" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2"/></filter>
      </defs>
      <use href="#art" filter="url(#soft)"/>
      <use href="#art" clipPath="url(#toy)"/>
      <path id="speech" fill="url(#ivory)"/>
      <g id="lettering"></g><g id="hooks"></g><g id="outfit"></g><g id="drag"></g>
      </svg>
      <div id="message" className="sr" role="status"/>
      <span id="help" className="sr">Arraste até a boneca ou pressione Enter, seta em direção à boneca e Enter. Escape cancela. Enter na peça vestida a devolve.</span>
      <button id="thought" aria-label="Limpar" disabled={waiting}/>
      <button id="stairs" ref={stairsRef} disabled={waiting} onClick={onDescend}
        aria-label={waiting ? 'Preparando a descida…' : 'Descer a escada'} title="Descer para o 3º andar"/>
    </div>}
  </section>
}
