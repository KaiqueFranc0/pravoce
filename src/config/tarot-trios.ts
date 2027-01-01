// A ordem das cartas vai da esquerda para a direita. Mantenha os IDs estáveis.
export const catalogo = {
  'O Louco': 0, 'O Mago': 1, 'A Sacerdotisa': 2, 'A Imperatriz': 3,
  'O Carro': 7, 'A Força': 8, 'O Eremita': 9, 'A Roda da Fortuna': 10,
  'A Justiça': 11, 'A Temperança': 14, 'A Estrela': 17, 'A Lua': 18,
  'O Sol': 19, 'O Julgamento': 20, 'O Mundo': 21,
} as const

type Carta = { nome: keyof typeof catalogo }
type Trio = {
  id: string
  titulo: string
  cartas: [Carta, Carta, Carta]
  leitura: string
  memoria: string
}

export const trios = [
  {
    id: 'protagonista',
    titulo: 'A construção da protagonista',
    cartas: [{ nome: 'O Louco' }, { nome: 'O Julgamento' }, { nome: 'A Força' }],
    leitura: 'É necessário olhar para as vergonhas do passado com carinho.',
    memoria: 'Enfiar a cara no poste depois de misturar whisky com cerveja pode fazer parte da construção da protagonista.',
  },
  {
    id: 'jardim',
    titulo: 'O jardim da sua adolescente',
    cartas: [{ nome: 'A Imperatriz' }, { nome: 'A Estrela' }, { nome: 'O Sol' }],
    leitura: 'A conexão com a natureza pode ser o caminho para encontrar paz.',
    memoria: 'Deixar a mão correr pelos arbustos do restaurante Panela de Ferro, além de fofo, pode trazer conforto para sua adolescente interior.',
  },
  {
    id: 'descanso',
    titulo: 'O trabalho pode esperar',
    cartas: [{ nome: 'O Carro' }, { nome: 'A Justiça' }, { nome: 'A Temperança' }],
    leitura: 'Não permita que trabalhos inacabados tomem seu tempo de descanso.',
    memoria: 'Atender às altas expectativas que foram impostas sobre você é satisfatório, mas não deixe que isso se torne um burnout.',
  },
  {
    id: 'misticismo',
    titulo: 'Pelos seus olhos',
    cartas: [{ nome: 'A Sacerdotisa' }, { nome: 'O Mago' }, { nome: 'A Roda da Fortuna' }],
    leitura: 'Enxergar o mundo pelas lentes do realismo místico é sua forma de alcançar aquilo que para os outros é irreal.',
    memoria: 'Até o mais cético dos homens acreditou em uma virada da esquerda quando viu um pouquinho do mundo pelos seus olhos.',
  },
  {
    id: 'contradicoes',
    titulo: 'O charme da contradição',
    cartas: [{ nome: 'O Eremita' }, { nome: 'A Lua' }, { nome: 'O Mundo' }],
    leitura: 'Suas contradições são o que tornam sua personalidade única.',
    memoria: 'A capacidade de transitar entre reflexões existenciais profundas e julgamentos sobre quem ouve Justin Bieber é parte do seu charme.',
  },
] as const satisfies readonly Trio[]
