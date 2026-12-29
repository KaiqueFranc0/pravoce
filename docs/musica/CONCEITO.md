# Primeiro andar · Lado A, lado B

Estudo M2 para avaliação. A câmera está diante de um móvel baixo de nogueira, ligeiramente acima da vitrola. Na parede de concreto, o reflexo verde do amplificador encontra a luz âmbar de uma luminária de leitura. O foco são dois discos parcialmente fora das capas, apoiados lado a lado na frente do aparelho.

[Prévia local](http://127.0.0.1:5173/docs/musica/index.html) com npm.cmd run dev. Os textos e nomes de arquivos provisórios ficam juntos em estudo.js. A prévia não abre sites externos. O botão da escada explica a saída.

| Tela | Celular | Desktop |
| --- | --- | --- |
| Sala | [390×844](sala-390.png) | [1366×768](sala-1366.png) |
| Nas suas notas | [Lado A](lado-a-390.png) | [Lado A](lado-a-1366.png) |
| Pensei em você | [Lado B](lado-b-390.png) | [Lado B](lado-b-1366.png) |
| Aviso de saída | [Celular](aviso-390.png) | [Desktop](aviso-1366.png) |

## Composição e camadas

1. Ao fundo, janela azulada ao anoitecer, concreto e prateleira de discos sem marcas. Paleta de verde profundo (#102C25), nogueira (#73462E) e marfim (#FFF1D1).
2. No plano intermediário, caixas com trama de tecido e amplificador de alumínio escovado. Luz verde suave nos indicadores, sem simulação de reprodução.
3. Na frente, duas capas quadradas independentes. Para o estudo, um traço de tinta verde sobre papel creme no lado A e o desenho complementar em creme sobre verde no lado B. Juntas, as linhas formam uma onda contínua. As capas pessoais poderão substituir as duas ilustrações sem mudar o enquadramento.
4. Texto HTML e controles. Escada no canto superior direito, sempre disponível. Sem áudio, player ou acesso a faixas.

No celular, as capas ficam na mesma altura, próximas ao polegar. Ao selecionar uma, a capa se aproxima e a descrição aparece abaixo. No desktop, a sala se estende pelas laterais, com a vitrola à esquerda e o espaço para leitura à direita. Com movimento reduzido, a troca é direta.

## Textos provisórios

**Lado A · Nas suas notas**  
Reuni aqui as músicas que você compartilhou nas notas do Instagram.

**Lado B · Pensei em você**  
Escolhi essas músicas com base nas suas notas. Quem sabe você encontra uma nova favorita?

Cada seleção mostra uma capa, um título, a descrição e a ação “Abrir no Spotify”. Antes da saída, perguntar “Ainda falta o térreo. Você pode voltar a esses discos depois. Quer continuar por aqui?” com “Continuar a experiência” e “Abrir o Spotify mesmo assim”. Ao revisitar após o final, dispensar o aviso sobre o térreo.

Na integração, centralizar textos, caminhos das capas e links em src/config/playlists.ts. Sem URL confirmada, identificar o destino como pendente e impedir a navegação externa. Ao abrir um destino autorizado, salvar o andar e a seleção. Não incluir dados pessoais nas imagens geradas.

## Próximo aceite

Estudo aprovado e integrado ao primeiro andar. [Jornada](http://127.0.0.1:5173/) e [instruções para personalização](../STATUS.md). O aceite da Etapa 6 está pendente.
