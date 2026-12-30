import { execFileSync } from 'node:child_process'
import { mkdirSync, statSync, existsSync } from 'node:fs'

const run = (...args) => execFileSync('.local/ffmpeg-9.1-essentials_build/bin/ffmpeg.exe',
  ['-loglevel','error','-y',...args], {windowsHide:true})
const floors = ['4','3','2','1','T']
for (const id of floors.filter(id=>!process.argv[2] || process.argv[2]===id)) {
  const dir = id==='4' ? 'public/transitions' : 'public/transitions/floors/'+id
  mkdirSync(dir,{recursive:true})
  const prefix = '.local/door-film/'+(id==='4' ? '' : id+'/')+'shot'
  for (let n=1; n<=150; n++) {
    if (!existsSync(prefix+String(n).padStart(4,'0')+'.jpg')) throw Error('Missing frame '+n+' for '+id)
  }
  for (const [variant, crop, fallback] of [
    ['portrait','crop=540:1152','crop=540:1152,scale=432:922'],
    ['wide','crop=1536:864:0:218,scale=1280:720','crop=1536:864:0:218,scale=832:468']
  ]) {
    const base = dir+'/'+variant
    const frames = prefix+'%04d.jpg'
    for(let crf=22;crf<=23;crf++){
      run('-framerate','30','-i',frames,'-frames:v','150','-vf',crop,'-an','-pix_fmt','yuv420p',
        '-c:v','libx264','-preset','slow','-crf',String(crf),'-movflags','+faststart',base+'.mp4')
      if(statSync(base+'.mp4').size<=2000000) break
    }
    run('-framerate','30','-i',frames,'-frames:v','120','-vf',fallback+',fps=24','-c:v','libwebp_anim',
      '-loop','1','-quality','65','-compression_level','3',base+'-motion.webp')
    for (const [n,tag] of [['0001','start'],['0022','steps'],['0150','end']]) {
      run('-i',prefix+n+'.jpg','-vf',crop,'-quality','87',base+'-'+tag+'.webp')
    }
  }
}
