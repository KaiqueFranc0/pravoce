import { fittedTop } from './fitted-tops'
import { clothes, type Garment } from '../../config/doll-clothes'

export function mountWardrobe(root: HTMLElement, onFailure: () => void) {
  const stage = root.querySelector<HTMLElement>('.stage')!
  const reset = root.querySelector<HTMLButtonElement>('#thought')!
  const bubble = root.querySelector<HTMLElement>('#bubble')!
  const instruction = bubble.textContent
  const portrait = matchMedia('(orientation: portrait)')
  const worn = new Map<Garment['category'], Garment>()
  const buttons = new Map<Garment, HTMLButtonElement>()
  type Pointer = { id:number, x:number, y:number, dx:number, dy:number }
  let active: { piece:Garment, pointer?:Pointer, over:boolean } | undefined

  function panel(piece:Garment) {
    return portrait.matches ? piece.portrait : piece.landscape
  }
  function place(piece:Garment, fit:boolean) {
    const button = buttons.get(piece)!
    const [x,y,w,h] = panel(piece)[fit ? 'fit' : 'hook']
    const width = portrait.matches ? 464 : 1407
    Object.assign(button.style,{
      left:x/width*100+'%', top:y/838*100+'%',
      width:w/width*100+'%', height:h/838*100+'%',
      zIndex:active?.piece === piece ? 3 : piece.layer,
    })
    button.classList.toggle('on-doll',fit)
    button.setAttribute('aria-pressed',String(worn.get(piece.category) === piece))
  }

  function finish(success = false) {
    const piece = active?.piece
    active = undefined
    if (piece) {
      delete buttons.get(piece)!.dataset.moving
      if (success) worn.set(piece.category,piece)
    }
    for (const item of clothes) place(item,worn.get(item.category) === item)
    reset.disabled = !worn.size
    bubble.classList.toggle('worn',!!worn.size)
    bubble.textContent = success && piece ? piece.thought : worn.size ? 'Experimente outra combinação!' : instruction
  }

  function connect(piece:Garment, button:HTMLButtonElement) {
    button.onpointerdown = e => {
      if (worn.get(piece.category) === piece || active || e.button !== 0 || !e.isPrimary) return
      const box = button.getBoundingClientRect()
      button.setPointerCapture(e.pointerId)
      active = { piece, over:false, pointer:{
        id:e.pointerId, x:e.clientX, y:e.clientY, dx:e.clientX-box.left, dy:e.clientY-box.top,
      }}
      button.dataset.moving = ''
      button.style.zIndex = '3'
    }
    button.onpointermove = e => {
      const p = active?.pointer
      if (p?.id !== e.pointerId) return
      const box = stage.getBoundingClientRect()
      button.style.left = e.clientX - box.left - p.dx + 'px'
      button.style.top = e.clientY - box.top - p.dy + 'px'
    }
    button.onpointerup = e => {
      const p = active?.pointer
      if (p?.id !== e.pointerId) return
      const box = stage.getBoundingClientRect()
      const [left,top,width,height] = panel(piece).target
      const x = (e.clientX-box.left)/box.width * (portrait.matches ? 464 : 1407)
      const y = (e.clientY-box.top)/box.height * 838
      const moved = Math.hypot(e.clientX-p.x,e.clientY-p.y) > 5
      finish(moved && x>=left && x<=left+width && y>=top && y<=top+height)
    }
    button.onlostpointercapture = button.onpointercancel = e => {
      if (active?.pointer?.id === e.pointerId) finish()
    }
    button.onkeydown = e => {
      if (active?.pointer || e.repeat) return
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault()
        if (active) return finish(active.over)
        if (worn.get(piece.category) === piece) {
          worn.delete(piece.category)
          return finish()
        }
        active = { piece, over:false }
        bubble.textContent = 'Use a seta para levar à boneca.'
      } else if (active && ['ArrowLeft','ArrowRight'].includes(e.key)) {
        e.preventDefault()
        active.over = e.key === (piece.category === 'top' ? 'ArrowRight' : 'ArrowLeft')
        place(piece,active.over)
        bubble.textContent = active.over ? 'Enter para vestir.' : instruction
      } else if (active && e.key === 'Escape') finish()
    }
    button.onblur = () => { if (active?.piece === piece && !active.pointer) finish() }
  }

  for (const piece of clothes) {
    const button = document.createElement('button')
    button.id = piece.id
    button.className = 'garment'
    button.setAttribute('aria-label',piece.name)
    button.setAttribute('aria-describedby','keys')
    if (piece.sprite) {
      const fabric = document.createElement('span')
      const [x,y,w,h] = piece.sprite.box
      fabric.style.backgroundSize = 1876/w*100+'% '+838/h*100+'%'
      fabric.style.backgroundPosition = x/(1876-w)*100+'% '+y/(838-h)*100+'%'
      const points = piece.sprite.outline.split(' ').map(pair => {
        const [a,b] = pair.split(',').map(Number)
        return a/w*100+'% '+b/h*100+'%'
      })
      fabric.style.clipPath = 'polygon('+points.join(',')+')'
      button.append(fabric)
      if (piece.id === 'star' || piece.id === 'ruffles') button.append(fittedTop(piece.id))
    } else {
      const image = new Image()
      image.onerror = onFailure
      image.src = '/assets/dollhouse/jacket.webp'
      image.alt = ''
      image.draggable = false
      button.append(image)
    }
    stage.append(button)
    buttons.set(piece,button)
    connect(piece,button)
  }
  reset.onclick = () => { worn.clear(); finish(); buttons.get(clothes[0])!.focus() }
  const resize = () => finish()
  window.addEventListener('resize',resize)
  finish()
  return () => {
    window.removeEventListener('resize',resize)
    reset.onclick = null
    for (const button of buttons.values()) button.remove()
  }
}