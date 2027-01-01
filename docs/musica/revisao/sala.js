import { playlists } from '../../../src/config/playlists.ts'

const descriptions = [
  'Reuni nesta playlist todas as músicas que você postou nas notas desde que comecei a te seguir.',
  'Com base na performance que você mostrou ao mundo, montei uma playlist que talvez te agrade.',
]
const get = selector => document.querySelector(selector)
const albums = [...document.querySelectorAll('.album')]
const popup = get('.popup')
const hintKey = 'preview:prata-salvia:escolheu'
const forceMotion = new URLSearchParams(location.search).get('movimento') === '1'
document.body.classList.toggle('motion', forceMotion)
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
let current = -1
let busy = false
let exiting = false

try { get('.hint').hidden = localStorage.getItem(hintKey) === '1' } catch { /* sessão privada */ }

function showDetails(exit = false) {
  exiting = exit
  get('#title').textContent = exit ? 'Fim da prévia' : albums[current].querySelector('button').ariaLabel
  get('#description').textContent = exit ? 'Na experiência completa, a escada leva ao térreo.' : descriptions[current]
  get('#warning').hidden = exit
  get('.cta').hidden = exit
  get('[role=status]').hidden = true
  get('.back').textContent = exit ? 'Voltar aos discos' : 'Continuar por aqui'
  popup.showModal()
}
get('.back').onclick = () => popup.close()
popup.onclick = event => { if (event.target === popup) popup.close() }
get('.exit').onclick = () => { if (!busy) showDetails(true) }
get('.cta').onclick = () => {
  if (exiting) return
  const {url} = current === 0 ? playlists.a : playlists.b
  if (/^https:\/\/open\.spotify\.com\/playlist\/[a-zA-Z0-9]+(\?|$)/.test(url)) {
    window.open(url, '_blank', 'noopener,noreferrer')
    popup.close()
  } else {
    const status = get('[role=status]')
    status.textContent = 'O link desta playlist ainda não foi configurado.'
    status.hidden = false
  }
}

async function move(node, frames, duration, reverse) {
  if (!forceMotion && reduced.matches) return
  const animation = node.animate(frames, {
    duration, direction: reverse ? 'reverse' : 'normal',
    easing: 'cubic-bezier(.4,0,.2,1)', fill: 'both'
  })
  await animation.finished
  animation.cancel()
}

// O vinil desliza por trás da capa antes de passar para o plano do prato.
async function transfer(index, returning) {
  const album = albums[index]
  const source = album.querySelector('.disc')
  const record = returning ? get('.platter .disc') : source.cloneNode()
  if (!returning) get('.pin').before(record)
  const vertical = matchMedia('(orientation:portrait)').matches
  const slide = vertical ? 'translateY(-102%)' : 'translateX(51%)'
  const sleeveFrames = [{transform:'none'}, {transform:slide}]
  if (!returning) {
    record.hidden = true
    await move(source, sleeveFrames, 330, false)
    record.hidden = false
    album.classList.add('selected')
  }
  source.style.transform = slide
  const from = source.getBoundingClientRect()
  const to = record.getBoundingClientRect()
  source.style.transform = ''
  const dx = from.x + from.width/2 - to.x - to.width/2
  const dy = from.y + from.height/2 - to.y - to.height/2
  const scale = source.offsetWidth / record.offsetWidth
  record.style.zIndex = 1
  await move(record, [
    {transform: 'translate('+dx+'px,'+dy+'px) scale('+scale+') rotate('+(index ? 4 : -5)+'deg)'},
    {transform: 'translate('+dx*.48+'px,'+(dy*.48-to.width*.085)+'px) scale('+((scale+1)*.54)+') rotate(12deg)',offset:.5},
    {transform: 'none'}
  ], returning ? 520 : 740, returning)
  if (returning) {
    record.remove()
    album.classList.remove('selected')
    await move(source, sleeveFrames, 260, true)
  } else {
    record.style.zIndex = ''
    record.classList.add('spinning')
  }
}

async function arm(lift) {
  await move(get('.arm'), [{rotate:'0deg'}, {rotate:'20deg'}], 430, lift)
  document.body.classList.toggle('playing', !lift)
}

albums.forEach((album, index) => {
  album.querySelector('button').onclick = async () => {
    if (busy || popup.open) return
    busy = true
    get('.hint').hidden = true
    try { localStorage.setItem(hintKey, '1') } catch { /* sessão privada */ }
    try {
      if (current !== index) {
        if (current >= 0) {
          await arm(true)
          get('.spinning').classList.remove('spinning')
          await transfer(current, true)
        }
        await transfer(index, false)
        current = index
        await arm(false)
        if (forceMotion || !reduced.matches) await new Promise(resolve => setTimeout(resolve, 380))
      }
      showDetails()
    } finally {
      busy = false
    }
  }
})
