import type { Garment, Rect } from '../../config/doll-clothes'

// The hanging pieces are wider than the doll's torso. Keep their fronts and
// tailor each sleeve around the shoulders, elbows and wrists in the base art.
const fabrics = [
  ['#167787','#42d5de','#90f4f5','#28b7c6','#096174'],
  ['#d07402','#ffbd00','#ffe467','#ffa708','#a54e00'],
  ['#af084a','#fc3382','#ff91ba','#ed1461','#92043b'],
]

function sleeve(i:number, right:boolean) {
  const jacket=i===2
  const puff=i===0
  const fabric='url(#fabric'+i+')'
  const seam=fabrics[i][4]
  // Work along the arm's axis, so the cuff crosses the wrist at right angles.
  const angle=right ? -28 : 28
  const x=right?1188:1136
  const end=jacket?73:puff?28:25
  const w=jacket?8:11
  const shape=jacket
    ? 'M-10 3 Q-9 -11 6 -8 Q12 -7 11 12 L10 28 Q13 35 10 39 Q12 49 8 68 Q1 71 -8 68 Q-12 53 -10 39 Q-13 37 -10 32Z'
    : puff
      ? 'M-12 21 C-18 6 -12 -10 2 -8 Q13 -8 13 9 L12 21 Q0 25 -12 21Z'
      : 'M-11 22 L-10 4 Q-9 -11 5 -8 Q12 -5 11 22 Q0 25 -11 22Z'
  const edge=jacket?66:puff?20:21
  return `<g transform="translate(${x} 371) rotate(${angle})">
    <path d="${shape}" fill="${fabric}" stroke="${seam}" stroke-width=".45"/>
    <path d="M${right?0:-5} -3 Q${right?-4:-9} 0 ${right?-2:-7} ${jacket?27:13}" fill="none" stroke="#fff" opacity=".58" stroke-linecap="round" stroke-width="1.6"/>
    ${jacket?'<path d="M-8 34 Q0 38 7 35 M-6 41 Q0 42 4 40" stroke="#ac0649" opacity=".48" fill="none"/><path d="M-7 43 L-6 62" stroke="#fff" stroke-width="1.3" opacity=".36"/>':''}
    <path d="M${-w} ${edge} Q0 ${edge+3} ${w} ${edge} L${w} ${end} Q0 ${end+3} ${-w} ${end}Z" fill="${fabric}" stroke="${seam}" stroke-width=".65"/>
    <path d="M${-w+1} ${edge+1} Q0 ${edge+4} ${w-1} ${edge+1}" stroke="white" stroke-opacity=".65" fill="none"/>
  </g>`
}

const fronts=[
  'M1146 361 Q1162 392 1178 361 L1186 363 Q1182 383 1192 396 L1190 402 L1195 425 Q1163 434 1130 425 L1135 402 L1133 397 Q1143 383 1138 364Z',
  'M1150 360 Q1162 381 1175 360 L1186 363 Q1183 381 1190 393 L1193 424 Q1161 429 1131 424 L1134 393 Q1141 376 1138 363Z',
  'M1149 357 L1149 368 L1163 398 L1175 367 L1175 357 Q1183 359 1192 367 Q1184 382 1190 397 L1195 431 Q1178 435 1165 434 L1162 429 L1159 434 Q1145 435 1129 431 L1135 397 Q1140 380 1132 367 Q1140 359 1149 357Z'
]
export function fittedTop(p:Garment, sprite:(piece:Garment, box:Rect)=>string){
  const i=p.i
  const bounds:Rect=([[1111,359,101,74],[1114,358,96,70],[1107,356,109,80]] as const)[i]
  const stops=fabrics[i].map((c,n)=>`<stop offset="${[0,.16,.31,.66,1][n]}" stop-color="${c}"/>`).join('')
  return `<defs>
    <linearGradient id="fabric${i}">${stops}</linearGradient>
    <clipPath id="front${i}"><path d="${fronts[i]}"/></clipPath>
  </defs>
  ${sleeve(i,false)}${sleeve(i,true)}
  <path d="${fronts[i]}" fill="${fabrics[i][3]}"/>
  <g clip-path="url(#front${i})">${sprite(p,bounds)}</g>`
}
