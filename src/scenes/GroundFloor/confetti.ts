const colors=['#bc253c','#f2be5c','#ffe3ac','#fff6da','#831832']
type Context = CanvasRenderingContext2D
const tau=Math.PI*2
function star(c:Context,r:number,n:number){
  c.beginPath()
  for(let i=0;i<n*2;i++){
    const a=i*Math.PI/n, size=i%2 ? r*.32 : r
    c.lineTo(Math.cos(a)*size,Math.sin(a)*size)
  }
  c.closePath()
}
function balloon(c:Context,x:number,y:number,r:number,color:string,t:number){
  c.save()
  c.translate(x,y)
  c.rotate(.13*Math.sin(t*2+x*.007))
  c.beginPath()
  c.moveTo(0,r)
  c.bezierCurveTo(Math.sin(t*4)*r*.6,r*1.8,-r*.54,r*2.5,Math.sin(t*2)*r*.45,r*3.7)
  c.strokeStyle='#ffe9bccc';c.lineWidth=Math.max(.9,r*.019);c.stroke()
  c.scale(r,r)
  c.fillStyle=color
  c.beginPath();c.moveTo(0,1);c.lineTo(-.08,1.23);c.lineTo(.09,1.21);c.fill()

  c.beginPath();c.moveTo(0,1.13)
  c.bezierCurveTo(-.46,1.1,-1.04,.35,-1.0,-.33)
  c.bezierCurveTo(-.94,-1.59,.96,-1.59,1,-.33)
  c.bezierCurveTo(1.04,.35,.46,1.1,0,1.13)
  c.fill()
  const g=c.createRadialGradient(-.36,-.58,.02,0,-.13,1.27)
  for(const [stop,shade] of [[0,'#ffffff80'],[.33,'#ffffff18'],[.59,'#00000008'],[.82,'#37000e60'],[.95,'#fff6ce58'],[1,'#fff5e658']] as const)g.addColorStop(stop,shade)
  c.fillStyle=g;c.fill()
  c.strokeStyle='#ffffff55';c.lineWidth=.012;c.stroke()
  c.fillStyle='#ffffffa6'
  c.beginPath();c.ellipse(-.54,-.63,.09,.255,.75,0,tau);c.fill()
  c.fillStyle='#fff9'
  c.beginPath();c.ellipse(-.73,-.31,.038,.071,.4,0,tau);c.fill()
  c.restore()
}
function makeParty(canvas:HTMLCanvasElement){
  const width=innerWidth,height=innerHeight, mobile=width<height, ratio=Math.min(devicePixelRatio,2)
  canvas.width=width*ratio;canvas.height=height*ratio
  const c=canvas.getContext('2d')
  if(!c)return ()=>{}
  c.scale(ratio,ratio)
  const modest=navigator.hardwareConcurrency<=4
  const u=Math.min(height,width*1.28)
  let seed=65*231
  const rand=()=> (seed=seed*16807%2147483647)/2147483647
  const pieces=Array.from({length:modest?108:mobile?188:368},(_,i)=>({
    s:i%2?1:-1, delay:rand()*.54+(i%5===0?.74:0),
    speed:1.06+rand()*.94, x:rand(), y:rand(), width:(.005+rand()*.012)*u,
    color:colors[i%colors.length], spin:rand()*tau, curl:rand()*12, i
  }))
  return (t:number)=>{
    c.clearRect(0,0,width,height)
    if(t<0)return
    for(let j=0;j<8;j++){
      const dir=j%2?1:-1
      const k=t-[0,.13,.46,.69,1.11,1.25,2,2.09][j]
      const r=u*(mobile?.082:.094)*[1,.84,.7,1.18,.91,.67,1.07,.92][j]
      const y=height+r*1.4-k*height*[.64,.48,.38,.41,.27,.32,.43,.4][j]
      const inset=mobile ? .05+.19*Math.pow(Math.abs(y/height-.49)*2,2) : [.115,.165,.205,.05,.08,.219,.18,.112][j]
      const x=(dir===1?width:0)-dir*(width*inset+Math.sin(k*1.95+j*3.6)*r*.34)
      if(y<height+r*1.5 && y>-4*r)balloon(c,x,y,r,colors[[0,1,2,0,1,3,4,1][j]],k+j)
    }
    for(const p of pieces){
      const a=t-p.delay
      if(a<0)continue
      const edge=p.s>0?0:width
      const y=height*(.97-p.speed*(1-Math.exp(-a*1.82))+.34*a*a)
      let x=edge+p.s*(width*(.025+p.x*.51)*(1-Math.exp(-a*1.23)))
      x+=Math.sin(a*4+p.spin)*u*.022*a
      if(y>height+60 || y< -60)continue
      const angle=a*(4+p.curl)+p.spin
      c.save();c.translate(x,y);c.rotate(angle*.53)
      c.globalAlpha=Math.min(1,a*8,Math.max(0,5.8-t))
      c.scale(.15+.85*Math.abs(Math.cos(angle)),1)
      const r=p.width
      c.fillStyle=p.color
      if(p.i%8===0){
        c.beginPath()
        for(let n=0;n<22;n++)c.lineTo(Math.sin(n*.64+angle)*r*.52,n*r*.27)
        c.strokeStyle=p.color;c.lineWidth=r*.28;c.stroke()
      }else if(p.i%11===0){star(c,r,5);c.fill()}
      else{
        c.fillRect(-r*.34,-r*.85,r*.68,r*1.7)
        c.fillStyle='rgba(255,255,255,'+Math.pow(Math.max(0,Math.sin(angle)),7)*.75+')'
        c.fillRect(-r*.34,-r*.85,r*.68,r*1.7)
      }
      c.restore()
    }
  }
}

export function celebrate(canvas:HTMLCanvasElement,motion:boolean){
  let draw=makeParty(canvas)
  let frame=0,elapsed=motion?0:1.37
  let previous=performance.now()
  function tick(now:number){
    elapsed+=Math.max(0,Math.min(.065,(now-previous)/1000))
    previous=now
    draw(elapsed)
    if(elapsed<7)frame=requestAnimationFrame(tick)
    else stop()
  }
  function resize(){
    draw=makeParty(canvas)
    draw(elapsed)
  }
  function stop(){
    window.removeEventListener('resize',resize)
    cancelAnimationFrame(frame)
    canvas.width=canvas.height=0
  }
  window.addEventListener('resize',resize)
  if(motion)frame=requestAnimationFrame(tick)
  else draw(elapsed)
  return stop
}
