const el = s => document.querySelector(s)
const modal = el('dialog')
const open = el('#open')
const replay = el('#replay')
const skip = el('#skip')
const toggle = el('.primary')
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
const particles = el('#particles')
const paragraphs = [...document.querySelectorAll('article p')]
let motion = !reduced.matches
let complete = false
let sequence = 0
let media

function animate(node, frames, duration, delay=0) {
  if (!motion) return Promise.resolve()
  return node.animate(frames,{duration,delay,fill:'both',easing:'cubic-bezier(.22,.65,.29,1)'}).finished.catch(()=>{})
}
const fade = [{opacity:0,transform:'translateY(16px)'},{opacity:1,transform:'none'}]

async function arrive(force=false) {
  const id=++sequence
  complete=false
  motion=force || !reduced.matches
  replay.textContent=motion?'Rever animações':'Ativar animações'
  replay.hidden=true
  open.disabled=true
  open.firstChild.textContent='Abrir a carta'
  const header=el('header')
  header.getAnimations().forEach(a=>a.cancel())
  header.style.opacity='0'
  await el('picture img').decode().catch(()=>{})
  while(document.hidden) await new Promise(resolve=>document.addEventListener('visibilitychange',resolve,{once:true}))
  await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))
  if(id!==sequence)return
  header.style.opacity='1'
  await animate(header,fade,1450,250)
  if(id!==sequence)return
  open.disabled=false
  replay.hidden=false
  await animate(open,fade,480)
}

function unfold() {
  const size=matchMedia('(orientation:portrait)').matches?'celular':'desktop'
  return new Promise(resolve=>{
    let timer
    function finish(){clearTimeout(timer);resolve()}
    function fallback(){
      if(media!==video)return
      clearTimeout(timer)
      video.remove()
      video.pause()
      const image=media=new Image()
      image.alt=''
      image.onload=()=>{clearTimeout(timer);timer=setTimeout(finish,2167)}
      image.onerror=finish
      timer=setTimeout(finish,4500)
      image.src=size+'.webp?run='+sequence
      el('picture').after(image)
    }
    const video=media=document.createElement('video')
    video.muted=true
    video.playsInline=true
    video.setAttribute('aria-hidden','true')
    video.onended=finish
    video.onerror=fallback
    video.src=size+'.mp4'
    el('picture').after(video)
    timer=setTimeout(fallback,5000)
    video.play().catch(fallback)
  })
}

function celebrate(){
  const colors=['#ffbb3c','#ff684f','#58cbab','#ffdf9b','#ac94ff']
  const count=motion?(innerWidth<600?48:86):14
  for(let i=0;i<count;i++){
    const piece=document.createElement('i')
    const left=i%2===0
    const edge=left?'left':'right'
    piece.style.cssText=edge+':'+Math.random()*4+'vw;top:'+Math.random()*95+'%;width:7px;height:13px;background:'+colors[i%5]
    particles.append(piece)
    if(!motion)continue
    piece.style.top='76%'
    const dx=(left?1:-1)*(3+Math.random()*21)
    const height=37+Math.random()*43
    const frames=Array.from({length:31},(_,j)=>{
      const t=j/30
      return {transform:`translate(${dx*t}vw,${(4*height*t*(t-1)+30*t*t)}vh) rotate(${t*(360+i*15)}deg) rotateY(${t*850}deg)`,opacity:Math.min(1,5*(1-t))}
    })
    piece.animate(frames,{duration:1750+Math.random()*900,delay:Math.random()*330,fill:'both'}).onfinish=()=>piece.remove()
  }
}
function finishReading(){
  if(complete)return
  complete=true
  skip.hidden=true
  toggle.hidden=false
  if(document.activeElement===document.body||document.activeElement===modal)toggle.focus({preventScroll:true})
  celebrate()
}
function showList(show){
  el('#places').hidden=!show
  el('article').hidden=show
  toggle.textContent=show?'Voltar à carta':'Rever os andares'
}
toggle.onclick=()=>showList(el('#places').hidden)
skip.onclick=()=>{
  for(const p of paragraphs)p.getAnimations().forEach(a=>a.finish())
  finishReading()
}
open.onclick=async()=>{
  if(open.disabled)return
  open.disabled=true
  replay.hidden=true
  const id=++sequence
  if(motion&&!complete){
    animate(el('header'),[{opacity:1},{opacity:0}],420)
    await unfold()
  }
  showList(false)
  skip.hidden=complete||!motion
  toggle.hidden=!complete
  modal.showModal()
  modal.scrollTop=0
  const entering=animate(modal,[{opacity:0,transform:'translateY(18vh) scale(.5)'},{opacity:1,transform:'none'}],660).then(()=>{
    if(id===sequence)modal.getAnimations().forEach(a=>a.cancel())
  })
  if(!complete){
    const reads=paragraphs.map((p,i)=>animate(p,fade,820,[580,1770,4100][i]))
    await Promise.all([entering,...reads])
    if(id===sequence&&modal.open)finishReading()
  }
}
modal.onclose=()=>{
  ++sequence
  particles.replaceChildren()
  modal.getAnimations({subtree:true}).forEach(a=>a.cancel())
  el('header').getAnimations().forEach(a=>a.cancel())
  media?.remove()
  media=undefined
  open.firstChild.textContent=complete?'Reler a carta':'Abrir a carta'
  open.disabled=false
  replay.hidden=false
  open.focus({preventScroll:true})
}
replay.onclick=()=>arrive(true)
arrive()
