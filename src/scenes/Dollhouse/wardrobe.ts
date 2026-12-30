import { clothes, targets, type Garment, type Rect } from '../../config/doll-clothes'
import { fittedTop } from './fitted-tops'

type Piece = Garment & {button:HTMLButtonElement}
type Drag = {
  p:Piece, id:number|null, origin:Rect, on:boolean, start?:DOMPoint,
  moved:boolean, over:boolean, returning?:boolean
}

function emptyHook(p:Garment,mobile:boolean){
  const [x,y,w,h]=mobile?p.small:p.src
  const [cx,cy]= (mobile
    ? [[101,322],[99,398],[98,477],[333,320],[337,405],[337,482]]
    : [[863,215],[866,334],[860,446],[1467,216],[1473,344],[1479,450]])[p.i]
  const r=mobile?9:13
  // Recesses in the plastic mark where to return each garment.
  const edge=p.path
  return `<g transform="translate(${x} ${y}) scale(${w/p.src[2]} ${h/p.src[3]})" stroke-linejoin="round">
    <path d="${edge}" fill="#83bed0" stroke="#83bed0" stroke-width="17" filter="url(#softEdge)"/>
    <path d="${edge}" transform="translate(0 4)" fill="#a7e1ed" stroke="#b9edf4" stroke-width="8"/>
    <path d="${edge}" fill="url(#slot)" stroke="#4b96ad" stroke-width="7"/>
    <path d="${edge}" fill="none" stroke="#a9e2ed" stroke-width="1.6" opacity=".6"/>
    </g>
    <circle cx="${cx+2}" cy="${cy+r*.6}" r="${r+1}" fill="#285368" opacity=".6" filter="url(#softEdge)"/>
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#peg)"/>`
}
function display(root:HTMLElement,text:string | undefined,mobile:boolean){
  const phrase=text || 'Arraste as roupas até a boneca.'
  const message=root.querySelector<HTMLElement>('#message')!
  message.textContent=phrase
  const plaque=root.querySelector<SVGElement>('#speech')!
  plaque.setAttribute('d',mobile
    ?'M116 206 V185 Q116 171 132 171 H318 Q338 171 338 187 V206 Q322 210 318 235 Q231 245 137 235 Q137 209 116 204Z'
    :'M969 109 V77 Q973 55 1000 55 H1330 Q1366 55 1366 80 V110 Q1339 114 1332 153 Q1170 171 997 155 Q996 120 969 109Z')
  const words=phrase.split(' ')
  const lines=words.map((_,i)=>[words.slice(0,i).join(' '),words.slice(i).join(' ')])
    .filter(([a])=>a).sort(([a,b],[c,d])=>Math.abs(a.length-b.length)-Math.abs(c.length-d.length))[0]||[phrase]
  const label=root.querySelector<SVGElement>('#lettering')!
  const x=mobile?225:1165
  const y=mobile?204:107
  const size=mobile?22:40
  const nodes=lines.map((line,i)=>{
    const t=document.createElementNS('http://www.w3.org/2000/svg','text')
    t.textContent=line
    t.setAttribute('x',String(x))
    t.setAttribute('y',String(y+(i-.5)*size+size*.34))
    return t
  })
  label.replaceChildren(...nodes)
  label.style.fontSize=size+'px'
  const available=mobile?[201,167]:[367,316]
  const factor=Math.min(1,...nodes.map((t,i)=>available[i]/t.getComputedTextLength()))
  label.style.fontSize=size*factor+'px'
  nodes.forEach((t,i)=>{
    t.setAttribute('y',String(y+((i-.5)*size+size*.34)*factor))
    const face=t.cloneNode(true) as SVGTextElement
    face.setAttribute('stroke','white')
    face.setAttribute('stroke-width','.035em')
    face.setAttribute('aria-hidden','true')
    label.append(face)
  })
}

