import {
  Group, MeshStandardMaterial, DirectionalLight, HemisphereLight, Mesh, OrthographicCamera, Scene, WebGLRenderer,
  MathUtils, SRGBColorSpace, ACESFilmicToneMapping, PCFShadowMap, DataTexture, RepeatWrapping,
  LinearFilter, LinearMipmapLinearFilter,
} from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { giftDuration } from './gift-duration'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'

export async function createGift(canvas: HTMLCanvasElement, signal: AbortSignal) {
  const res = await fetch('/models/gift.glb', { signal })
  if (!res.ok) throw new Error('GLB')
  const { scene: model } = await new GLTFLoader().parseAsync(await res.arrayBuffer(), '')
  const lid = model.getObjectByName('Lid')
  const key = model.getObjectByName('Key')
  if (!lid || !key || signal.aborted) throw new Error('GLB')
  const context = canvas.getContext('webgl2', { alpha: true, antialias: true })
  if (!context) throw new Error('WebGL')
  const renderer = new WebGLRenderer({ canvas, context, alpha: true, antialias: true })
  renderer.outputColorSpace = SRGBColorSpace
  renderer.toneMapping = ACESFilmicToneMapping
  renderer.toneMappingExposure = 1
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = PCFShadowMap
  // Fine paper grain and a woven highlight on the satin. Keep maps small and local.
  function finish(satin:boolean) {
    const pixels = new Uint8Array(128*128*4)
    for (let i=0; i<pixels.length/4; i++) {
      const y = Math.floor(i/128)
      const x = i % 128
      const weave = satin ? 9*Math.sin((x+y)*Math.PI/2)+6*Math.cos(y*Math.PI/2) : 0
      const value = 245 - Math.random()*(satin ? 24 : 66) - (satin ? 10 : 0) + weave
      pixels.set([value,value,value,255], i*4)
    }
    const map = new DataTexture(pixels,128,128)
    map.wrapS = map.wrapT = RepeatWrapping
    map.generateMipmaps = true
    map.minFilter = LinearMipmapLinearFilter
    map.magFilter = LinearFilter
    map.anisotropy = Math.min(4,renderer.capabilities.getMaxAnisotropy())
    map.repeat.set(8,8)
    map.needsUpdate = true
    return map
  }
  const paper = finish(false)
  const satin = finish(true)
  model.traverse(child => {
    if (!(child instanceof Mesh)) return
    child.castShadow = child.receiveShadow = true
    const m = child.material
    if (m.name === 'Papel vinho') m.map = paper
    if (m.name === 'Cetim' && child.geometry.attributes.uv) m.map = satin
    if (m.name === 'Veludo') m.color.setHex(0x280810)
  })
  const camera = new OrthographicCamera(-2.5, 2.5, 2.5, -2.5, .1, 30)
  camera.position.set(2.3, 4.35, 8)
  camera.lookAt(0, 2, 0)
  const scene = new Scene()
  scene.add(model, new HemisphereLight(0xffecd3, 0xb4979a, 1.06))
  function light(x:number, y:number, z:number, color:number, strength:number) {
    const lamp = new DirectionalLight(color, strength)
    lamp.position.set(x, y, z)
    scene.add(lamp)
    return lamp
  }
  const sun = light(4,6,3,0xffcb91,3.25)
  sun.castShadow = true
  Object.assign(sun.shadow.camera, {left:-2.9,right:2.9,bottom:-2,top:4,far:15})
  sun.shadow.camera.updateProjectionMatrix()
  sun.shadow.mapSize.set(1024,1024)
  sun.shadow.normalBias = .011
  sun.shadow.bias = -.0003
  sun.shadow.radius = 3
  light(-3,2,3,0xc0d9ff,1.15)
  light(-2,3,-3,0xffdb99,1.7)
  light(1,2,5,0xffedd7,.54)
  let animation = 0
  const render = () => renderer.render(scene, camera)
  function resize() {
    const size = Math.min(1240, Math.round(canvas.clientWidth * devicePixelRatio))
    renderer.setSize(size, size, false)
    render()
  }
  const observer = new ResizeObserver(resize)
  observer.observe(canvas)
  signal.addEventListener('abort', () => {
    observer.disconnect()
    cancelAnimationFrame(animation)
    model.traverse(child => {
      if (child instanceof Mesh) {
        child.geometry.dispose()
        child.material.dispose()
      }
    })
    paper.dispose()
    satin.dispose()
    sun.shadow.dispose()
    renderer.dispose()
  }, { once:true })
  const tray = new Group(), mount = new Group(), hinge = new Group()
  model.add(hinge,tray)
  hinge.add(lid)
  const pad = new MeshStandardMaterial({color:0x580f24,roughness:.91})
  const trim = new MeshStandardMaterial({color:0xe4a453,metalness:.6,roughness:.32})
  function part(w:number,h:number,d:number,x:number,y:number,z:number,metal=false){
    const mesh=new Mesh(new RoundedBoxGeometry(w,h,d,3,Math.min(.045,d/2)),metal?trim:pad)
    mesh.position.set(x,y,z)
    mesh.castShadow=mesh.receiveShadow=true
    mount.add(mesh)
  }
  part(1.72,1.72,.08,0,0,-.04)
  for(const sign of [-1,1]){
    part(1.55,.013,.009,0,sign*.77,.002,true)
    part(.013,1.55,.009,sign*.77,0,.002,true)
  }
  mount.add(key)
  key.position.set(0,0,.082)
  key.rotation.set(0,0,-.28)
  for(const y of [-.21,.63]){
    const loop=new Group()
    mount.add(loop)
    loop.rotation.z=-.28
    const strap=new Mesh(new RoundedBoxGeometry(.24,.065,.155,3,.028),trim)
    strap.position.set(0,y,.052)
    strap.castShadow=true
    loop.add(strap)
  }
  // Lower the velvet lining to clear the folded tray.
  const lining = model.getObjectByName('Cube001')
  if (lining) lining.position.y = .99
  hinge.position.set(-1.04,1.42,0)
  lid.position.set(1.04,0,0)
  tray.position.set(0,1.18,.86)
  tray.add(mount)
  mount.position.y=.86
  const pose=(t:number)=>{
    const swing=MathUtils.smootherstep(t,.025,.64)
    const settle=Math.sin(Math.PI*MathUtils.smoothstep(t,.51,.73))
    const reframe=MathUtils.smootherstep(t,.12,.54)
    model.position.x=.37*reframe
    model.scale.setScalar(1-.09*reframe)
    hinge.rotation.z=1.66*swing+.041*settle
    tray.rotation.x=-Math.PI/2+1.31*MathUtils.smootherstep(t,.38,.98)
    tray.position.y=1.18+.31*MathUtils.smoothstep(t,.31,.58)
    render()
  }
  resize()
  return (phase: 'closed' | 'opening' | 'open') => {
    cancelAnimationFrame(animation)
    if (phase !== 'opening') return pose(phase === 'open' ? 1 : 0)
    const start = performance.now()
    let lastFrame = -1
    function tick(now:number) {
      const t = MathUtils.clamp((now-start)/giftDuration, 0, 1)
      // Avoid redundant draws on high refresh displays without slowing the sequence.
      const frame = Math.floor(t * giftDuration * .06)
      if (frame !== lastFrame) pose(t)
      lastFrame = frame
      if (t < 1) animation = requestAnimationFrame(tick)
    }
    animation = requestAnimationFrame(tick)
  }
}
