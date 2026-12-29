// Estudo de composição. Ordem fixa para revisar as cinco propostas, sem histórico.
import { createFace } from './face.js'
import { trios } from '../../src/config/tarot-trios.ts'
const el = selector => document.querySelector(selector)
const hint = el('#hint')
const slots = el('.slots')
const fan = el('.fan')
const footer = el('footer')
const paper = el('#paper')
const repeat = el('#repeat')
const back = new Image()
back.src = 'verso.svg'
let current=0

function showReading(){
  const trio=trios[current]
  el('#title').textContent=trio.titulo
  el('#reading').textContent=trio.leitura
  el('#notes').replaceChildren()
  for(const {nome,texto} of trio.cartas){
    if(!texto) continue
    const line=document.createElement('p')
    const label=document.createElement('strong')
    label.textContent=nome+'. '
    line.append(label,texto)
    el('#notes').append(line)
  }
  el('#notes').hidden=!el('#notes').childElementCount
  paper.showModal()
  paper.scrollTop=0
}

const reduced = matchMedia('(prefers-reduced-motion: reduce)')

function waitForMotion(element) {
  return Promise.allSettled(element.getAnimations({ subtree: true }).map(a => a.finished))
}

function deal(card, slot, face) {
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
  if (reduced.matches) return
  const x = from.left + from.width / 2 - to.left - to.width / 2
  const y = from.top + from.height / 2 - to.top - to.height / 2
  return flip.animate([
    { transform: `translate(${x}px,${y}px) rotate(${angle}) scale(${scale})` },
    { transform: 'translate(0,0) rotate(0deg) scale(1)' },
  ], { duration: 330, easing: 'cubic-bezier(.2,.75,.25,1)' }).finished
}

async function reveal(trio, deals) {
  hint.textContent = 'Revelando suas cartas…'
  await Promise.allSettled(deals)
  for (const [index, slot] of Array.from(slots.children).entries()) {
    const label = document.createElement('small')
    label.textContent = trio.cartas[index].nome
    slot.style.setProperty('--wait', index * 380 + 'ms')
    slot.append(label)
    slot.classList.add('revealed')
  }
  await waitForMotion(slots)
  slots.removeAttribute('aria-hidden')
  hint.textContent = trio.titulo
  footer.hidden = false
  if (document.activeElement === document.body) el('footer .gold').focus({preventScroll:true})
}

async function study(focusDeck = false) {
  repeat.hidden = true
  const trio = trios[current]
  const faces = trio.cartas.map(({nome}) => createFace(nome))
  const deals = []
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
    card.style.setProperty('--i', i - 3)
    card.style.setProperty('--side', i % 2 ? 1 : -1)
    card.style.setProperty('--order', i)
    card.onclick = () => {
      const index = deals.length
      if (card.disabled || index >= 3) return
      repeat.hidden = true
      const keyboard = card.matches(':focus-visible')
      deals.push(deal(card, slots.children[index], faces[index]))
      if (deals.length === 3) {
        fan.replaceChildren()
        reveal(trio, deals)
      } else {
        hint.textContent = deals.length === 1 ? 'Escolha mais duas cartas.' : 'Escolha a última carta.'
        if (keyboard) fan.querySelector(':enabled').focus({preventScroll:true})
      }
    }
    fan.append(card)
  }
  await Promise.allSettled([back.decode(), el('picture img').decode()])
  if (document.hidden) await new Promise(resolve =>
    document.addEventListener('visibilitychange', resolve, {once:true}))
  await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))
  fan.classList.add('running')
  await Promise.all(Array.from(fan.children, waitForMotion))
  fan.classList.remove('shuffling', 'running')
  repeat.hidden = false
  for (const card of fan.children) card.disabled = false
  hint.textContent = 'Escolha três cartas do leque.'
  if (focusDeck && document.activeElement === document.body) fan.firstChild.focus({preventScroll:true})
}

el('footer .gold').onclick = showReading
repeat.onclick = () => study(true)
el('.next').onclick = () => {
  current = (current + 1) % trios.length
  study(true)
}
el('#stairs').onclick = () => el('#exit').showModal()
study()
