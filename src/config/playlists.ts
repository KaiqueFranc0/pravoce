// Para trocar uma capa, salve a imagem em public/assets/music-room e ajuste capa.
export const playlists = {
  a: {
    titulo: 'Suas notas',
    descricao: 'Uma playlist com as músicas que você postou nas notas desde que comecei a te seguir.',
    capa: 'suas-notas.jpeg',
    url: 'https://open.spotify.com/playlist/4xrkSqTQZAygbBcrYdLt5R',
  },
  b: {
    titulo: 'Talvez agrade',
    descricao: 'Com base na performance que você mostrou ao mundo, montei uma playlist que talvez te agrade.',
    capa: 'talvez-agrade.jpeg',
    url: 'https://open.spotify.com/playlist/3pPbIksuFk4AI9PYA7at1Y',
  },
}

export const musicHintKey = 'paraela:music:escolheu'

export const aviso = {
  texto: 'Para não quebrar o momento, recomendo abrir a playlist no Spotify depois. Ainda falta o térreo!',
  revisita: 'Você pode voltar à sala musical quando quiser.',
  continuar: 'Continuar por aqui',
  sair: 'Abrir no Spotify',
  pendente: 'O link desta playlist ainda não foi configurado.',
}

export type Side = keyof typeof playlists
