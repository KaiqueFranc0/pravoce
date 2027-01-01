import { useLayoutEffect, useRef, useState } from 'react'
import { bet } from '../../config/md3'
import { drawGesture, gestures, resolveRound, type Gesture } from './game'
import { advance, type Series } from './series'
import { hand } from './hand'
import './apartment.css'

export const roomUrl = '/assets/nerd-apartment/sala.webp'
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches

function Contract(){
  return <>
    <aside>Instrumento particular de cessão de vaga</aside>
    <div className="terms">Pelo presente instrumento, a titular da vaga no IF, doravante denominada <b>Cedente</b>, e <b>{bet.recipient}</b>, doravante denominado <b>Cessionário</b>, ajustam o seguinte.
      <p><b>Cláusula 1ª — Do objeto.</b> {bet.object}</p>
      <p><b>Cláusula 2ª — Da vigência.</b> {bet.duration}</p>
    </div>
  </>
}

const centers = [[365,220],[582,383],[507,636],[237,636],[155,383]]
function Table({game,save}:{game:Series,save:(next:Series,delay?:boolean)=>void}){
  const duel = useRef<HTMLDivElement>(null)
  const hands = useRef<ReturnType<typeof hand>[]>([])
  const timer = useRef<number|null>(null)
  const [choice,select] = useState<Gesture|null>(null)
  const [busy,lock] = useState(false)
  const [message,say] = useState('Escolha seu gesto')


  useLayoutEffect(()=>{
    hands.current = Array.from(duel.current!.querySelectorAll<HTMLElement>('.side'),hand)
    return ()=>{
      if(timer.current!==null) clearTimeout(timer.current)
      hands.current.forEach(h=>h.arm.getAnimations().forEach(a=>a.cancel()))
    }
  },[])

  async function choose(player:Gesture){
    if(busy || timer.current!==null) return
    const rival = drawGesture()
    const gentle = reduced()
    const pair = hands.current
    select(player)
    lock(true)
    say('Um, dois…')

    // Wait for both wrists, including on slow frames and after switching tabs.
    async function swing(angles:number[], duration:number, offsets?:number[]){
      const motions = pair.map(({arm})=>arm.animate(angles.map((deg,i)=>({
        transform:'rotate('+deg+'deg)',
        easing:offsets ? (i%2?'cubic-bezier(.46,0,.83,.56)':'cubic-bezier(.18,.64,.32,1)') : 'ease-out',
        offset:offsets?.[i] ?? i/(angles.length-1),
      })),{duration}))
      await Promise.allSettled(motions.map(motion=>motion.finished))
      return duel.current!==null && pair===hands.current
    }

    for(const h of pair) h.pose(0)
    const beats = gentle ? [69,55,71,54,71,52,69] : [69,49,73,48,73,43,69]
    if(!await swing(beats,1200,[0,.20,.33,.53,.66,.87,1])) return
    pair.forEach((h,i)=>h.pose(gestures.indexOf(i?rival:player)))
    const round = resolveRound(player,rival)
    const next = advance(game,round.outcome)
    const ended = next.phase==='result'
    say(({win:'Vitória!',loss:'Derrota!',draw:'Empate!'})[round.outcome]+' '+round.rule)
    save(next,ended)
    if(!await swing(gentle?[69,72,68,69]:[69,75,67,69],330)) return
    timer.current=window.setTimeout(()=>{
      timer.current=null
      if(ended) save(next)
      else lock(false)
    },ended?1250:100)
  }

  return <>
    <article>
      <strong>{game.phase==='free'?'JOGO LIVRE':'MD3　'+game.wins+' × '+game.losses}</strong>
      <div className="duel" ref={duel} aria-hidden="true"><div className="side"/><div className="side"/></div>
      <div className="round-message" role="status">{message}</div>
    </article>
    <nav className="choices" aria-label="Escolha um gesto">{gestures.map((name,i)=>{
      const [x,y]=centers[i]
      return <button key={name} autoFocus={!i} aria-disabled={busy} aria-pressed={choice===name}
        className={choice===name?'active':''} onClick={()=>choose(name)}>
        <svg aria-hidden="true" viewBox={[x-100,y-100,200,200].join(' ')}>
          <image width="736" height="949" href="/assets/nerd-apartment/gestos.jpg"/>
        </svg>{name}
      </button>
    })}</nav>
  </>
}

type Props = {
  floorMenu?: React.ReactNode
  game: Series
  waiting: boolean
  onChange: (game: Series)=>void
  onDescend: ()=>void
}

export function Apartment({floorMenu,game,waiting,onChange,onDescend}:Props){
  const [revealing,hold] = useState(false)
  const leaving = useRef(false)
  function save(next:Series,delay=false){
    if(leaving.current) return
    hold(delay)
    if(next!==game) onChange(next)
  }
  function descend(){
    if(waiting || leaving.current) return
    leaving.current=true
    if(game.phase==='result') onChange({...game,phase:'free'})
    onDescend()
  }
  const {phase,score,wins,losses} = game
  const won = wins===2
  return <div className="apartment" role="region" aria-label="Sala A4" inert={waiting}>
    <div className="stage">
    <header>
      <div className="room-brand">{floorMenu}<div className="logo"><span>⚛</span> SALA <i>A4</i></div></div>
      {phase!=='intro' && <div className="score" aria-label="Placar geral">
        <div>Vitórias <mark>{score.win}</mark></div><div>Empates <mark>{score.draw}</mark></div><div>Derrotas <mark>{score.loss}</mark></div>
      </div>}
      {phase!=='result' && <button id="stairs" aria-label="Descer a escada" className="exit" onClick={descend}>Descer ↓</button>}
    </header>
    {phase==='intro'?<section className="paper challenge">
      <small>DESAFIO DO APARTAMENTO</small><h1>MD3!</h1>
      <p>{bet.invitation}</p><em>(tira print)</em>
      <footer><button autoFocus onClick={()=>save({...game,phase:'match'})}>Aceitar desafio</button></footer>
    </section>:phase==='result' && !revealing?<section className={'paper result '+(won?'won':'lost')}>
      <small>MD3 / VOCÊ {wins} × {losses} SHELDON</small>
      <h1>{won?'Você ganhou!':'Você perdeu!'}</h1>
      {won?<><p>“{bet.quote}”</p><aside>{bet.prize}</aside></>:<Contract/>}
      <figure><img className={won?'spray':'l'} src={won?'/assets/nerd-apartment/inseticida.jpg':'/assets/nerd-apartment/letra-l.jpg'} alt={won?'Sheldon com inseticida':'Sheldon fazendo um L'}/></figure>
      <footer><button autoFocus onClick={()=>save({...game,phase:'free'})}>Continuar jogando</button>
        <button onClick={descend}>Descer um andar ↓</button></footer>
    </section>:<Table game={game} save={save}/>}
    </div>
  </div>
}
