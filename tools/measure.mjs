// Run after npm run build. Cold context for each viewport, no network or CPU throttling.
import { chromium } from 'playwright'
import { preview } from 'vite'
const server = await preview({preview:{host:'127.0.0.1',port:4174,strictPort:true}})
const browser = await chromium.launch(process.env.BRAVE_PATH ?
  {executablePath:process.env.BRAVE_PATH} : {channel:'chrome'})
try {
  for(const [width,height] of [[360,800],[390,844],[430,932],[1366,768],[1920,1080]]){
    const page = await browser.newPage({viewport:{width,height}, hasTouch:width<500,
      reducedMotion:process.env.BRAVE_PATH ? 'reduce' : 'no-preference'})
    await page.goto('http://127.0.0.1:4174/')
    await page.waitForLoadState('networkidle')
    const introBytes = await page.evaluate(() => performance.getEntries()
      .filter(e=>['navigation','resource'].includes(e.entryType)).reduce((n,e)=>n+e.transferSize,0))
    await page.locator('.intro button').click()
    await page.waitForSelector('[data-phase=closed]')
    await page.waitForSelector('[data-render=glb]')
    await page.waitForLoadState('networkidle')
    const initial = await page.evaluate(() => {
      const items = [...performance.getEntriesByType('navigation'), ...performance.getEntriesByType('resource')]
      const bytes = items.reduce((total,e)=>total+e.transferSize,0)
      const paints = performance.getEntriesByName('first-contentful-paint')
      return { bytes, fcp:Math.round(paints[0]?.startTime) }
    })
    await page.evaluate(()=>{
      const canvas = document.querySelector('canvas')
      const gl = canvas.getContext('webgl2')
      let frames = 0
      const draw = gl.drawElements.bind(gl)
      let drawn = false
      gl.drawElements = (...args) => { drawn=true; draw(...args) }
      const stamps = []
      const tick = now => {
        if(drawn){
          frames++
          stamps.push(now)
          drawn=false
        }
        if(document.querySelector('main').dataset.phase==='open'){
          window.giftFPS = Math.round(1000*(frames-1)/(stamps.at(-1)-stamps[0]))
        }else requestAnimationFrame(tick)
      }
      requestAnimationFrame(tick)
    })
    if(width<500) await page.locator('.hit').tap()
    else await page.locator('.action').click()
    await page.waitForSelector('[data-phase=open]')
    const videos = []
    for (const dest of ['floor4','floor3','floor2','floor1','ground']) {
      await page.evaluate(()=>{
        const v=document.querySelector('video')
        window.results=null
        document.querySelector('button.action').addEventListener('click',()=>window.requested=performance.now(),{once:true})
        v.onplaying=()=>{window.playing=performance.now()}
        v.addEventListener('ended',()=>{
          const q=v.getVideoPlaybackQuality()
          window.results={wait:Math.round(window.playing-window.requested),
            wall:Math.round(performance.now()-window.playing), frames:q.totalVideoFrames,drops:q.droppedVideoFrames}
        },true)
      })
      if(width<500) await page.locator('.action').tap()
      else await page.locator('.action').click()
      await page.waitForSelector(`[data-phase=landing][data-scene=${dest}]`, {timeout:11000})
      const result=await page.evaluate(()=>window.results)
      if (!result) throw Error('No MP4 playback for '+dest)
      videos.push({dest,...result})
    }
    const openingFPS=await page.evaluate(()=>window.giftFPS)
    console.log(JSON.stringify({width,height,introBytes,...initial,openingFPS,videos}))
    await page.close()
  }
} finally {
  await browser.close()
  await server.close()
}
