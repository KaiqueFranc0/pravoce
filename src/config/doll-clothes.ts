// Posições na prancha aprovada de 1921 × 819. Pensamentos provisórios.
export type Rect = readonly [number,number,number,number]
export type Garment = {
  id:string, name:string, category:'top'|'bottom', layer:number, thought:string,
  src:Rect, small:Rect, fit:Rect, path:string, i:number
}

export const targets:Record<Garment['category'],Rect> = {
  top:[1078,318,169,134], bottom:[1078,378,169,143]
}

export const clothes:Garment[] = [
  {
    i:0, id:'ruffles', name:'Blusa turquesa', category:'top', layer:2,
    thought:'Um babado só? Eu quis três!',
    src:[788,223,149,85], small:[62,325,74,51], fit:[1112,360,101,73],
    path:'M1 38 Q15 8 39 4 L55 1 C60 29 99 29 104 1 Q135 6 148 38 Q144 49 128 57 L119 53 L124 76 Q116 84 77 83 Q35 86 28 78 L34 53 L28 57 Q8 51 1 38Z',
  },
  {
    i:1, id:'star', name:'Camiseta amarela', category:'top', layer:2,
    thought:'Hoje eu vou de estrela!',
    src:[790,339,145,86], small:[60,401,76,54], fit:[1115,359,96,69],
    path:'M1 36 L26 11 Q34 4 55 1 Q70 27 93 1 Q116 3 127 16 L144 34 Q136 51 122 57 L117 52 L121 79 C119 86 29 86 25 80 L29 52 L23 58 Q9 53 1 36Z',
  },
  {
    i:2, id:'jacket', name:'Jaqueta rosa', category:'top', layer:2,
    thought:'Essa jaqueta é a minha cara!',
    src:[774,444,170,97], small:[51,479,94,62], fit:[1095,356,134,80],
    path:'M1 86 Q9 44 30 21 L42 14 Q57 1 70 1 L70 15 L88 46 L102 16 L101 1 Q115 2 128 14 L139 19 Q154 31 169 79 L155 92 L140 92 L136 85 L136 91 Q112 97 90 94 L86 79 L82 95 L36 92 L34 83 L29 96 Q9 97 1 86Z',
  },
  {
    i:3, id:'lilac', name:'Saia lilás', category:'bottom', layer:1,
    thought:'Essa saia pede uma voltinha!',
    src:[1394,232,159,88], small:[297,327,78,54], fit:[1104,418,119,65],
    path:'M1 70 L28 20 L34 2 Q78 8 123 1 L130 18 L158 69 Q113 102 1 74Z',
  },
  {
    i:4, id:'shorts', name:'Short azul', category:'bottom', layer:1,
    thought:'Tem bolsos! Agora só falta uma aventura.',
    src:[1404,355,146,78], small:[302,408,72,50], fit:[1121,418,85,47],
    path:'M1 65 L20 3 Q70 8 123 2 L145 64 Q140 74 75 76 L71 60 L67 76 Q26 76 1 65Z',
  },
  {
    i:5, id:'pink', name:'Saia rosa', category:'bottom', layer:1,
    thought:'Com tantas pregas, até parada eu danço.',
    src:[1398,458,160,94], small:[296,486,85,55], fit:[1105,418,117,65],
    path:'M1 69 L32 17 L37 2 Q81 8 122 2 L126 17 L159 73 Q85 109 1 73Z',
  },
]
