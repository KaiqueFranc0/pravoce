import {createFace} from '../../../src/scenes/Tarot/face'
import {catalogo} from '../../../src/config/tarot-trios'
import text from './tiragens.md?raw'

const readings=text.replaceAll('\r','').split(/^## \d+\. /m).slice(1).map(block=>{
  const [title,notes,advice,memory]=block.trim().split(/\n\n+/)
  const cards=Array.from(notes.matchAll(/\*\*(.*?)\*\*/g),m=>m[1] as keyof typeof catalogo)
  if(cards.length!==3 || !cards.every(name=>name in catalogo)) throw Error(title)
  return {title,cards,advice,memory}
})
const get=<T extends HTMLElement=HTMLElement>(q:string)=>document.querySelector<T>(q)!
const fan=get('.fan'),slots=get('.slots'),hint=get('#hint'),footer=get('footer'),again=get('#again')
const key='preview:sol-de-tinta:v1'
type State={past:number[],current:number,picks:number[]}
function reserve(past:number[]):State{
  const avoid=past.slice(-(past.length%readings.length||1))
  const pool=readings.map((_,i)=>i).filter(i=>!avoid.includes(i))
  return {past,current:pool[Math.floor(Math.random()*pool.length)],picks:[]}
}
function load():State{
  try {const saved=JSON.parse(sessionStorage.getItem(key)||'null')
    if(saved && readings[saved.current] && Array.isArray(saved.past) && Array.isArray(saved.picks)) return saved
  } catch { /* In-memory preview */ }
  return reserve([])
}
let state=load()
function save(){try{sessionStorage.setItem(key,JSON.stringify(state))}catch{/* In-memory preview */}}
const done=(node:Element)=>Promise.allSettled(node.getAnimations({subtree:true}).map(a=>a.finished))
const frame=()=>new Promise<void>(resolve=>requestAnimationFrame(()=>resolve()))

async function draw(){
  save()
  const reading=readings[state.current]
  const faces=reading.cards.map(createFace)
  footer.hidden=again.hidden=true
  slots.replaceChildren()
  fan.replaceChildren()
  const moves:Promise<unknown>[]=[]
  for(const n of ['I','II','III']){
    const slot=document.createElement('div')
    slot.className='slot'
    slot.textContent=n
    slots.append(slot)
  }
  const prompt=()=>hint.textContent=['Escolha três cartas','Escolha mais duas cartas','Escolha a última carta'][state.picks.length]
  async function place(index:number,resume=false){
    const card=fan.children[index] as HTMLButtonElement
    if(!resume && (card.disabled||state.picks.length>=3)) return
    const pos=resume?state.picks.indexOf(index):state.picks.length
    if(!resume){state.picks.push(index);save()}
    again.hidden=true
    const slot=slots.children[pos]
    const flip=document.createElement('div')
    flip.className='flip'
    flip.append(faces[pos])
    slot.replaceChildren(flip)
    const from=card.getBoundingClientRect(),to=slot.getBoundingClientRect()
    const angle=getComputedStyle(card).rotate
    card.hidden=card.disabled=true
    if(!resume){
      const dx=from.x+from.width/2-to.x-to.width/2,dy=from.y+from.height/2-to.y-to.height/2
      moves.push(flip.animate([{transform:'translate('+dx+'px,'+dy+'px) rotate('+angle+') scale(.7)'},{transform:'none'}],{duration:440,easing:'cubic-bezier(.22,.75,.2,1)'}).finished)
    }
    if(pos!==2){prompt();return}
    fan.replaceChildren()
    hint.textContent='Revelando suas cartas…'
    await Promise.allSettled(moves)
    for(const [i,node] of Array.from(slots.children).entries()){
      const label=document.createElement('small')
      label.textContent=reading.cards[i]
      node.append(label)
      node.classList.add('revealed')
      ;(node as HTMLElement).style.setProperty('--wait',i*420+'ms')
    }
    await done(slots)
    hint.textContent=reading.title
    footer.hidden=false
    get('footer .gold').focus({preventScroll:true})
  }
  fan.className='fan shuffling'
  for(let i=0;i<7;i++){
    const card=document.createElement('button')
    card.className='back'
    card.disabled=true
    card.setAttribute('aria-label','Escolher carta '+(i+1))
    card.style.cssText='--i:'+(i-3)+';--order:'+i+';--side:'+(i%2?1:-1)
    card.onclick=()=>place(i)
    fan.append(card)
  }
  if(!state.picks.length){
    hint.textContent='Embaralhando as cartas…'
    await frame()
    fan.classList.add('running')
    await done(fan)
    again.hidden=false
  }
  fan.className='fan'
  for(const c of fan.querySelectorAll('button'))c.disabled=false
  prompt()
  state.picks.forEach(i=>place(i,true))
}
get('footer .gold').onclick=()=>{
  const r=readings[state.current]
  get('#title').textContent=r.title
  get('#names').textContent=r.cards.join(' · ')
  get('#advice').textContent=r.advice
  get('#memory').textContent=r.memory
  get<HTMLDialogElement>('#reading').showModal()
}
get('.next').onclick=()=>{
  const history=[...state.past,state.current]
  if(history.length>readings.length) history.splice(0,readings.length)
  state=reserve(history)
  draw()
}
again.onclick=()=>draw()
get('#exit').onclick=()=>get<HTMLDialogElement>('#end').showModal()
get('#reset').onclick=()=>location.reload()

async function open(){
  const veil=get('.veil')
  const back=new Image()
  back.src='./sol.svg'
  const fabric=['cortina.svg','lateral.svg'].map(src=>{
    const image=new Image()
    image.src=src
    return image.decode()
  })
  await Promise.allSettled([...fabric,get<HTMLImageElement>('.reader img').decode(),back.decode()])
  if(document.hidden)await new Promise(resolve=>document.addEventListener('visibilitychange',resolve,{once:true}))
  await frame()
  get('#sol').classList.add('opening')
  await done(veil)
  veil.remove()
  await draw()
}
open()
