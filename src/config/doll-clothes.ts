type Rect = readonly [number,number,number,number]
type Panel = { hook: Rect, fit: Rect, target: Rect }
export type Garment = {
  id: string, name: string, category: 'top' | 'bottom', layer: number,
  thought: string, portrait: Panel, landscape: Panel,
  sprite?: { box: Rect, outline: string }
}

// Coordenadas em pixels dos painéis de 464×838 e 1407×838.
// Os contornos seguem a arte original de 1876×838. Pensamentos PLACEHOLDER.
const upper = [203,330,84,82] as const
const torso = [620,199,155,125] as const
const lower = [206,392,78,66] as const
const hips = [633,302,129,101] as const
export const clothes: Garment[] = [
  {
    id:'ruffles', name:'Blusa turquesa', category:'top', layer:2,
    thought:'Um babado só? Eu quis três!',
    portrait:{hook:[37,336,70,63],fit:[217,349,54,59],target:upper},
    landscape:{hook:[228,203,147,106],fit:[647,227,100,96],target:torso},
    sprite:{box:[697,203,147,106],outline:'1,32 20,11 27,7 50,0 56,6 65,11 82,12 91,8 96,1 102,1 122,7 146,31 145,36 130,55 120,55 124,70 121,74 127,94 124,97 108,102 86,105 59,105 29,100 26,97 32,76 30,72 31,58 24,58 11,49 2,38'},
  },
  {
    id:'star', name:'Camiseta amarela', category:'top', layer:2,
    thought:'A estrela da camiseta combina com a do cabelo!',
    portrait:{hook:[38,427,69,71],fit:[217,349,54,59],target:upper},
    landscape:{hook:[233,352,145,121],fit:[647,227,100,96],target:torso},
    sprite:{box:[702,352,145,121],outline:'1,36 21,13 28,9 47,2 52,2 58,8 67,12 80,12 88,8 92,2 98,2 119,8 144,33 143,39 130,54 124,58 118,57 116,73 121,112 118,115 97,119 62,120 31,117 27,114 33,77 31,60 24,62 15,57 1,41'},
  },
  {
    id:'jacket', name:'Jaqueta rosa', category:'top', layer:2,
    thought:'Essa jaqueta é a minha cara!',
    portrait:{hook:[28,513,90,99],fit:[201,338,87,87],target:[203,330,84,97]},
    landscape:{hook:[206,500,200,157],fit:[615,205,165,142],target:[620,199,155,150]},
  },
  {
    id:'lilac', name:'Saia lilás', category:'bottom', layer:1,
    thought:'Essa saia pede uma voltinha!',
    portrait:{hook:[383,338,73,58],fit:[210,400,69,44],target:lower},
    landscape:{hook:[1023,207,166,103],fit:[638,308,119,74],target:hips},
    sprite:{box:[1492,207,166,103],outline:'0,85 34,18 38,3 42,1 71,1 72,5 95,5 97,1 128,1 132,4 136,19 165,87 164,90 142,97 110,101 76,102 39,100 13,95 1,89'},
  },
  {
    id:'shorts', name:'Short azul', category:'bottom', layer:1,
    thought:'Tem bolsos! Agora só falta uma aventura.',
    portrait:{hook:[386,436,68,63],fit:[221,401,47,36],target:lower},
    landscape:{hook:[1033,359,149,110],fit:[654,309,87,61],target:hips},
    sprite:{box:[1502,359,149,110],outline:'1,95 8,53 19,20 23,5 28,2 59,1 62,8 85,8 87,2 120,4 125,6 129,22 140,57 148,95 144,99 119,105 80,109 75,107 73,96 71,106 67,109 38,106 6,99'},
  },
  {
    id:'pink', name:'Saia rosa', category:'bottom', layer:1,
    thought:'Com tantas pregas, até parada eu danço.',
    portrait:{hook:[379,536,79,70],fit:[208,400,73,49],target:lower},
    landscape:{hook:[1012,525,187,125],fit:[633,308,129,84],target:hips},
    sprite:{box:[1481,525,187,125],outline:'0,98 45,20 49,5 54,2 80,1 82,10 105,10 107,1 136,3 141,6 144,23 186,99 185,104 171,111 156,115 151,119 130,123 115,122 108,124 74,124 65,121 45,120 30,116 25,112 8,107 1,102'},
  },
]
