import {birthdayLetter} from '../../../src/config/birthday-letter.ts'
import {makeParty} from './festa.js'

const params=new URLSearchParams(location.search)
const interactive=document.body.hasAttribute('data-teste')
const theme=!interactive && ['A','B','C','D'].includes(params.get('tema'))?params.get('tema'):'A'
document.body.className=theme
const get=s=>document.querySelector(s)
const flower=color=>`<svg class="flower" viewBox="-52 -52 104 104">
${Array.from({length:8},(_,i)=>'<ellipse cy="-26" rx="14" ry="23" transform="rotate('+45*i+')" fill="'+color+'" stroke="#fffaf2" stroke-width="3"/>').join('')}
<circle r="19" fill="#ffc03e" stroke="#fffaf2" stroke-width="3"/></svg>`
get('#art').innerHTML={
  A:`<svg viewBox="0 0 240 60" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M0 30h58q47 2 38 14t-21-9q-9-17 18-11l27 14 27-14q27-6 18 11t-21 9 38-14h58"/><path fill="currentColor" d="M120 4l3 12 9 4-9 3-3 10-3-10-9-3 9-4z"/></svg><div class="seal">✦</div>`,
  B:`<svg viewBox="0 0 300 90" fill="#ffdb84"><path d="M159 14a31 31 0 1 0 26 43 28 28 0 0 1-26-43"/><path stroke="#efd290" stroke-width=".7" fill="none" d="M1 73 46 45 69 65 98 36M202 54 232 34 251 60 281 53 299 73"/>${[[1,73],[46,45],[69,65],[98,36],[202,54],[232,34],[251,60],[281,53],[299,73],[171,31]].map(([x,y],i)=>'<path transform="translate('+x+' '+y+') scale('+(i%2?.7:1.25)+')" d="M0-10 2-2 8 0 2 2 0 10-2 2-8 0-2-2Z"/>').join('')}</svg><span class="spark">✧　✦　✧</span>`,
  C:'<div class="tape"></div>'+flower('#ff6541')+flower('#67c4ac'),
  D:''
}[theme]
const lines=[]
birthdayLetter.paragraphs.forEach((text,i)=>{
  const node=document.createElement(i?'p':'h1')
  for(const word of text.split(' ')){
    const span=document.createElement('span')
    span.textContent=word+' '
    node.append(span)
    lines.push(span)
  }
  get('#message').append(node)
})
const video=get('video'), surface=get('article'), main=get('main'), footer=get('footer')
const fold=document.createElement('div')
fold.id='fold'
surface.append(fold)
const clamp=n=>Math.max(0,Math.min(1,n))
const ease=n=>1-Math.pow(1-clamp(n),3)
let draw
export function setup(){
  const file=innerWidth<innerHeight?'celular':'desktop'
  video.poster='../'+file+'.jpg'
  video.src='../'+file+'.mp4'
  draw=makeParty(get('canvas'),theme)
  if(!interactive){
    const limit=Math.min(1,(innerHeight*.96-footer.offsetHeight-parseFloat(getComputedStyle(footer).marginTop))/surface.offsetHeight)
    surface.style.zoom=limit
  }
}
setup()
export const end=8
export function resizeParty(){
  draw=makeParty(get('canvas'),theme)
}
export function render(t){
  const open=ease((t-2.47)/1.42)
  const unfold=clamp((t-2.67)/.94)
  surface.style.clipPath=unfold===1?'none':'inset(0 -15% '+50*(1-Math.max(0,-Math.cos(unfold*Math.PI)))+'% -15%)'
  fold.style.transform='rotateX('+(-180*unfold)+'deg)'
  fold.style.opacity=1-clamp((unfold-.4)*8)
  const dim=clamp((t-2.34)/1.12)
  get('#light').style.opacity=dim*.97+.03
  const backdrop=interactive?get('#scene'):video
  backdrop.style.filter='blur('+dim*6+'px)'
  backdrop.style.transform='scale('+(1+.055*dim)+')'
  main.style.opacity=clamp((t-2.47)*3)
  const mobile=innerHeight>innerWidth
  const tilt={A:0,B:0,C:-3,D:0}[theme]
  const rotation={A:-15,B:11,C:-19,D:20}[theme]
  const bend={A:64,B:-54,C:32,D:46}[theme]
  surface.style.transform='translate('+(1-open)*(mobile?2:5.5)+'vw,'+(1-open)*(mobile?11:8)+'vh) rotateX('+(1-open)*bend+'deg) rotate('+(tilt+(1-open)*rotation)+'deg) scale('+(open*.68+.32)+')'
  lines.forEach((span,i)=>span.style.opacity=clamp((t-3.62-i*(end-4.1)/(lines.length-1))/.48))
  footer.style.opacity=clamp((t-(interactive?3.64:end))*2.6)
  draw(t-end)
}
let start=performance.now(),played=false
function frame(time){
  const t=(time-start)/1000
  if(t>15.4){start=time;video.currentTime=0;played=false;requestAnimationFrame(frame);return}
  if(t>.62 && !played){played=true;video.play().catch(()=>{})}
  render(t)
  requestAnimationFrame(frame)
}
if(interactive){
  render(0)
}else if(params.has('tempo')){
  const t=Number(params.get('tempo'))
  video.onloadedmetadata=()=>{video.currentTime=Math.min(video.duration-.05,Math.max(.001,t-.62))}
  video.onseeked=()=>{render(t);document.body.dataset.ready='yes'}
  render(t)
}else{
  requestAnimationFrame(frame)
}
if(!interactive)window.addEventListener('resize',()=>{surface.style.zoom=1;setup();start=performance.now();played=false})
