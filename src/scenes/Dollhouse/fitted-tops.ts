// Molde no sistema local do tronco. O decote deixa o pescoço da boneca à vista.
// As duas mangas seguem a inclinação dos braços, com luz vinda da esquerda.
export function fittedTop(style: 'star' | 'ruffles') {
  const blue = style === 'ruffles'
  const palette = blue
    ? ['#015579','#078cae','#16b7d4','#62e2f2','#d0fcff']
    : ['#b35a04','#eb9406','#ffc519','#ffe369','#fffac4']
  const [dark,shade,base,light,shine] = palette
  const gradient = (id:string, stops:string[], vertical=false) =>
    `<linearGradient id="${style}-${id}" ${vertical ? 'x2="0" y2="1"' : ''}>${stops.map((color,i) =>
      `<stop offset="${i/(stops.length-1)}" stop-color="${color}"/>`).join('')}</linearGradient>`
  const paint = (name:string) => 'url(#'+style+'-'+name+')'
  const sleeve = `<path d="M18 6 Q5 9 1 24 Q0 27 4 30 Q12 36 21 37 L26 19Z"
    fill="${paint('sleeve')}" stroke="${shade}" stroke-width=".55"/>
    <path d="M2 24 Q11 32 21 33 L20 37 Q5 34 2 27Z" fill="${dark}" opacity=".35"/>
    <path d="M3 24 Q10 30 18 32" fill="none" stroke="${shine}" stroke-width="1" opacity=".7"/>
    <ellipse cx="12" cy="16" rx="2" ry="5" transform="rotate(43 12 15)" fill="white" opacity=".52" filter="${paint('blur')}"/>`
  const star = `<g transform="translate(8 7) scale(.84)"><path d="M50 27 Q51 27 52 30 L57 41 L70 42 Q73 42 71 45 L61 54 L64 67 Q64 70 61 68 L50 62 L39 68 Q36 70 36 67 L39 54 L29 45 Q27 42 30 42 L43 41 L48 30 Q49 27 50 27Z"
    fill="${paint('pink')}" stroke="#db426e" stroke-width=".65"/>
    <path d="M30 43 L44 42 L50 28 L56 41 L70 43" stroke="#ffd3cb" stroke-width="1" opacity=".64" fill="none"/></g>`
  function flounce(y:number,wide:number) {
    return `<g transform="translate(50 ${y}) scale(${wide} 1) translate(-50 0)">
      <path d="M24 0 Q50 10 76 0 L85 22 Q86 26 76 26 Q71 31 62 29 Q56 34 49 31 Q41 33 36 29 Q27 30 23 26 Q13 26 15 22Z"
        fill="${paint('pleats')}" stroke="${shade}" stroke-width=".7"/>
      <path d="M24 0 Q50 10 76 0 L85 22 Q86 26 76 26 Q71 31 62 29 Q56 34 49 31 Q41 33 36 29 Q27 30 23 26 Q13 26 15 22Z"
        fill="${paint('depth')}" opacity="${y===12 ? .28 : .88}"/>
      <path d="M20 21 L27 10 M34 25 L38 15 M51 27 L51 19 M65 25 L62 16 M79 22 L73 11"
        stroke="${shine}" stroke-width="1.6" stroke-linecap="round" opacity=".68" filter="${paint('blur')}"/>
    </g>`
  }
  const wrapper = document.createElement('div')
  wrapper.className = 'fitted-top'
  wrapper.innerHTML = `<svg viewBox="0 0 100 96" preserveAspectRatio="none" aria-hidden="true">
    <defs>
      ${gradient('body',[shade,base,light,base,base,shade])}
      ${gradient('sleeve',[shade,base,light,base,shade,dark])}
      ${gradient('trim',[shade,light,shine,light,shade])}
      ${gradient('pink',['#ff94a9','#ff548b','#ed3277'],true)}
      ${gradient('pleats',[shade,light,shade,base,light,shade,base,light,base,shade,light,base,shade,light,shade])}
      <linearGradient id="${style}-depth" x2="0" y2="1">
        <stop stop-color="${dark}"/><stop offset=".47" stop-color="${dark}" stop-opacity=".55"/>
        <stop offset=".74" stop-color="${light}" stop-opacity=".08"/><stop offset="1" stop-color="${dark}" stop-opacity=".5"/>
      </linearGradient>
      <radialGradient id="${style}-gloss" cx=".42" cy=".31" r=".62">
        <stop stop-color="${shine}" stop-opacity=".8"/><stop offset=".62" stop-color="${base}" stop-opacity=".24"/>
        <stop offset="1" stop-color="${dark}" stop-opacity=".24"/>
      </radialGradient>
      <filter id="${style}-blur"><feGaussianBlur stdDeviation="1"/></filter>
    </defs>
    ${sleeve}<g transform="translate(100 0) scale(-1 1)">${sleeve}</g>
    <g fill="${paint('body')}"><path id="${style}-bodice" d="M16 7 Q20 5 33 1 C34 18 66 18 67 1 Q79 4 84 7
      Q80 17 81 34 C81 48 69 60 78 78 L81 87 Q82 91 77 92 Q50 97 23 92 Q18 91 19 87 L22 78
      C31 60 19 48 19 34 Q20 17 16 7Z" stroke="${shade}" stroke-width=".65"/></g>
    <use href="#${style}-bodice" style="fill:${paint('gloss')}"/>
    <path d="M18 9 Q21 17 20 31 M82 9 Q79 17 80 31" stroke="${shine}" opacity=".32" fill="none"/>
    <path d="M21 86 Q50 92 79 86" stroke="${paint('trim')}" stroke-width="1.5" fill="none"/>
    ${blue ? flounce(58,.91)+flounce(34,.86)+flounce(12,.94) : star}
    <path d="M30 2 C32 24 68 24 70 2" stroke="${shade}" stroke-width="3" fill="none"/>
    <path d="M31 2 C33 22 67 22 69 2" stroke="${paint('trim')}" stroke-width="2" fill="none"/>
    <path d="M20 7 L27 5 M73 5 L79 7" stroke="${shine}" stroke-linecap="round" stroke-width=".8" opacity=".56"/>
  </svg>`
  return wrapper
}
