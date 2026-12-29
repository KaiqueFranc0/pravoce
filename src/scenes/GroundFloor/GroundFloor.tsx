import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { birthdayLetter as letter } from '../../config/birthday-letter'
import type { Journey } from '../../progress'
import { celebrate } from './confetti'
import './ground.css'

const base='/assets/ground-floor/'
type Props = {
  journey:Journey
  onLetter:(step:Journey['letter'])=>void
  onMenu:()=>void
}

function Envelope({onEnd}:{onEnd:()=>void}) {
  const [src]=useState(()=>base+(matchMedia('(orientation:portrait)').matches?'celular':'desktop'))
  const [fallback,setFallback]=useState(false)
  const [loaded,setLoaded]=useState(false)
  const player=useRef<HTMLVideoElement>(null)
  useEffect(()=>{
    if(!fallback) player.current?.play().catch(()=>setFallback(true))
    const timer=setTimeout(()=>fallback?onEnd():setFallback(true),loaded?2167:5000)
    return ()=>clearTimeout(timer)
  },[fallback,loaded,onEnd])
  return fallback ? <img alt="" src={src+'.webp'} onLoad={()=>setLoaded(true)} onError={onEnd}/> :
    <video ref={player} muted playsInline disablePictureInPicture aria-hidden="true" src={src+'.mp4'}
      onEnded={onEnd} onError={()=>setFallback(true)}/>
}

function Letter({journey,onLetter,onMenu,motion}:Props & {motion:boolean}) {
  const dialog=useRef<HTMLDialogElement>(null)
  const particles=useRef<HTMLDivElement>(null)
  const done=useRef(!!journey.completed)
  useLayoutEffect(()=>{
    const box=dialog.current!
    box.showModal()
    box.scrollTop=0
    if(motion) box.animate([{opacity:0,transform:'translateY(18vh) scale(.5)'},{opacity:1,transform:'none'}],
      {duration:660,easing:'cubic-bezier(.22,.65,.29,1)'})
    return ()=>box.close()
  },[motion])
  useLayoutEffect(()=>{
    if(done.current) return
    let active=true
    let delay=580
    const animations=motion ? Array.from(dialog.current!.querySelectorAll('p'),p=>{
      const animation=p.animate([{opacity:0,transform:'translateY(16px)'},{opacity:1,transform:'none'}],
        {delay,duration:820,easing:'ease-out',fill:'both'})
      delay+=Math.max(1250,(p.textContent?.length??0)*18)
      return animation
    }) : []
    Promise.allSettled(animations.map(a=>a.finished)).then(()=>{
      if(!active||done.current)return
      done.current=true
      onLetter('read')
      celebrate(particles.current!,motion)
    })
    return ()=>{active=false;animations.forEach(a=>a.cancel())}
  },[motion,onLetter])
  return <dialog ref={dialog} aria-label="Carta de aniversário" onCancel={e=>{e.preventDefault();onLetter(undefined)}}>
    {letter.provisional && <small>Prévia · texto provisório</small>}
    <b aria-hidden="true">✳</b>
    <article>{letter.paragraphs.map((p,i)=><p key={i}>{p}</p>)}</article>
    <div id="particles" ref={particles} aria-hidden="true"/>
    <form onSubmit={e=>e.preventDefault()}>
      {journey.completed ? <button type="button" className="primary" onClick={onMenu}>Rever os andares</button> :
        <button type="button" id="skip" onClick={()=>dialog.current?.getAnimations({subtree:true}).forEach(a=>a.finish())}>Mostrar tudo</button>}
      <button type="button" onClick={()=>onLetter(undefined)}>Fechar</button>
    </form>
  </dialog>
}

export function GroundFloor(props:Props) {
  const {journey,onLetter}=props
  const [motion,setMotion]=useState(()=>!matchMedia('(prefers-reduced-motion:reduce)').matches)
  const opening=journey.letter==='opening'
  const button=useRef<HTMLButtonElement>(null)
  useEffect(()=>{
    if(!journey.letter && journey.completed) button.current?.focus({preventScroll:true})
  },[journey.letter,journey.completed])
  return <section className={'ground'+(opening?' opening':'')}>
    <picture><source media="(orientation:portrait)" srcSet={base+'celular.jpg'}/>
      <img src={base+'desktop.jpg'} alt="" onError={e=>e.currentTarget.hidden=true}/></picture>
    {opening && <Envelope onEnd={()=>onLetter('reading')}/>}
    <header>{letter.provisional&&<small>Prévia · texto provisório</small>}<h1>{letter.arrival}</h1></header>
    {!motion&&!journey.completed&&!journey.letter&&<button id="enable-motion" onClick={()=>setMotion(true)}>Ativar animações</button>}
    <button id="envelope" ref={button} disabled={!!journey.letter}
      onClick={()=>onLetter(journey.completed?'read':motion?'opening':'reading')}>
      <span>{journey.completed?'Reler a carta':'Abrir a carta'}</span>
    </button>
    {(journey.letter==='reading'||journey.letter==='read')&&<Letter {...props} motion={motion}/>}
  </section>
}

export function Places({onClose,onVisit,onReset}:{onClose:()=>void,onVisit:(level:number)=>void,onReset:()=>void}){
  const dialog=useRef<HTMLDialogElement>(null)
  const [confirm,setConfirm]=useState(false)
  useLayoutEffect(()=>{
    const node=dialog.current!
    node.showModal()
    return ()=>node.close()
  },[])
  useLayoutEffect(()=>{dialog.current?.querySelector('button')?.focus()},[confirm])
  return <dialog className="places" ref={dialog} aria-labelledby="menu-title"
    onCancel={e=>{e.preventDefault();if(confirm)setConfirm(false);else onClose()}}>
    <h2 id="menu-title">{confirm?'Recomeçar do início?':'Rever os andares'}</h2>
    {confirm?<><p>O progresso, o placar e o histórico das cartas serão apagados neste navegador.</p>
      <button onClick={()=>setConfirm(false)}>Cancelar</button>
      <button className="reset" onClick={onReset}>Apagar e recomeçar</button></>:
      <>{['Terraço','4º · Closet','3º · Apartamento','2º · Tarot','1º · Sala musical','Térreo · Carta'].map((name,i)=>
        <button key={name} onClick={()=>onVisit(i)}>{name}</button>)}
        <button className="reset" onClick={()=>setConfirm(true)}>Reiniciar experiência</button>
        <button onClick={onClose}>Voltar</button></>}
  </dialog>
}