export function mountWardrobe(root:HTMLElement){
  const svg=root.querySelector('svg')!
  const drag=root.querySelector<SVGGElement>('#drag')!
  const hooks=root.querySelector<SVGGElement>('#hooks')!
  const outfit=root.querySelector<SVGGElement>('#outfit')!
  const reset=root.querySelector<HTMLButtonElement>('#thought')!
  const stairs=root.querySelector<HTMLButtonElement>('#stairs')!
  const defs=document.createElementNS('http://www.w3.org/2000/svg','defs')
  svg.append(defs)
  const pieces=clothes.map(piece=>{
    const {id,name,i,src,path}=piece
    const button=document.createElement('button')
    button.className='garment'
    button.id=id
    button.setAttribute('aria-label',name)
    button.setAttribute('aria-describedby','help')
    root.append(button)
    defs.insertAdjacentHTML('beforeend',
      `<clipPath id="cut${i}"><path d="${path}"/></clipPath>
      <g id="cloth${i}" clip-path="url(#cut${i})"><use href="#art" x="${-src[0]}" y="${-src[1]}"/></g>`)
    return {...piece,button}
  })
  let mobile:boolean, left:number, width:number, active:Drag|undefined, timer:number|undefined
  const worn=new Map<Piece['category'],Piece>()
  const box=(p:Piece)=>mobile?p.small:p.src
  const position=([x,y,w,h]:Rect):Rect=>mobile?[217+(x-1163)*.675,407+(y-361)*.72,w*.675,h*.72]:[x,y,w,h]
  function place(el:HTMLElement,[x,y,w,h]:Rect){
    Object.assign(el.style,{left:(x-left)*100/width+'%',top:y*100/819+'%',width:w*100/width+'%',height:h*100/819+'%'})
  }
  function sprite(p:Garment,[x,y,w,h]:Rect){
    return `<use href="#cloth${p.i}" transform="translate(${x} ${y}) scale(${w/p.src[2]} ${h/p.src[3]})"/>`
  }
  function dress(){
    const absent=new Set(worn.values())
    if(active) absent.add(active.p)
    hooks.innerHTML=Array.from(absent,p=>emptyHook(p,mobile)).join('')
    outfit.setAttribute('transform',mobile?'translate(217 407) scale(.675 .72) translate(-1163 -361)':'')
    outfit.innerHTML=[...worn.values()].filter(p=>p!==active?.p).sort((a,b)=>a.layer-b.layer)
      .map(p=>`<g class="fabric" data-index="${p.i}" data-piece="${p.id}">${p.category==='top'?fittedTop(p,sprite):sprite(p,p.fit)}</g>`).join('')
    for(const p of pieces){
      const on=worn.get(p.category)===p
      place(p.button,on?position(p.fit):box(p))
      p.button.setAttribute('aria-pressed',String(on))
      p.button.style.zIndex=String(p.layer)
    }
  }
  const say=(text?:string)=>display(root,text,mobile)
  function layout(){
    cancel()
    mobile=matchMedia('(orientation:portrait)').matches
    left=mobile?0:429
    width=mobile?420:1492
    svg.setAttribute('viewBox',`${left} 0 ${width} 819`)
    place(reset,mobile?[28,683,182,76]:[797,687,328,120])
    place(stairs,mobile?[230,684,172,77]:[1203,684,326,125])
    say()
    dress()
  }
  function point(e:PointerEvent){
    return new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM()!.inverse())
  }
  function move(x:number,y:number){
    drag.style.transform=`translate(${x}px,${y}px)`
  }
  function cancel(){
    clearTimeout(timer)
    drag.classList.remove('return')
    drag.replaceChildren()
    active?.p.button.classList.remove('ready')
    active=undefined
  }
  function finish(success:boolean,remove=false){
    if(!active)return
    const {p}=active
    p.button.classList.remove('ready')
    // Escape must release the selection before the next keyboard action.
    if(!success && !remove && active.moved && active.id!==null &&
      !matchMedia('(prefers-reduced-motion:reduce)').matches){
      const [x,y]=active.origin
      drag.classList.add('return')
      move(x,y)
      timer=window.setTimeout(()=>{cancel();dress()},220)
      active.returning=true
      say()
      return
    }
    if(remove)worn.delete(p.category)
    else if(success)worn.set(p.category,p)
    cancel()
    dress()
    say(success?p.thought:undefined)
    if(success && !matchMedia('(prefers-reduced-motion:reduce)').matches)
      (outfit.querySelector('[data-index="'+p.i+'"]') ?? outfit.lastElementChild)?.animate([{opacity:.5},{opacity:1}],{duration:160})
  }
  function begin(p:Piece,id:number|null){
    if(active?.returning){cancel();dress()}
    if(active)return false
    const on=worn.get(p.category)===p
    const origin=on?position(p.fit):box(p)
    active={p,id,on,origin, moved:false, over:false}
    return true
  }
  function lift(){
    if(!active)return
    const {p,origin:[x,y,w,h]}=active
    active.moved=true
    drag.innerHTML=sprite(p,[0,0,w,h])
    move(x,y)
    dress()
  }
  for(const p of pieces){
    const b=p.button
    b.onpointerdown=e=>{
      if(e.button!==0||!e.isPrimary||!begin(p,e.pointerId))return
      b.setPointerCapture(e.pointerId)
      active!.start=point(e)
    }
    b.onpointermove=e=>{
      if(active?.id!==e.pointerId||active.returning)return
      const pt=point(e),dx=pt.x-active.start!.x,dy=pt.y-active.start!.y
      if(!active.moved && Math.hypot(dx,dy)<5)return
      if(!active.moved)lift()
      move(active.origin[0]+dx,active.origin[1]+dy)
    }
    b.onpointerup=e=>{
      if(active?.id!==e.pointerId||active.returning)return
      const {x,y}=point(e)
      const [a,c,w,h]=position(targets[p.category])
      const [hx,hy,hw,hh]=box(p)
      const back=active.on && (!active.moved || (x>=hx-10 && x<=hx+hw+10 && y>=hy-10 && y<=hy+hh+10))
      finish(!back && active.moved && x>=a && x<=a+w && y>=c && y<=c+h,back)
    }
    b.onpointercancel=b.onlostpointercapture=e=>{
      if(active?.id===e.pointerId && !active.returning)finish(false)
    }
    b.onkeydown=e=>{
      if(e.repeat)return
      if(active?.returning){cancel();dress()}
      if(active?.id!=null)return
      if(['Enter',' '].includes(e.key)){
        e.preventDefault()
        if(active)return finish(active.over)
        if(!begin(p,null))return
        if(worn.get(p.category)===p)return finish(false,true)
        b.classList.add('ready')
        say('Use a seta até a boneca.')
      }else if(active && e.key==='Escape')finish(false)
      else if(active && e.key===(p.category==='top'?'ArrowRight':'ArrowLeft')){
        e.preventDefault()
        lift()
        active.over=true
        const [x,y]=position(p.fit)
        move(x,y)
        say('Enter para vestir.')
      }
    }
    b.onblur=()=>{if(active?.p===p && active.id===null)finish(false)}
  }
  reset.onclick=()=>{cancel();worn.clear();dress();say()}

  window.addEventListener('resize',layout)
  layout()
  return ()=>{
    window.removeEventListener('resize',layout)
    cancel()
    reset.onclick=null
    defs.remove()
    for(const piece of pieces) piece.button.remove()
  }
}
