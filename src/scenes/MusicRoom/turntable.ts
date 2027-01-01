import type { Side } from '../../config/playlists'

async function move(node: Element, frames: Keyframe[], duration: number, reverse = false) {
  const animation = node.animate(frames, {
    duration, direction: reverse ? 'reverse' : 'normal',
    easing: 'cubic-bezier(.4,0,.2,1)', fill: 'both',
  })
  try {
    await animation.finished
  } finally {
    animation.cancel()
  }
}

// A capa e o prato têm tamanhos e rotações diferentes. Medir após o deslize
// mantém o centro do vinil na mesma posição na troca entre os dois planos.
async function transfer(room: HTMLElement, side: Side, returning: boolean, place: (side?:Side)=>void) {
  const source = room.querySelector<HTMLElement>('[data-album="'+side+'"] .disc')!
  const slide = matchMedia('(orientation:portrait)').matches ? 'translateY(-102%)' : 'translateX(51%)'
  const sleeve = [{transform:'none'}, {transform:slide}]
  if (!returning) {
    await move(source, sleeve, 330)
    if (!room.isConnected) return
    place(side)
  }
  const record = room.querySelector<HTMLElement>('.platter .disc')!
  source.style.transform = slide
  const from = source.getBoundingClientRect()
  source.style.transform = ''
  const to = record.getBoundingClientRect()
  const dx = from.x + from.width/2 - to.x - to.width/2
  const dy = from.y + from.height/2 - to.y - to.height/2
  const scale = source.offsetWidth / record.offsetWidth
  await move(record, [
    {transform: `translate(${dx}px,${dy}px) scale(${scale}) rotate(${side==='b' ? 4 : -5}deg)`, zIndex:1},
    {transform: `translate(${dx*.48}px,${dy*.48-to.width*.085}px) scale(${(scale+1)*.54}) rotate(12deg)`, offset:.5, zIndex:1},
    {transform:'none', zIndex:1},
  ], returning ? 520 : 740, returning)
  if (returning && room.isConnected) {
    place()
    await move(source, sleeve, 260, true)
  }
}

export async function changeRecord(room: HTMLElement, previous: Side|undefined, next: Side,
  place: (side?:Side)=>void, spin: (active:boolean)=>void) {
  if (previous === next) return
  if (room.dataset.motion === 'reduced' || !room.animate) {
    place(next)
    spin(true)
    return
  }
  const arm = room.querySelector('.arm')!
  const swing = [{rotate:'0deg'}, {rotate:'20deg'}]
  if (previous) {
    await move(arm, swing, 430, true)
    if (!room.isConnected) return
    spin(false)
    await transfer(room, previous, true, place)
  }
  if (!room.isConnected) return
  await transfer(room, next, false, place)
  if (!room.isConnected) return
  spin(true)
  await move(arm, swing, 430)
  await new Promise(resolve=>setTimeout(resolve,380))
}
