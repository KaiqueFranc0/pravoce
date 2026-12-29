import { useLayoutEffect, useRef, useState } from 'react'
import { invitation, responses } from '../../config/game-responses'
import { gestures, drawGesture, resolveRound, type Gesture, type Score } from './game'
import { icons } from './icons'
import { hand } from './hand'
import './apartment.css'

type Props = {
  onDescend: () => void
  waiting: boolean
  score: Score
  onResult: (outcome: keyof Score) => void
}
type Result = ReturnType<typeof resolveRound> & {comment:string, rival:Gesture}
const titles = {win:'Você venceu!',draw:'Empate!',loss:'Você perdeu!'}
export const roomUrl = '/assets/nerd-apartment/sala.webp'

export function Apartment({onDescend,waiting,score,onResult}:Props){
  const duel = useRef<HTMLDivElement>(null)
  const hands = useRef<ReturnType<typeof hand>[]>([])
  const timer = useRef<number | null>(null)
  const replay = useRef<HTMLButtonElement>(null)
  const cards = useRef<HTMLDivElement>(null)
  const [choice,setChoice] = useState<Gesture|null>(null)
  const [result,setResult] = useState<Result|null>(null)
  const [failed,setFailed] = useState(false)

  function cancelRound(){
    if(timer.current!==null) window.clearTimeout(timer.current)
    timer.current=null
    for (const h of hands.current) h.arm.getAnimations().forEach(a=>a.cancel())
  }

  useLayoutEffect(()=>{
    hands.current = [...duel.current!.querySelectorAll<HTMLElement>('.side')].map(hand)
    cards.current?.querySelector('button')?.focus({preventScroll:true})
    return cancelRound
  },[])

  function choose(player:Gesture){
    if(choice || waiting || timer.current!==null) return
    const rival=drawGesture()
    const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
    setChoice(player)
    if(!reduced) for(const h of hands.current) h.arm.animate(
      [69,45,74,45,74,42,69].map(deg=>({transform:'rotate('+deg+'deg)',easing:'ease-in-out'})),
      {duration:930})
    timer.current=window.setTimeout(()=>{
      timer.current=null
      hands.current.forEach((h,i)=>{
        h.pose(gestures.indexOf(i?rival:player))
        if(!reduced) h.arm.animate([76,65,69].map(deg=>({transform:'rotate('+deg+'deg)'})),{duration:230})
      })
      const round=resolveRound(player,rival)
      const comments=responses[round.outcome]
      const comment=comments[Math.floor(Math.random()*comments.length)]
      setResult({...round,comment,rival})
      onResult(round.outcome)
    },reduced?200:930)
  }

  useLayoutEffect(()=>{
    if(result && document.activeElement===document.body) replay.current?.focus({preventScroll:true})
  },[result])

  function again(){
    cancelRound()
    for(const h of hands.current) h.pose(0)
    setChoice(null)
    setResult(null)
    requestAnimationFrame(()=>cards.current?.querySelector('button')?.focus({preventScroll:true}))
  }

  return <div className="apartment" role="region" aria-label="3º andar · Uma partida na sala">
    <div className="room">{!failed && <img src={roomUrl} alt="" onError={()=>setFailed(true)} />}</div>
    <div className="duel" ref={duel} aria-hidden="true">
      <div className="side"/><div className="side"/>
    </div>
    <header>
      <dl aria-label="Placar">
        <div><dt>Vitórias</dt><dd>{score.win}</dd></div>
        <div><dt>Empates</dt><dd>{score.draw}</dd></div>
        <div><dt>Derrotas</dt><dd>{score.loss}</dd></div>
      </dl>
      <button id="stairs" disabled={waiting} onClick={()=>{cancelRound();onDescend()}}
        aria-label={waiting?'Preparando a descida…':'Descer a escada'} title="Descer para o 2º andar">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 6h5v5h5v5h5v5h5M13 3l8 8m-6 0h6V5"/></svg>
      </button>
    </header>
    <section className={result?'result':''}>
      <div role="status" aria-atomic="true">
        <h1>{waiting?'Preparando a descida…':result?titles[result.outcome]:choice?'Um, dois…':invitation}</h1>
        {result && <><span className="sr">Você escolheu {choice}. Rival escolheu {result.rival}.</span>
          <p className="rule">{result.rule}</p><p>{result.comment}</p></>}
      </div>
      {result ? <button className="again" ref={replay} disabled={waiting} onClick={again}>Jogar de novo</button> :
        <div ref={cards} className="choices" role="group" aria-label="Escolha um gesto">
          {gestures.map((name,i)=><button key={name} disabled={waiting || !!choice} aria-pressed={choice===name}
            onClick={()=>choose(name)}>{icons[i]}{name}</button>)}
        </div>}
    </section>
  </div>
}
