export function celebrate(particles:HTMLElement,motion:boolean){
  const colors=['#ffbb3c','#ff684f','#58cbab','#ffdf9b','#ac94ff']
  const count=motion?(innerWidth<600 || navigator.hardwareConcurrency<=4?48:86):14
  for(let i=0;i<count;i++){
    const piece=document.createElement('i')
    const left=i%2===0
    const edge=left?'left':'right'
    piece.style.cssText=edge+':'+Math.random()*4+'vw;top:'+Math.random()*95+'%;width:7px;height:13px;background:'+colors[i%5]
    particles.append(piece)
    if(!motion)continue
    piece.style.top='76%'
    const dx=(left?1:-1)*(3+Math.random()*21)
    const height=37+Math.random()*43
    const frames=Array.from({length:31},(_,j)=>{
      const t=j/30
      return {transform:`translate(${dx*t}vw,${(4*height*t*(t-1)+30*t*t)}vh) rotate(${t*(360+i*15)}deg) rotateY(${t*850}deg)`,opacity:Math.min(1,5*(1-t))}
    })
    piece.animate(frames,{duration:1750+Math.random()*900,delay:Math.random()*330,fill:'both'}).onfinish=()=>piece.remove()
  }
}
