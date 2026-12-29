// Estudo em perspectiva frontal. Quadro e encosto em planos separados.
const c = document.querySelector('canvas').getContext('2d')
const rect=(x,y,w,h,r,fill)=>{
  c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=fill;c.fill()
}
function stripe(y,h,colors){
  const g=c.createLinearGradient(0,y,0,y+h)
  colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color))
  return g
}
rect(0,0,1200,900,0,stripe(0,720,['#180e0c','#a5562a','#301209']))
for(let i=0;i<12;i++){
  rect(0,i*58,1200,55,0,'#ce734121')
  for(let x=-(i%2)*100;x<1200;x+=210)rect(x,i*58,206,53,4,'#471d1966')
}
c.shadowColor='#120800ca'; c.shadowBlur=24;c.shadowOffsetY=12
rect(35,48,1130,575,10,stripe(48,575,['#e29c51','#572811','#a35e33','#512411']))
rect(50,64,1100,541,5,'#30160f')
rect(60,75,1080,518,2,stripe(75,510,['#162426','#284742','#182f32']))
c.shadowBlur=0;c.shadowOffsetY=0
let seed=170
const rnd=()=> (seed=seed*16807%2147483647)/2147483647
for(let i=0;i<44000;i++){
  rect(62+rnd()*1070,78+rnd()*510,1+rnd()*6,1+rnd()*2,0,rnd()>.5?'#f6e9c711':'#00000016')
}
function chalk(s,x,y,size,color='#e4e5d6cf'){
  c.save();c.translate(x,y);c.rotate(-.035)
  c.font='italic '+size+'px Georgia';c.fillStyle=color;c.fillText(s,0,0);c.restore()
}
chalk('E = mc²',110,193,79,'#ffdd86')
chalk('∇ · B = 0',114,310,47)
chalk('λ = h / p',123,390,50)
chalk('F = G m₁ m₂ / r²',112,515,47,'#ffdfa4')
chalk('iℏ ∂ψ/∂t = Ĥψ',685,177,53)
chalk('Δx Δp ≥ ℏ/2',734,515,54)
c.lineWidth=4;c.strokeStyle='#e4ede2a8'
for(let i=0;i<3;i++){c.beginPath();c.ellipse(563,329,157,52,i*Math.PI/3,0,7);c.stroke()}
rect(547,313,32,32,16,'#ffd782')
for(const [x,y] of [[407,329],[640,193],[640,467]])rect(x-9,y-9,18,18,9,'#ecf1d4')
c.beginPath();c.moveTo(758,335);c.lineTo(1090,335);c.moveTo(924,236);c.lineTo(924,438);c.stroke()
for(let i=0;i<2;i++){
 c.strokeStyle=i?'#e49667':'#e3d890';c.beginPath()
 for(let x=0;x<305;x++)c.lineTo(770+x,335+70*Math.sin(x/47+i*1.55))
 c.stroke()
}
rect(35,592,1130,15,3,'#db9049')
rect(800,581,70,10,3,'#fff7d1');rect(901,562,100,30,4,'#1a1812')
for(let j=0;j<3;j++){
 const x=j*400
 c.shadowBlur=15;c.shadowColor='#180b0b';c.shadowOffsetY=6
 rect(x,619,400,318,40,stripe(619,310,['#f7bd77','#a8562c','#71301b','#401815']))
 c.shadowBlur=0;c.shadowOffsetY=0
 c.strokeStyle='#ffb56788';c.lineWidth=3;c.beginPath();c.roundRect(x+12,635,376,280,33);c.stroke()
 for(let k=0;k<3;k++){
 const px=x+82+118*k
 const g=c.createRadialGradient(px,750,3,px,750,58)
 g.addColorStop(0,'#221009');g.addColorStop(1,'#59240a00')
 rect(px-58,692,116,116,0,g);rect(px-9,741,18,18,9,'#522512')
 }
}
