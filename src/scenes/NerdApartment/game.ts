export const gestures = ['Pedra','Papel','Tesoura','Lagarto','Spock'] as const
export type Gesture = typeof gestures[number]
export type Score = { win:number, draw:number, loss:number }
export const scoreKey = 'paraela:placar:v1'

const beats: Record<Gesture,Partial<Record<Gesture,string>>> = {
  Pedra: {Tesoura:'Pedra quebra Tesoura.',Lagarto:'Pedra esmaga Lagarto.'},
  Papel: {Pedra:'Papel cobre Pedra.',Spock:'Papel refuta Spock.'},
  Tesoura: {Papel:'Tesoura corta Papel.',Lagarto:'Tesoura decapita Lagarto.'},
  Lagarto: {Papel:'Lagarto come Papel.',Spock:'Lagarto envenena Spock.'},
  Spock: {Tesoura:'Spock quebra Tesoura.',Pedra:'Spock vaporiza Pedra.'},
}

export function resolveRound(player:Gesture, rival:Gesture) {
  if (player===rival) return {outcome:'draw',rule:'Os dois escolheram '+player+'.'} as const
  const win = beats[player][rival]
  return win ? {outcome:'win',rule:win} as const
    : {outcome:'loss',rule:beats[rival][player]!} as const
}

export function drawGesture(random = Math.random) {
  return gestures[Math.floor(random()*gestures.length)]
}

export function loadScore():Score {
  try {
    const data = JSON.parse(localStorage.getItem(scoreKey) ?? 'null')
    if (data && [data.win,data.draw,data.loss].every(n=>Number.isSafeInteger(n) && n>=0))
      return {win:data.win,draw:data.draw,loss:data.loss}
  } catch { /* O placar em memória funciona com armazenamento bloqueado. */ }
  return {win:0,draw:0,loss:0}
}

export function record(score:Score, outcome:keyof Score):Score {
  const next = {...score,[outcome]:score[outcome]+1}
  try { localStorage.setItem(scoreKey,JSON.stringify(next)) } catch { /* Apenas memória. */ }
  return next
}
