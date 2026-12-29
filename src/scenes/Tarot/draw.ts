import { trios } from '../../config/tarot-trios'

export const tarotKey = 'paraela:tarot:v1'
export type Trio = typeof trios[number]
type Draw = {version:1, history:string[], id:string, picks:number[], complete:boolean}

export function reserve(history:string[] = []):Draw {
  const used = history.length % trios.length
  const skip = history.slice(-(used || 1))
  const pool = trios.filter(t => !skip.includes(t.id))
  const id = pool[Math.floor(Math.random()*pool.length)].id
  return {version:1,history,id,picks:[],complete:false}
}

export function restoreDraw():Draw {
  try {
    const d = JSON.parse(localStorage.getItem(tarotKey) ?? 'null') as Draw
    const known = (id:string) => trios.some(t => t.id === id)
    if(d?.version===1 && known(d.id) && Array.isArray(d.history) && d.history.every(known)
      && Array.isArray(d.picks) && d.picks.length<=3 && new Set(d.picks).size===d.picks.length
      && d.picks.every(n=>Number.isInteger(n)&&n>=0&&n<7)
      && typeof d.complete==='boolean' && (!d.complete || (d.picks.length===3 && d.history.at(-1)===d.id))) {
      const past = d.complete ? d.history.slice(0,-1) : d.history
      const used = past.length % trios.length
      if(!used || !past.slice(-used).includes(d.id)) return d
    }
  } catch { /* Storage may be unavailable. */ }
  return reserve()
}

export function saveDraw(draw:Draw) {
  try { localStorage.setItem(tarotKey, JSON.stringify(draw)) }
  catch { /* Keep playing in memory. */ }
}

export function finish(draw:Draw) {
  if(draw.complete || draw.picks.length!==3) return
  draw.history.push(draw.id)
  draw.complete = true
  saveDraw(draw)
}
