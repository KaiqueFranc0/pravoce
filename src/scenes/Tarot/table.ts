import { createFace } from './face'
import { trios } from '../../config/tarot-trios'
import { restoreDraw, saveDraw, reserve, finish, type Trio } from './draw'

export function mountTable(root:HTMLElement,signal:AbortSignal) {
  const el = (selector:string) => root.querySelector<HTMLElement>(selector)!
  const hint = el('#hint')
  const slots = el('.slots')
  const fan = el('.fan')
  const footer = el('footer')
  const paper = el('#paper') as HTMLDialogElement
  const repeat = el('#again')
  const back = new Image()
  back.src = '/assets/tarot/sol.svg'
  let draw = restoreDraw()
  const trioForDraw = () => trios.find(t=>t.id===draw.id)!
  const resumeHint = () => draw.picks.length===1 ? 'Escolha mais duas cartas.' : 'Escolha a última carta.'
  
  function showReading(){
    const trio=trioForDraw()
    el('#title').textContent=trio.titulo
    el('#names').textContent=trio.cartas.map(c=>c.nome).join(' · ')
    el('#advice').textContent=trio.leitura
    el('#memory').textContent=trio.memoria
    paper.showModal()
    paper.scrollTop=0
  }
  
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  
  function waitForMotion(element:Element) {
    return Promise.allSettled(element.getAnimations({ subtree: true }).map(a => a.finished))
  }
  
  function deal(card:HTMLButtonElement, slot:Element, face:HTMLElement) {
    const from = card.getBoundingClientRect()
    const to = slot.getBoundingClientRect()
    const angle = getComputedStyle(card).rotate
    const scale = card.offsetWidth / to.width
    card.disabled = true
    card.hidden = true
    const flip = document.createElement('div')
    flip.className = 'flip'
    flip.append(face)
    slot.replaceChildren(flip)

    const x = from.left + from.width / 2 - to.left - to.width / 2
    const y = from.top + from.height / 2 - to.top - to.height / 2
    return flip.animate([
      { transform: `translate(${x}px,${y}px) rotate(${angle}) scale(${scale})` },
      { transform: 'translate(0,0) rotate(0deg) scale(1)' },
    ], { duration: reduced.matches ? 280 : 440, easing: 'cubic-bezier(.2,.75,.25,1)' }).finished
  }
  
  async function reveal(trio:Trio, deals:unknown[]) {
    hint.textContent = 'Revelando suas cartas…'
    await Promise.allSettled(deals)
    if(signal.aborted) return
    for (const [index, slot] of Array.from(slots.querySelectorAll<HTMLElement>(".slot")).entries()) {
      const label = document.createElement('small')
      label.textContent = trio.cartas[index].nome
      slot.style.setProperty('--wait', index * 420 + 'ms')
      slot.append(label)
      slot.classList.add('revealed')
    }
    await waitForMotion(slots)
    if(signal.aborted) return
    finish(draw)
    slots.removeAttribute('aria-hidden')
    hint.textContent = trio.titulo
    footer.hidden = false
    if (document.activeElement === document.body) el('footer .gold').focus({preventScroll:true})
  }
  
  async function startDraw(focusDeck = false) {
    repeat.hidden = true
    const trio = trioForDraw()
    const faces = trio.cartas.map(({nome}) => createFace(nome))
    const deals:unknown[] = []
    saveDraw(draw)
    footer.hidden = true
    slots.setAttribute('aria-hidden', 'true')
    slots.replaceChildren()
    fan.replaceChildren()
    hint.textContent = 'Embaralhando as cartas…'
    fan.classList.add('shuffling')
    for (const numeral of ['I','II','III']) {
      const slot = document.createElement('div')
      slot.className = 'slot'
      slot.textContent = numeral
      slots.append(slot)
    }
    for (let i = 0; i < 7; i++) {
      const card = document.createElement('button')
      card.className = 'back'
      card.disabled = true
      card.setAttribute('aria-label', 'Escolher carta ' + (i + 1))
      card.style.setProperty('--i', String(i - 3))
      card.style.setProperty('--side', i % 2 ? '1' : '-1')
      card.style.setProperty('--order', String(i))
      card.onclick = () => {
        const index = deals.length
        if (card.disabled || index >= 3) return
        repeat.hidden = true
        draw.picks.push(i)
        saveDraw(draw)
        const keyboard = card.matches(':focus-visible')
        deals.push(deal(card, slots.children[index], faces[index]))
        if (deals.length === 3) {
          fan.replaceChildren()
          reveal(trio, deals)
        } else {
          hint.textContent = resumeHint()
          if (keyboard) fan.querySelector<HTMLElement>(':enabled')?.focus({preventScroll:true})
        }
      }
      fan.append(card)
    }
    if(draw.picks.length) {
      draw.picks.forEach((i,index)=>{
        const button = fan.children[i] as HTMLButtonElement
        button.hidden = true
        const flip = document.createElement('div')
        flip.className = 'flip'
        flip.append(faces[index])
        slots.children[index].replaceChildren(flip)
        deals.push(undefined)
      })
      if(draw.picks.length===3){
        fan.replaceChildren()
        await reveal(trio,deals)
        return
      }
    } else {
    await Promise.allSettled([back.decode(), (el('picture img') as HTMLImageElement).decode()])
    if (document.hidden) await new Promise(resolve =>
      document.addEventListener('visibilitychange', resolve, {once:true,signal}))
    await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))
    if(signal.aborted) return
    fan.classList.add('running')
    await Promise.all(Array.from(fan.children, waitForMotion))
    }
    if(signal.aborted) return
    fan.classList.remove('shuffling', 'running')
    repeat.hidden = !!draw.picks.length
    for (const card of fan.querySelectorAll('button')) card.disabled = !!card.hidden
    hint.textContent = draw.picks.length ? resumeHint() : 'Escolha três cartas'
    if (focusDeck && document.activeElement === document.body) fan.querySelector("button")?.focus({preventScroll:true})
  }
  
  el('footer .gold').onclick = showReading
  repeat.onclick = () => startDraw(true)
  
  el('.next').onclick = () => {
    draw = reserve(draw.history)
    startDraw(true)
  }
  async function openCurtains(){
    const veil = el('.veil')
    const fabric = ['cortina','lateral','estrelas'].map(name=>{
      const image=new Image()
      image.src='/assets/tarot/'+name+'.svg'
      return image.decode()
    })
    await Promise.allSettled([...fabric,back.decode(),(el('picture img') as HTMLImageElement).decode()])
    if(document.hidden) await new Promise(resolve=>
      document.addEventListener('visibilitychange',resolve,{once:true,signal}))
    if(signal.aborted) return
    root.classList.add('opening')
    await waitForMotion(veil)
    if(signal.aborted) return
    veil.hidden=true
    await startDraw()
  }
  void openCurtains()
}
