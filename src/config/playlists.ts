// PROVISÓRIO. Cole a URL oficial de cada playlist entre as aspas de url.
// Para trocar uma capa, salve a imagem em public/assets/music-room e ajuste capa.
export const playlists = {
  a: {
    titulo: 'Nas suas notas',
    descricao: 'Reuni aqui as músicas que você compartilhou nas notas do Instagram.',
    capa: 'lado-a.svg',
    url: '',
  },
  b: {
    titulo: 'Pensei em você',
    descricao: 'Escolhi essas músicas com base nas suas notas. Quem sabe você encontra uma nova favorita?',
    capa: 'lado-b.svg',
    url: '',
  },
}

export const aviso = {
  titulo: 'Ainda falta o térreo',
  texto: 'Você pode voltar a esses discos depois de chegar ao fim. Quer continuar por aqui?',
  continuar: 'Continuar a experiência',
  sair: 'Abrir o Spotify mesmo assim',
}

export type Side = keyof typeof playlists
