import { loadScore, scoreKey, type Score } from './game'

export type Series = {
  phase: 'intro' | 'match' | 'result' | 'free'
  score: Score
  wins: number
  losses: number
}

export const initial: Series = {
  phase: 'intro', score: {win:0, loss:0, draw:0}, wins:0, losses:0,
}

export function advance(state: Series, outcome: keyof Score): Series {
  const { phase, score } = state
  if (phase !== 'free' && phase !== 'match') return state
  const next = {...state, score:{...score, [outcome]:score[outcome]+1}}
  if (phase === 'match') {
    if (outcome === 'win') next.wins++
    if (outcome === 'loss') next.losses++
    if (next.wins === 2 || next.losses === 2) next.phase = 'result'
  }
  return next
}

export function loadSeries(): Series {
  const score = loadScore()
  try {
    const {phase,wins,losses} = JSON.parse(localStorage.getItem(scoreKey) ?? '{}').md3
    const valid = [wins,losses].every(n=>Number.isInteger(n) && n>=0 && n<=2)
    const finished = (wins===2)!==(losses===2)
    if(valid && wins<=score.win && losses<=score.loss &&
      ((phase==='match' && wins<2 && losses<2) || (finished && (phase==='result'||phase==='free'))))
      return {score,phase,wins,losses}
  } catch { /* Older saves contain only the overall score. */ }
  return {...initial,score}
}

export function storeSeries({score,...md3}:Series){
  try { localStorage.setItem(scoreKey,JSON.stringify({...score,md3})) }
  catch { /* Preserve progress in React when storage is blocked. */ }
}
