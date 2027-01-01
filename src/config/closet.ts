export const categories = ['Blusa','Parte de baixo','Acessório']
export const pieces = [
  ['Regata floral','Camiseta de estrela','Blusa lilás'],
  ['Saia jeans','Saia rosa','Saia de babados'],
  ['Estrela no cabelo','Óculos rosa'],
]

export const firstOutfitQuote = ['Gostava mais','das roupas','que voce','fazia']

// Pares por saia (jeans, rosa, babados). Em cada par, estrela e depois óculos.
// At? cinco linhas por fala. Uma lista vazia oculta o bal?o.
export const quotes = [
  // Regata floral
  ['Pronta pro','europub!'],
  ['Para ver','os anjinhos','no ponto','de onibus'],
  ['Sera que eu','troco a bota?'],
  ['Troquei a bota','pq tudo rosa?','Barbie'],
  ['Deixar um sem', 'fala pela', 'resenha'],
  ['Que babado!','Me conta','a fofoca'],
  // Camiseta de estrela
  ['Repita comigo','sou viciada','em estrela'],
  ['Azul menino','rosa menina','sou bi!'],
  ['Jesus!','que roupa','feia mds'],
  ['Com o oculos','ornou mais'],
  ['Bem meiguinha,','pra ver Duna'],
  ['Pra sair','de duna e ir','no inferninho'],
  // Blusa lil?s
  ['Look para','nao fazer','nada no IF'],
  ['Nesse sol','da porra','so com oculos','mesmo'],
  ['Vou usar esse','na formatura!'],
  ['Vou usar esse','na festa da','formatura!'],
  ['Babado, flor','e estrela. Pq','sou bem','patyzinha'],
  ['This is some','gangsta shit!'],
]

export function lineY(count:number,index:number){
  if(count===5)return 129+index*16
  return 161+(index-(count-1)/2)*(count===4?16:18)
}

export function lookNumber([top,skirt,accessory]:number[]){
  return top*6+skirt*2+accessory+1
}
