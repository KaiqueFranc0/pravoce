// Ensaio visual apenas. A sequência de pares é fixa para comparar as poses.
const choices=[...document.querySelectorAll('.choices button')]
const prompt=document.querySelector('h1')
const sides=[...document.querySelectorAll('.side')]
const fingers=[
  [33,94,70,21],[55,90,82,22],[78,92,75,22],[100,98,57,19]
]
function hand(side,index){
  const sleeve=index?'#245566':'#a33227'
  const skin=index?'#dd8951':'#ffba80'
  const edge=index?'#a95034':'#d66d47'
  const lit=index?'#ffbd80':'#ffe0aa'
  side.innerHTML=`<div class="arm"><svg viewBox="0 0 150 220" style="--skin:url(#skin${index})">
  <defs>
  <linearGradient id="skin${index}" x1="0" y1="0" x2="1" y2=".18">
    <stop stop-color="${edge}"/><stop offset=".24" stop-color="${skin}"/><stop offset=".64" stop-color="${lit}"/><stop offset="1" stop-color="${skin}"/>
  </linearGradient>
  <linearGradient id="cloth${index}"><stop stop-color="#15122a"/><stop offset=".3" stop-color="${sleeve}"/><stop offset=".85" stop-color="${sleeve}"/><stop offset="1" stop-color="#26192a"/></linearGradient>
  </defs>
  <g class="regular">
  <path d="M43 150 L42 211 L110 212 L102 150Z"/>
  </g>
  <g class="lizard" display="none" transform="translate(75 165) rotate(-69)">
    <!-- Perfil do dorso. O polegar fica atrás dos quatro dedos unidos. -->
    <path d="M-42 -16 Q-12 -23 4 -42 L42 -80 Q54 -95 66 -89
      L102 -75 Q114 -71 123 -61 L140 -47 Q144 -41 137 -37
      Q139 -30 130 -29 Q127 -24 116 -26 L82 -33
      Q72 -33 62 -22 Q48 -7 29 3 L-14 40Z"/>
    <path d="M27 2 Q50 -10 67 -31 Q77 -42 98 -38 L126 -32
      Q121 -23 107 -24 L82 -26 Q70 -22 58 -9 Q43 4 27 2Z"
      fill="${edge}"/>
    <path d="M8 -44 L43 -81 Q54 -95 67 -88 L103 -74 Q114 -70 122 -62
      L138 -49 Q143 -44 137 -40 L119 -46 L92 -58 L51 -62" stroke="none"/>
    <path d="M44 -71 Q58 -88 72 -79 L104 -66 Q114 -62 123 -54 L137 -42 Q143 -36 134 -33
      M45 -57 Q56 -73 72 -68 L105 -57 Q114 -54 124 -46 L134 -37 Q140 -30 129 -29
      M46 -44 Q56 -59 72 -56 L102 -48 Q112 -46 120 -39 L129 -32 Q133 -25 119 -26
      L84 -33 Q72 -35 61 -24" fill="none" stroke="#763529" stroke-width="1.9"/>
    <path d="M44 -78 Q54 -91 65 -86 L101 -72 M53 -75 Q60 -80 70 -76 L101 -64
      M57 -63 Q63 -68 75 -64 L102 -55 M60 -51 Q67 -55 79 -51 L101 -46"
      fill="none" stroke="${lit}" opacity=".8" stroke-width="2.6"/>
    <path d="M4 -14 Q22 -24 33 -42 M17 -9 Q33 -19 40 -32" stroke="${edge}" stroke-width="1.5" opacity=".6" fill="none"/>
  </g>
  <path d="M33 191 Q73 182 113 190 L141 535H7Z" fill="url(#cloth${index})"/>
  <path d="M33 200 Q76 191 113 199M32 210 Q76 201 114 209" stroke="#ffdd9b" stroke-width="4" fill="none"/>
  <g class="regular">
  <path d="M43 171 C44 154 22 141 22 105 Q22 87 33 87 L100 89 Q113 89 111 113 Q111 140 102 154 L104 172" />
  <path d="M38 89 Q68 95 96 92 L104 119 Q80 142 42 130Z" stroke="none"/>
  <g class="digits"></g>
  <path class="thumb"/>
  <path d="M85 144 Q94 137 95 125 M53 162 Q75 166 91 161" stroke="${edge}" stroke-width="1.6" fill="none"/>
  </g></svg></div>`
  const arm=side.querySelector('.arm')
  const digits=arm.querySelector('.digits')
  const thumb=arm.querySelector('.thumb')
  function pose(id){
    arm.querySelector('.lizard').setAttribute('display',id===3?'inline':'none')
    for(const group of arm.querySelectorAll('.regular')) group.setAttribute('display',id===3?'none':'inline')
    if(id===3) return
    digits.classList.toggle('reveal',id!==0)
    const open=[[false,false,false,false],[true,true,true,true],[true,true,false,false],[],[true,true,true,true]][id]
    const angles=[[0,0,0,0],[-5,-1,3,8],[-15,14,0,0],[],[-15,-12,12,16]][id]
    digits.innerHTML=fingers.map(([x,y,l,w],i)=>{
      const r=w/2
      return open[i]?`<g transform="translate(${x} ${y}) rotate(${angles[i]})">
       <path d="M${-r} 10 V${-l+r} a${r} ${r} 0 0 1 ${w} 0 V9"/>
       <path d="M-5 ${-l*.35}q5 2 10 0 M-4 ${-l*.65}q4 2 8 0" stroke="${edge}" stroke-width="1.35" fill="none"/>
       </g>`:`<g transform="translate(${x} ${y-8})">
       <rect x="${-r}" y="0" width="${w+1}" height="${i===3?38:44}" rx="9"/>
       <path d="M-6 17 Q0 14 6 17" stroke="${edge}" fill="none"/>
       <rect x="-6" y="${i===3?21:26}" width="12" height="12" rx="4" fill="${lit}" stroke="${edge}" stroke-width="1.1"/>
       </g>`
    }).join('')
    thumb.setAttribute('d',[
      'M41 154 Q17 138 20 113 Q21 104 31 103 L72 106 Q82 114 71 124 L49 125 Q59 134 57 145',
      'M43 158 Q31 152 22 133 L-2 94 Q-4 81 10 85 Q19 88 27 103 Q45 111 54 137',
      'M40 155 Q18 138 21 116 Q24 105 38 104 L79 106 Q86 116 75 123 L51 124 Q59 137 56 145',
      null,
      'M42 157 Q31 155 21 134 L-9 106 Q-17 92 -4 91 Q11 92 28 106 Q49 118 55 138'
    ][id])
  }
  pose(0)
  return {arm,pose}
}
const hands=sides.map(hand)
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const delay=ms=>new Promise(resolve=>setTimeout(resolve,ms))
async function show(i){
  const other=[2,4,3,0,1][i]
  for(const [n,button] of choices.entries()){
    button.disabled=true
    button.setAttribute('aria-pressed',String(i===n))
  }
  prompt.textContent='Um, dois…'
  for(const h of hands) h.pose(0)
  if(!reduced.matches) {
    const rhythm=hands.map(({arm})=>arm.animate(
      [69,45,74,45,74,42,69].map(deg=>({transform:'rotate('+deg+'deg)',easing:'ease-in-out'})),
      {duration:930}))
    await Promise.all(rhythm.map(a=>a.finished))

  } else await delay(200)
  hands.forEach((h,n)=>{
    h.pose(n?other:i)
    if(!reduced.matches) h.arm.animate([{transform:'rotate(76deg)'},{transform:'rotate(65deg)'},{transform:'rotate(69deg)'}],{duration:230})
  })
  prompt.textContent=choices[i].textContent+' × '+choices[other].textContent
  await delay(reduced.matches?0:240)
  for(const button of choices) button.disabled=false
  choices[i].focus({preventScroll:true})
}
choices.forEach((button,i)=>button.onclick=()=>show(i))
document.querySelector('#stairs').onclick=()=>document.querySelector('dialog').showModal()

