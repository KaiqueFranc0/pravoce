// Estudo visual M2. Capas e textos provisórios, sem links externos ou áudio.
const lados = [
  { capa: 'lado-a.svg', titulo: 'Nas suas notas',
    descricao: 'Reuni aqui as músicas que você compartilhou nas notas do Instagram.' },
  { capa: 'lado-b.svg', titulo: 'Pensei em você',
    descricao: 'Escolhi essas músicas com base nas suas notas. Quem sabe você encontra uma nova favorita?' },
]

const el = selector => document.querySelector(selector)
const main = el('main')
const choice = el('.choice')
const detail = el('.detail')
let selected

function sleeve(lado) {
  const art = document.createElement('span')
  art.className = 'sleeve'
  const cover = new Image()
  cover.alt = ''
  cover.src = lado.capa
  art.append(cover)
  return art
}

for (const [i, lado] of lados.entries()) {
  const button = document.createElement('button')
  const label = document.createElement('span')
  label.textContent = lado.titulo
  button.setAttribute('aria-label', 'Lado ' + (i ? 'B' : 'A') + ', ' + lado.titulo)
  button.append(sleeve(lado), label)
  button.onclick = () => {
    selected = button
    const start = button.firstChild.getBoundingClientRect()
    el('.art').replaceChildren(sleeve(lado))
    el('#name').textContent = lado.titulo
    el('#description').textContent = lado.descricao
    choice.hidden = true
    detail.hidden = false
    main.classList.add('selected')
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const art = el('.art')
      const end = art.getBoundingClientRect()
      art.animate([
        { transform: `translate(${start.left-end.left}px,${start.top-end.top}px) scale(${start.width/end.width})` },
        { transform: 'none' },
      ], {duration:380, easing:'cubic-bezier(.2,.75,.2,1)'})
    }
    el('#open').focus({preventScroll:true})
  }
  el('.records').append(button)
}

function back() {
  detail.hidden = true
  choice.hidden = false
  main.classList.remove('selected')
  selected.focus({preventScroll:true})
}
el('#back').onclick = back
el('#open').onclick = () => el('#notice').showModal()
el('#stairs').onclick = () => el('#exit').showModal()
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && !detail.hidden && !el('dialog[open]')) back()
})
