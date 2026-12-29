// PROPOSTA para aprovação. Altere os textos entre aspas.
// A ordem dos três itens em "cartas" é a ordem de leitura.
// Para trocar uma carta, use o nome exato do catálogo e revise o texto.
// Para mover uma carta com seu texto, mova a linha inteira. Mantenha os IDs estáveis.
// O campo "texto" de cada carta é opcional. Não repita uma carta no mesmo trio.
export const catalogo = {
  'O Louco': 0, 'O Mago': 1, 'A Sacerdotisa': 2, 'A Imperatriz': 3,
  'O Carro': 7, 'A Força': 8, 'O Eremita': 9, 'A Roda da Fortuna': 10,
  'A Justiça': 11, 'A Temperança': 14, 'A Estrela': 17, 'A Lua': 18,
  'O Sol': 19, 'O Julgamento': 20, 'O Mundo': 21,
} as const

type Carta = { nome: keyof typeof catalogo, texto?: string }
type Trio = {
  id: string
  titulo: string
  cartas: [Carta, Carta, Carta]
  leitura: string
}

export const trios = [
  {
    id: 'luz',
    titulo: 'Um desejo de aniversário',
    cartas: [
      { nome: 'A Estrela', texto: 'Um desejo que você guarda só para si.' },
      { nome: 'A Lua', texto: 'O frio na barriga de ainda não saber como.' },
      { nome: 'O Sol', texto: 'A alegria de ver uma ideia ganhar forma.' },
    ],
    leitura: 'Na hora de apagar as velas, vale pedir uma coisa que ainda parece distante. Você pode guardar o segredo e, amanhã, dar um passo pequenininho na direção dele. Que neste ano sobre motivo para comemorar até os primeiros ensaios.',
  },
  {
    id: 'estreia',
    titulo: 'A graça de ser iniciante',
    cartas: [
      { nome: 'O Louco', texto: 'A curiosidade de tentar pela primeira vez.' },
      { nome: 'O Mago', texto: 'O que você já tem à mão para começar.' },
      { nome: 'O Carro', texto: 'A escolha de uma direção só sua.' },
    ],
    leitura: 'Tomara que você descubra alguma coisa tão divertida que nem se importe de ser ruim no começo. Uma dança, uma receita, um idioma. E que alguém esteja por perto para rir com você quando a primeira tentativa virar uma ótima história.',
  },
  {
    id: 'pausa',
    titulo: 'Uma tarde só sua',
    cartas: [
      { nome: 'A Sacerdotisa', texto: 'Aquela vontade baixinha que pede atenção.' },
      { nome: 'O Eremita', texto: 'Um pouco de silêncio para escutá-la.' },
      { nome: 'A Temperança', texto: 'Um ritmo que cabe na sua vida.' },
    ],
    leitura: 'Imagine uma tarde inteira em branco na agenda. O que você faria primeiro? Talvez a resposta seja dormir mais um pouco. Que o seu novo ano tenha muitas dessas tardes e a liberdade de mudar de ideia no meio delas.',
  },
  {
    id: 'cuidado',
    titulo: 'Do seu lado',
    cartas: [
      { nome: 'A Força', texto: 'Coragem também pode ter voz mansa.' },
      { nome: 'A Justiça', texto: 'Uma medida mais justa para suas próprias escolhas.' },
      { nome: 'A Imperatriz', texto: 'O carinho que você merece receber.' },
    ],
    leitura: 'Quando um dia sair todo torto, imagine o que diria a uma amiga querida na mesma situação. Agora leia esse conselho com o seu nome no começo. Que você se trate com essa mesma delicadeza, até nos dias em que estiver com pouca paciência.',
  },
  {
    id: 'volta',
    titulo: 'Mais uma volta ao sol',
    cartas: [
      { nome: 'A Roda da Fortuna', texto: 'As surpresas que mudaram o rumo do ano.' },
      { nome: 'O Julgamento', texto: 'A chance de olhar de novo para o que passou.' },
      { nome: 'O Mundo', texto: 'Uma pausa para celebrar o caminho percorrido.' },
    ],
    leitura: 'Se o último ano virasse um álbum, qual foto abriria a primeira página? Pode ser uma cena que ninguém fotografou. Hoje é um bom dia para contar essa história de novo e deixar algumas páginas em branco para as próximas aventuras.',
  },
] as const satisfies readonly Trio[]
