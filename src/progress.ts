export const storageKey = 'paraela:review2'
export const routes = [
  { from:'rooftop', to:'floor4', name:'4º andar', folder:'' },
  { from:'floor4', to:'floor3', name:'3º andar', folder:'floors/3/' },
  { from:'floor3', to:'floor2', name:'2º andar', folder:'floors/2/' },
  { from:'floor2', to:'floor1', name:'1º andar', folder:'floors/1/' },
  { from:'floor1', to:'ground', name:'térreo', folder:'floors/T/' },
] as const
export type Phase = 'intro' | 'closed' | 'opening' | 'open' | 'waiting' | 'descending' | 'animated' | 'still' | 'landing'
export type Journey = {
  phase:Phase, level:number, playlist?:'a'|'b',
  completed?:boolean, panel?:boolean, letter?:'opening'|'reading'|'read'
}
export const initial: Journey = {phase:'intro', level:0}

export function advance(current: Journey, phase: Phase): Journey {
  if (phase === 'intro') return initial
  if (phase === 'landing') return {phase, level:Math.min(routes.length,current.level+1),
    ...(current.completed ? {completed:true} : {})}
  return {...current,phase,panel:false}
}

export function restore(): Journey {
  try {
    const data = JSON.parse(localStorage.getItem(storageKey) ?? 'null')
    if (data?.version !== 2) return initial
    const level = ['rooftop', ...routes.map(r => r.to)].indexOf(data.scene)
    if (level < 0) return initial
    if (data.giftOpen !== true) return level === 0 ? {phase:'closed',level} : initial
    const extra:Partial<Journey> = data.completed===true ? {completed:true} : {}
    if (routes[level] && data.transition?.from === data.scene && data.transition?.to === routes[level].to)
      return {phase:'landing',level:level+1,...extra}
    if(extra.completed && data.panel===true) extra.panel=true
    if(data.scene==='ground'){
      if(extra.completed && data.letter==='read') extra.letter='read'
      if(!extra.completed && (data.letter==='opening'||data.letter==='reading')) extra.letter=data.letter
    }
    if (data.scene==='floor1' && (data.playlist==='a' || data.playlist==='b'))
      return {phase:'landing',level,playlist:data.playlist,...extra}
    return {phase:level ? 'landing' : 'open',level,...extra}
  } catch { return initial }
}

export function save({phase,level,playlist,completed,panel,letter}:Journey) {
  try {
    if (phase === 'intro') return localStorage.removeItem(storageKey)
    const route = routes[level]
    const inTransit = ['descending','animated','still'].includes(phase)
    localStorage.setItem(storageKey, JSON.stringify({
      version:2, scene:level === 0 ? 'rooftop' : routes[level-1].to,
      giftOpen: phase !== 'closed',
      completed, panel, letter,
      playlist: route?.from==='floor1' && !inTransit ? playlist : undefined,
      transition: inTransit && route ? {from:route.from,to:route.to} : null,
    }))
  } catch { /* Keep the in-memory journey usable in private browsing. */ }
}
