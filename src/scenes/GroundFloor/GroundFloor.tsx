import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { birthdayLetter as letter } from '../../config/birthday-letter'
import { useSceneMotion } from '../../useSceneMotion'
import type { Journey } from '../../progress'
import { celebrate } from './confetti'
import './ground.css'

const base='/assets/ground-floor/'
type Props = {
  journey:Journey
  onLetter:(step:Journey['letter'])=>void
  onMenu:()=>void
}

// Mantém o último quadro atrás do papel até a carta ser fechada.
function Envelope({opening,onLetter}:Pick<Props,'onLetter'> & {opening:boolean}) {
  const [src]=useState(()=>base+(matchMedia('(orientation:portrait)').matches?'celular':'desktop'))
  const [fallback,setFallback]=useState(false)
  const [loaded,setLoaded]=useState(false)
  const player=useRef<HTMLVideoElement>(null)
  useEffect(()=>{
    if(!opening)return
    if(!fallback) player.current?.play().catch(()=>setFallback(true))
    const timer=setTimeout(()=>fallback?onLetter('reading'):setFallback(true),loaded?2167:5000)
    return ()=>clearTimeout(timer)
  },[fallback,loaded,opening,onLetter])
  const finish=()=>{if(opening)onLetter('reading')}
  return fallback ? <img alt="" src={src+'.webp'} onLoad={()=>setLoaded(true)} onError={finish}/> :
    <video ref={player} muted playsInline disablePictureInPicture aria-hidden="true" src={src+'.mp4'}
      poster={src+'.jpg'} onEnded={finish} onError={()=>setFallback(true)}/>
}

function Celebration({motion}:{motion:boolean}) {
  const canvas=useRef<HTMLCanvasElement>(null)
  useLayoutEffect(()=>celebrate(canvas.current!,motion),[motion])
  return <canvas id="particles" ref={canvas} aria-hidden="true"/>
}

function Letter({journey,onLetter,onMenu,motion}:Props & {motion:boolean}) {
  const dialog=useRef<HTMLDialogElement>(null)
  const [firstRead]=useState(!journey.completed)
  const [reveal]=useState(firstRead && motion)
  const reading=journey.letter==='reading'
  const [ready,setReady]=useState(!reveal)
  const skip=useRef<HTMLButtonElement>(null)

  useLayoutEffect(()=>{
    const box=dialog.current!
    box.showModal()
    box.scrollTop=0
    return ()=>box.close()
  },[])

  useLayoutEffect(()=>{
    if(!reading)return
    if(!motion || !reveal){
      onLetter('read')
      return
    }
    const words=dialog.current!.querySelectorAll<HTMLElement>('#message span')
    const interval=Math.max(95,3900/Math.max(1,words.length-1))
    const animations=Array.from(words,(word,i)=>word.animate([{opacity:0},{opacity:1}],
      {delay:1150+i*interval,duration:480,fill:'both'}))
    const timer=setTimeout(()=>setReady(true),1420)
    let active=true
    Promise.allSettled(animations.map(a=>a.finished)).then(()=>{
      if(active)onLetter('read')
    })
    return ()=>{
      active=false
      clearTimeout(timer)
      animations.forEach(a=>a.cancel())
    }
  },[motion,reading,onLetter,reveal])

  useEffect(()=>{
    if(ready && reading)skip.current?.focus({preventScroll:true})
  },[ready,reading])

  const close=()=>onLetter(undefined)
  return <dialog ref={dialog} className={reveal?'unfold':''} aria-label="Carta de aniversário"
    onCancel={e=>{e.preventDefault();close()}}>
    {firstRead && !reading && <Celebration motion={motion}/>}
    <article>
      <div id="art" aria-hidden="true">
        <svg viewBox="0 0 240 60" fill="none" stroke="currentColor" strokeWidth="1.4">
          <path d="M0 30h58q47 2 38 14t-21-9q-9-17 18-11l27 14 27-14q27-6 18 11t-21 9 38-14h58"/>
          <path fill="currentColor" d="M120 4l3 12 9 4-9 3-3 10-3-10-9-3 9-4z"/>
        </svg>
        <div className="seal">✦</div>
      </div>
      <div id="message">{letter.paragraphs.map((text,i)=>{
        const Tag=i?'p':'h1'
        return <Tag key={i}>{text.split(' ').map((word,j)=><span key={j}>{word} </span>)}</Tag>
      })}</div>
      {reveal && <div id="fold" aria-hidden="true"/>}
    </article>
    <footer inert={!ready && reading}>
      <button ref={skip} className={reading?'letter-action':'letter-action primary'} id={reading?'skip':undefined}
        onClick={reading?()=>onLetter('read'):onMenu}>{reading?'Mostrar tudo':'Rever os andares'}</button>
      <button id="close" onClick={close}>Fechar</button>
    </footer>
  </dialog>
}

export function GroundFloor(props:Props) {
  const {journey,onLetter}=props
  const mode=useSceneMotion()
  const [enabled,setEnabled]=useState(false)
  const motion=mode==='full'||enabled
  const opening=journey.letter==='opening'
  const [showEnvelope,setShowEnvelope]=useState(opening)
  const button=useRef<HTMLButtonElement>(null)
  useEffect(()=>{
    if(!journey.letter && journey.completed)button.current?.focus({preventScroll:true})
  },[journey.letter,journey.completed])
  return <section className="ground" data-motion={motion?'full':'reduced'}>
    <picture><source media="(orientation:portrait)" srcSet={base+'celular.jpg'}/>
      <img src={base+'desktop.jpg'} alt="" onError={e=>e.currentTarget.hidden=true}/></picture>
    {showEnvelope && journey.letter && <Envelope opening={opening} onLetter={onLetter}/>}
    {!motion&&!journey.completed&&!journey.letter&&<button id="enable-motion" onClick={()=>setEnabled(true)}>Ativar animações</button>}
    <button id="envelope" ref={button} disabled={!!journey.letter}
      onClick={()=>{
        const animate=motion&&!journey.completed
        setShowEnvelope(animate)
        onLetter(journey.completed?'read':animate?'opening':'reading')
      }}>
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
