import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { categories, pieces, firstOutfitQuote, quotes, lineY, lookNumber } from '../../config/closet'
import { useSceneMotion } from '../../useSceneMotion'
import './closet.css'

const assets='/assets/dollhouse/flash/'
export const closetImage=(portrait:boolean)=>assets+(portrait?'mobile':'wide')+'.png'
const transitions={
  opening:['advancing',500],
  advancing:['shown',510],
  returning:['closing',490],
  closing:['choosing',510],
} as const
type Phase='choosing'|'shown'|keyof typeof transitions

export function Closet({onDescend,waiting}:{onDescend:()=>void,waiting:boolean}){
  const motion=useSceneMotion()
  const [phase,setPhase]=useState<Phase>('choosing')
  const [selection,setSelection]=useState([-1,-1,-1])
  const [failed,setFailed]=useState(false)
  const [loading,setLoading]=useState(false)
  const tutorial=useRef<HTMLDialogElement>(null)
  const doll=useRef<HTMLImageElement>(null)
  const first=useRef<HTMLButtonElement>(null)
  const again=useRef<HTMLButtonElement>(null)
  const choosing=phase==='choosing'
  const shown=phase==='shown'
  const unlocked=choosing&&!loading
  const complete=!selection.includes(-1)
  const number=lookNumber(selection.map(value=>Math.max(0,value)))
  const [firstOutfit,setFirstOutfit]=useState(true)
  const lines=firstOutfit?firstOutfitQuote:quotes[number-1]
  const outfit=selection.map((v,j)=>pieces[j][v]).filter(Boolean).join(', ')
  const src=assets+'looks/'+(selection[2]<0?'base':String(number).padStart(2,'0'))+'.png'
  const open=['opening','advancing','shown','returning'].includes(phase)
  const forward=phase==='advancing'||shown

  useLayoutEffect(()=>{
    const dialog=tutorial.current!
    dialog.showModal()
    return ()=>dialog.close()
  },[])

  useEffect(()=>{
    if(phase==='shown'){
      again.current?.focus({preventScroll:true})
      return
    }
    if(phase==='choosing')return
    const [next,ms]=transitions[phase]
    const timer=setTimeout(()=>{
      if(next==='choosing'){
        setFirstOutfit(false)
        setSelection([-1,-1,-1])
      }
      setPhase(next)
    },motion==='full'?ms:10)
    return ()=>clearTimeout(timer)
  },[phase,motion])

  function choose(row:number,delta:number){
    if(!unlocked)return
    setSelection(old=>old.map((v,i)=>{
      if(i!==row)return v
      const count=pieces[i].length
      return ((v<0 && delta<0?0:v)+delta+count)%count
    }))
    if(row===2 && motion==='full')doll.current?.animate(
      [{translate:'0 0'},{translate:'0 2.5%'},{translate:'0 0'}],{duration:300})
  }
  async function reveal(){
    if(!complete||!unlocked)return
    setLoading(true)
    try{
      await doll.current!.decode()
      setPhase('opening')
    }catch{setFailed(true)}
    finally{setLoading(false)}
  }
  const fail=()=>setFailed(true)
  return <section className="flash-closet" data-motion={motion} data-state={phase}
    aria-label="Closet da Polly" inert={waiting}>
    <div id="stage" className={(open?'open ':'')+(forward?'forward':'')}>
      <picture><source media="(orientation:portrait)" srcSet={closetImage(true)}/>
        <img className="backdrop" alt="" src={closetImage(false)} onError={fail}/>
      </picture>
      <div id="cabin">
        <img id="polly" ref={doll} src={src} alt={complete?'Polly · '+outfit:'Polly na cabine'} onError={fail}/>
        <svg viewBox="0 0 410 446" preserveAspectRatio="none" aria-hidden="true">
          <defs><g id="closet-panel" strokeLinejoin="round">
            <path fill="#ff87e6" d="M0 219 44 234V418L0 402Z"/>
            <path fill="#fba9fa" d="M43.6 234H90.5V418H43.6Z"/>
            <path fill="none" stroke="#a71182" strokeWidth="1.6" d="M0 219 44 234H90"/>
            <path stroke="#f381e7" d="M90 235V418"/>
          </g></defs>
          <g transform="translate(209 0)"><use href="#closet-panel" className="door"/></g>
          <g transform="translate(389 0) scale(-1 1)"><use href="#closet-panel" className="door"/></g>
          {shown && lines.length>0 && <g id="bubble">
            <path d="M182 112 Q161 112 161 128 V184 Q161 202 179 202 H251 L303 221 274 197 Q284 193 284 182 V127 Q284 112 270 112Z" fill="#fff2fc" stroke="#841459" strokeWidth="1.8"/>
            {lines.map((line,i)=><text key={i} x="222" y={lineY(lines.length,i)}>{line}</text>)}
            <text x="277" y="122" className="flower">✿</text>
          </g>}
        </svg>
        {selection.map((value,j)=><div key={j} className="row" style={{top:[34.75,57.4,82.5][j]+'%'}}
          onKeyDown={e=>{
            if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
              e.preventDefault()
              choose(j,e.key==='ArrowLeft'?-1:1)
            }
          }}>
          <button disabled={!unlocked} className="prev" aria-label={categories[j]+' anterior'} onClick={()=>choose(j,-1)}/>
          <button disabled={!unlocked} className="piece" aria-label={'Trocar '+categories[j].toLowerCase()} onClick={()=>choose(j,1)}>
            {value>=0 && <img key={value} src={assets+'piece-'+(3*j+value)+'.svg'} alt={pieces[j][value]} onError={fail}/>}
          </button>
          <button disabled={!unlocked} ref={j===0?first:undefined} className="next"
            aria-label={categories[j]+' seguinte'} onClick={()=>choose(j,1)}/>
        </div>)}
      </div>
      <button id="show" disabled={!unlocked||!complete} aria-label="Mostrar outfit" onClick={reveal}/>
      <button id="again" ref={again} disabled={!shown} aria-label="Jogar novamente" onClick={()=>setPhase('returning')}/>
      <button id="down" aria-label="Descer a escada" onClick={onDescend}>{failed?'Descer':null}</button>
      <button id="help" disabled={!unlocked&&!shown} aria-label="Como jogar" onClick={()=>tutorial.current?.showModal()}>?</button>
      <div className="sr" role="status">{shown?lines.join(' '):outfit}</div>
      {failed && <p role="alert">Não foi possível carregar o closet. Você pode descer a escada.</p>}
    </div>
    <dialog id="tutorial" aria-label="Como jogar" ref={tutorial} onClose={()=>(
      shown?again:first).current?.focus({preventScroll:true})}>
      <img src={assets+'help.png'} alt="1. Selecione uma peça superior. 2. Selecione uma peça inferior. 3. Selecione um acessório. 4. Clique em Mostrar outfit para ver seu outfit. 5. Clique em Descer para ir para o próximo andar." onError={fail}/>
      <button id="play" aria-label="Jogar" autoFocus onClick={()=>tutorial.current?.close()}>{failed?'Jogar':null}</button>
    </dialog>
  </section>
}
