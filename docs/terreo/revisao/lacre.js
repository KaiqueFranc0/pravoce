import {setup, render, end, resizeParty} from './cena.js'

const get=s=>document.querySelector(s)
const envelope=get('#envelope'), action=get('#action'), video=get('video')
const page=get('main'), backup=get('#backup'), footer=get('footer')
const mode=new URLSearchParams(location.search).get('movimento')
const reduced=mode==='0'||(mode==='auto' && matchMedia('(prefers-reduced-motion:reduce)').matches)
const state=document.body.dataset
let frame, timer, completed=false, time=0
get('h1').id='heading'

function paint(t){
  time=t
  render(t)
}

function stop(){
  cancelAnimationFrame(frame)
  clearTimeout(timer)
  video.pause()
}

function animate(from,to,after){
  let last=performance.now(), t=from
  function step(now){
    t=Math.min(to,t+Math.min(.065,Math.max(0,now-last)/1000))
    last=now
    paint(t)
    if(t<to) frame=requestAnimationFrame(step)
    else after()
  }
  frame=requestAnimationFrame(step)
}

function finish(){
  stop()
  const celebrate=!completed
  completed=true
  state.phase='read'
  action.textContent='Repetir teste'
  footer.inert=false
  if(!celebrate || reduced){
    paint(reduced&&celebrate?end+1.37:end+8)
    return
  }
  paint(end)
  animate(end,end+7,()=>paint(end+8))
}

function read(){
  if(!['opening','fallback'].includes(state.phase))return
  stop()
  state.phase='reading'
  page.hidden=false
  page.scrollTop=0
  footer.inert=true
  action.textContent='Mostrar tudo'
  if(reduced||completed){
    finish()
    action.focus({preventScroll:true})
    return
  }
  animate(2.47,3.95,()=>{
    footer.inert=false
    action.focus({preventScroll:true})
    animate(3.95,end,finish)
  })
}

function fallback(){
  if(state.phase!=='opening')return
  stop()
  state.phase='fallback'
  backup.hidden=false
  backup.onerror=read
  backup.onload=()=>{
    if(state.phase!=='fallback')return
    clearTimeout(timer)
    timer=setTimeout(read,2167)
  }
  timer=setTimeout(read,4500)
  backup.src=video.poster.replace(/\.jpg$/,'.webp')
}

function open(){
  if(state.phase!=='closed')return
  state.phase='opening'
  envelope.hidden=true
  if(reduced||completed)return read()
  timer=setTimeout(fallback,5500)
  video.play().catch(fallback)
}

function close(){
  stop()
  state.phase='closed'
  page.hidden=true
  backup.onload=backup.onerror=null
  backup.hidden=true
  backup.removeAttribute('src')
  setup()
  paint(0)
  envelope.hidden=false
  get('#envelope span').textContent=completed?'Reler a carta':'Abrir a carta'
  envelope.focus({preventScroll:true})
}

video.onended=read
video.onerror=fallback
envelope.onclick=open
action.onclick=()=>{
  if(state.phase==='reading')finish()
  else if(state.phase==='read'){
    completed=false
    close()
    open()
  }
}
get('#close').onclick=close
document.addEventListener('keydown',event=>{
  if(event.key==='Escape' && state.phase!=='closed')close()
})
window.addEventListener('resize',()=>{
  if(state.phase==='closed')setup()
  else resizeParty()
  paint(time)
})
