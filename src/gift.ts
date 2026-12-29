import {
  DirectionalLight, HemisphereLight, Mesh, OrthographicCamera, Scene, WebGLRenderer,
  MathUtils, SRGBColorSpace, ACESFilmicToneMapping, PCFShadowMap, DataTexture, RepeatWrapping,
  LinearFilter, LinearMipmapLinearFilter,
} from 'three'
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
  const pose = (t:number) => {
    const lift = MathUtils.smoothstep(t, .08, .45)
    const drift = MathUtils.smoothstep(t, .31, .76)
    const rise = MathUtils.smoothstep(t, .39, .89)
    lid.position.set(-1.24*drift, 1.42 + 1.38*lift - 1.1*drift, -1.55*drift)
    lid.rotation.set(-.74*drift, -.25*drift, .37*lift)
    lid.scale.setScalar(1 - MathUtils.smoothstep(t,.49,.76))
    lid.visible = t < .76
    key.visible = t > .33
    key.position.y = .61 + 1.95*rise + .105*Math.sin(Math.PI*MathUtils.smoothstep(t,.75,1))
    key.rotation.set(0, (1-rise)*2.8, -.42*rise)
    render()
  }
  resize()
  return (phase: 'closed' | 'opening' | 'open') => {
    cancelAnimationFrame(animation)
    if (phase !== 'opening') return pose(phase === 'open' ? 1 : 0)
    const start = performance.now()
    let lastFrame = -1
    function tick(now:number) {
      const t = MathUtils.clamp((now-start)/1750, 0, 1)
      // Avoid redundant draws on high refresh displays without slowing the sequence.
      const frame = Math.floor(t * 105)
      if (frame !== lastFrame) pose(t)
      lastFrame = frame
      if (t < 1) animation = requestAnimationFrame(tick)
    }
    animation = requestAnimationFrame(tick)
  }
}
