# Revisão integrada da escada, casinha e Sala A4

A versão em uso está em src/main.tsx. Para testar, use npm run dev e abra a raiz do site. A pedido do responsável, foram retirados os estudos descartados, as prévias isoladas desses andares e os arquivos de execução substituídos. As menções anteriores a esses arquivos são registros históricos. A arte de origem do closet e as capturas de aceite foram preservadas.

A Sala A4 usa a última versão 2D. O teste de movimento reduzido em tests/md3.spec.ts agora abre o 3º andar na aplicação principal. [Rodada no celular](apartamento/md3/integrado-rodada-390.png) · [Resultado no desktop](apartamento/md3/integrado-resultado-1366.png)

# 4º andar · casinha integrada em 29/12/2026

O responsável aprovou a revisão das mangas, da jaqueta e do letreiro e autorizou a integração à [jornada local](http://127.0.0.1:5173/). A arte de 325.884 bytes é pré-carregada na descida do terraço. Seis peças e nove combinações com os encaixes aprovados em src/config/doll-clothes.ts e src/scenes/Dollhouse. Descer leva ao apartamento. Escape permite retomar imediatamente a seleção pelo teclado. As roupas voltam aos ganchos ao revisitar.

[Celular](closet/revisao/casa-390-inicio.jpg) · [Celular com jaqueta](closet/revisao/casa-390-look.jpg) · [Desktop](closet/revisao/casa-1366-inicio.jpg) · [Desktop com jaqueta](closet/revisao/casa-1366-look.jpg).

Passaram npm.cmd run typecheck, lint, test (50), build e npm.cmd run test:e2e -- tests/closet.spec.ts tests/journey.spec.ts --workers=4 (26 no Chrome e WebKit). Conferidos no Brave com o build local os dois enquadramentos, a troca de roupa e a saída para o apartamento. O Vite mantém o aviso sobre o tamanho do módulo 3D do presente. Sem celular físico ou publicação. Aguardando aceite da integração e referências do próximo ambiente.

# 4º andar · teste da casinha lilás com a Polly

## Revisão do encaixe e letreiro · 29/12/2026

Na prévia da casinha, mangas articuladas em duas camadas SVG acompanham os braços até as barras e os punhos. A instrução e os pensamentos usam o mesmo letreiro com texto dimensionado por linha. Três combinações no celular e jaqueta no desktop. Passaram typecheck, lint, build, 50 testes unitários e os 10 casos de npm.cmd run test:e2e -- tests/boutique.spec.ts --grep Casinha. Aguardando aprovação visual. Sem integração no site principal.

29/12/2026 · A pedido do responsável, a prévia interativa usa a Polly do estudo C com roupa branca e desfoque leve no quarto. A casinha, a mesa e os controles ficam em foco. Sem novos créditos. Início · Toque simulado · Desktop.

A prévia compartilha comandos com D2 em provador.js e usa encaixes próprios em casinha.js. Descer demonstra o clipe até o terceiro andar e permite voltar. Mantido o site principal. Aguardar aceite antes de integrar.

Passaram typecheck, lint, build, 50 testes unitários e 20 testes das duas prévias no Chrome e WebKit com npm.cmd run test:e2e -- tests/boutique.spec.ts. Toque, rotação, limpeza e início do vídeo conferidos no Chrome por emulação. Sem aparelho físico.

# 4º andar · teste interativo da Polly 3D

29/12/2026 · Casinha C com fundo desfocado e boneca original · PNG 1920x819, 1983623 bytes. Uma geração autorizada com ImageGen a partir de C-Polly.png. Estudo estático para aprovação, sem alteração da prévia D2.

29/12/2026 · [Casinha C com Polly 3D e roupa branca](closet/revisao/C-Polly.png) · PNG 1921x819, 2043390 bytes. Uma geração autorizada com ImageGen a partir de C e D2. Estudo estático para aprovação, sem alteração da prévia D2.

29/12/2026 · D2 escolhida para teste local. Celular e desktop. O estudo em docs/closet/revisao usa o PNG aprovado, recortes SVG em tempo de execução e seis peças com regiões de encaixe. A roupa superior fica acima da inferior. Arrastar, devolver por toque, trocar, limpar e vestir pelo teclado disponíveis. Descer demonstra o vídeo para o 3º andar em diálogo. A versão principal continua intacta.

Passaram typecheck, lint, build, 50 testes unitários e 10 casos de npm.cmd run test:e2e -- tests/boutique.spec.ts no Chrome e WebKit em cinco tamanhos. Toque simulado no Chrome com rotação e limpeza. Sem celular físico. A arte é plana com aparência 3D. Conferir especialmente mangas e cintura antes de aprovar a integração. Sem novas gerações.

# 4º andar · Boutique Pop

29/12/2026 · O responsável escolheu D como base e pediu a Polly a partir das duas referências fornecidas. Duas gerações autorizadas e utilizadas. D1 e D2 conferidas em PNG e no servidor local. Aguardando escolha antes do teste interativo.

## Primeira rodada do closet

29/12/2026 · Integração das cinco descidas aprovada pelo responsável. Quatro gerações autorizadas e usadas no gerador integrado para os mockups do closet. Conferidos os quatro PNG e os links locais. Aguardar escolha antes de produzir camadas e teste interativo. Sem mudanças no site nesta revisão.

# Escada · cinco descidas integradas para avaliação

29/12/2026 · O responsável aprovou o estudo de 5 segundos para todas as chegadas. A chave gira, a maçaneta baixa e o vão se fecha em preto antes da revelação do andar. Em `src/main.tsx` e `src/scene.css`, o vídeo roda a 1× e a revelação leva 520 ms ou 120 ms com movimento reduzido. As dez versões MP4 têm 150 quadros a 30 fps, de 1.291.929 a 1.889.014 bytes. A alternativa WebP dura 4.999 ms. Consulte o README para reprodução local.

- Passaram `npm.cmd run typecheck`, `npm.cmd run lint`, `npm.cmd test` (50) e `npm.cmd run build`. O Vite alerta sobre o módulo do presente de 626 kB.
- `npm.cmd run test:e2e -- tests/poc.spec.ts` passou em 22 casos nas cinco resoluções previstas. `npm.cmd run test:e2e -- tests/journey.spec.ts` passou em quatro jornadas no Chrome e WebKit, com 390×844 e 1366×768. O WebKit local usou WebP animado. Sem testes em celular físico.
- Brave instalado, primeira descida em janela de [390×844](escada-porta/brave-390-porta.jpg) e [1366×768](escada-porta/brave-1366-porta.jpg). MP4 conferido durante a abertura e chegada ao closet após o preto.

Aceite da integração e referências do closet recebidos. Manter o mínimo de quatro imagens antes de cada teste interativo. O aceite do térreo e a personalização continuam pendentes. Sem publicação desta revisão.

# Etapa 7 — Térreo integrado

28/12/2026 · Estudo 2 aprovado e implementação autorizada. Aguardando aceite da etapa. A [jornada](http://127.0.0.1:5173/) com npm.cmd run dev termina na carta. [Chegada](terreo/integrado-chegada-390.png) · [Abertura](terreo/integrado-abertura-390.png) · [Carta no desktop](terreo/integrado-carta-1366.png) · [Revisitação](terreo/integrado-menu-390.png).

src/scenes/GroundFloor usa a animação aprovada em MP4, WebP em caso de erro e leitura direta se ambos falharem. A carta fica em src/config/birthday-letter.ts com texto provisório. src/main.tsx e src/progress.ts preservam conclusão, fase da carta e painel no esquema v2. A recarga retoma a fase de abertura ou leitura desde o começo dela. Após a conclusão, reler não repete os confetes. O reinício confirmado remove paraela:review2, paraela:placar:v1 e paraela:tarot:v1. Nenhuma instalação, geração adicional ou publicação.

Passaram npm.cmd run typecheck, npm.cmd run lint, npm.cmd run test (50) e npm.cmd run build. Avisos de localStorage do Node no teste do Tarot e tamanho do módulo do presente. npm.cmd run test:e2e -- ground.spec.ts journey.spec.ts --workers=4 passou em 14 casos no Chrome e no WebKit no Windows. Térreo em 360×800, 390×844, 430×932, 1366×768 e 1920×1080. Jornada sem minijogos em 390×844 e interagindo em todos os andares em 1366×768. node .local/ground-fallback.mjs verificou recuperação com MP4 bloqueado e com ambas as mídias bloqueadas no Chrome. Pendentes personalização, links reais e homologação em aparelhos físicos na Etapa 8.

## Etapa 7 — Estudo 2 com animações

28/12/2026 · Após relato de animações ausentes, a [prévia](http://127.0.0.1:5173/docs/terreo/index.html?v=2) passou a aguardar a imagem e a visibilidade da aba. Inclui abertura em Blender, leitura progressiva, opção de revelar tudo, confetes ao concluir e repetição explícita. No modo reduzido, usar Ativar animações para ver o movimento. Não houve integração à jornada.

node .local/anim7.mjs passou em Chrome e WebKit no Windows nos cinco tamanhos previstos. Verificados avanço do vídeo no Chrome, alternativa WebP no WebKit e com MP4 bloqueado, entrada gradual, revelação por parágrafo, partículas, releitura sem repetir confetes e ativação manual com movimento reduzido. Passaram typecheck, lint, 49 testes e build. Persistem os avisos de localStorage no Node e tamanho do módulo do presente. O Blender registrou erro de gravação de cache de extensões fora do projeto, sem impedir a renderização.

## Etapa 7 — Estudo inicial

28/12/2026 · Etapa 6 aprovada. [Conceito e camadas](terreo/CONCEITO.md) · [Prévia local](http://127.0.0.1:5173/docs/terreo/index.html) com npm.cmd run dev · [Celular](terreo/chegada-390.png) · [Desktop](terreo/chegada-1366.png). Blender local, sem novos créditos. O aviso de cache de extensões do Blender não impediu os dois renders. node .local/ground.mjs verificou abertura, lista, volta à carta e fechamento em Chrome e WebKit no Windows nas cinco dimensões previstas. Sem aparelho físico. Somente estudo em docs, sem mudança na jornada. Aguardando aceite visual antes de implementar. Mensagem e carta provisórias.

## Etapa 6 — Sala Musical integrada

28/12/2026 · Prévia M2 e integração aprovadas. Rode npm.cmd run dev e abra a [jornada](http://127.0.0.1:5173/). A escada do Tarot leva à sala. [Celular](musica/integrada-sala-390.png) · [Desktop](musica/integrada-sala-1366.png) · [Detalhe A](musica/integrada-a-1366.png) · [Detalhe B](musica/integrada-b-390.png).

src/scenes/MusicRoom contém a cena e a validação de destino. src/main.tsx antecipa o fundo durante a descida. src/progress.ts salva o lado selecionado no campo opcional playlist da versão 2 e descarta a seleção ao mudar de andar. Na Etapa 7, passar completed na revisitação para ativar o aviso de retorno. Sem novas dependências, publicação ou gerações.

Para personalizar, edite [playlists.ts](../src/config/playlists.ts). Substitua os títulos e descrições provisórios, coloque as capas autorizadas em public/assets/music-room e informe os nomes em capa. Cole nos campos url os endereços completos de playlist em https://open.spotify.com. Campos vazios ou inválidos desativam a confirmação. Antes da publicação, validar os destinos reais, a autorização das capas e os textos finais.

Passaram npm.cmd run typecheck, npm.cmd run lint, npm.cmd run test (49) e npm.cmd run build. Permanece o aviso de tamanho do módulo do presente. npm.cmd run test:e2e -- music.spec.ts journey.spec.ts --workers=4 passou em 18 casos no Chrome e WebKit, nas cinco dimensões exigidas e em 844×390 para a sala. Testados os dois discos, recarga, retorno de foco, cancelamento, nova aba com navegação simulada e cinco descidas. node .local/music-context.mjs verificou o aviso pós-conclusão por simulação. Sem teste em aparelho físico ou Spotify real.

## Etapa 6 — Prévia M2 antes da integração

28/12/2026 · Etapa 5 aprovada. O responsável autorizou duas gerações com créditos do plano e capas originais provisórias. Foram usadas as duas gerações para os fundos da [prévia M2](http://127.0.0.1:5173/docs/musica/index.html), disponível com npm.cmd run dev. [Celular](musica/sala-390.png) · [Desktop](musica/sala-1366.png) · [Conceito e detalhes](musica/CONCEITO.md). Sem instalação, alteração da jornada ou publicação. A escada é demonstrativa e a abertura externa está desativada. Aguardando aprovação visual antes da integração. Capas, descrições e links definitivos pendentes.

Playwright local com node .local/musica.mjs em Chrome e WebKit no Windows. Verificados os dois discos, seleção por toque ou teclado, aviso de saída, cancelamento por botão e Escape, retorno do foco e escada em 360×800, 390×844, 430×932, 1366×768, 1920×1080, 844×390, 768×1024 e 360×640. Sem erros de página, chamadas externas ou controles cortados detectados. Sem aparelho físico. Passaram npm.cmd run typecheck, npm.cmd run lint, npm.cmd run test (42) e npm.cmd run build. Mantido o aviso de tamanho do módulo do presente. O teste unitário de Tarot usou o modo sem localStorage do Node.

## Etapa 5 — Tarot integrado ao segundo andar

26/12/2026 · Prévia T4 e integração aprovadas. Com npm.cmd run dev, abra a [jornada](http://127.0.0.1:5173/) e desça do apartamento. [Celular](tarot/leitura-integrada-390.png) · [Desktop](tarot/integrado-1366.png). A prévia isolada mantém a ordem fixa. A jornada sorteia, reserva, registra após a revelação e retoma pelo armazenamento paraela:tarot:v1. Incluir essa chave no reinício geral da Etapa 7. Textos em src/config/tarot-trios.ts, enquadramentos em src/scenes/Tarot/face.ts. Sem novas dependências ou publicação.

Passaram npm.cmd run typecheck, lint, test (42), build e npm.cmd run test:e2e -- tarot.spec.ts journey.spec.ts --workers=4 (14). Chrome e WebKit no Windows, cinco tamanhos do Tarot e duas jornadas completas por navegador. Verificação adicional de embaralhamento com node .local/live.mjs na entrada, repetição e nova tiragem. Sem Safari físico. O build mantém o aviso do módulo do presente. Sem storage não há retomada após recarga.

## Etapa 5 — Estudo T4

Embaralhamento após carregar as imagens e exibir a aba, com repetição antes da primeira escolha e transição de opacidade em movimento reduzido. node .local/shuffle.mjs verificou a separação visível dos montes na abertura, repetição e tiragem seguinte em Chrome e WebKit nos cinco tamanhos previstos. Typecheck, lint, 40 testes e build passaram. Sem integração.

## Etapa 5 — Estudo T3

26/12/2026 · O responsável solicitou embaralhar a cada tiragem, revelar as três cartas automaticamente e corrigir o enquadramento. A seção 8 do PRD registra a mudança do toque individual para a sequência automática. A [prévia](http://127.0.0.1:5173/docs/tarot/index.html) usa index.html e review.js. A [comparação](http://127.0.0.1:5173/docs/tarot/leituras.html) compartilha o enquadramento das 15 faces. Sem novas gerações, instalações ou mudanças na jornada. Aguardando aprovação antes de integrar.

Playwright local com node .local/tarot.mjs em Chrome e WebKit no Windows. Animação em 390×844 e 1366×768, movimento reduzido em 360×800, 390×844, 430×932, 844×390 e 1920×1080. Verificados seleção por toque e teclado, bloqueio durante o embaralhamento, revelação automática, pergaminho, repetição da animação e carregamento das 15 faces. Com node .local/tarot-corners.mjs, nova verificação de cliques rápidos e margens em sete tamanhos, incluindo 390×660 e 768×1024 após ajustes. Sem aparelho físico. A ordem dos trios continua fixa no estudo.

Passaram npm.cmd run typecheck, npm.cmd run lint, npm.cmd run test (40 testes) e npm.cmd run build. Permanece o aviso de tamanho do módulo do presente.

[Embaralhamento](tarot/embaralhar-390.png) · [Virada](tarot/virada-390.png) · [Celular](tarot/trio2-390.png) · [Desktop](tarot/trio2-1366.png)

## Etapa 5 — Estudo T2

26/12/2026 · Etapa 4 aprovada. Duas gerações autorizadas e usadas para os fundos. Cinco propostas editáveis em src/config/tarot-trios.ts. [Conceito e instruções](tarot/CONCEITO.md) · [Mesa](http://127.0.0.1:5173/docs/tarot/index.html) · [Leituras](http://127.0.0.1:5173/docs/tarot/leituras.html). Ordem fixa e escada demonstrativa. Aguardando aceite da mesa, cartas, verso próprio e leituras antes da produção e integração.

npm.cmd run typecheck, lint, test (40 testes) e build passaram. Aviso de tamanho do módulo do presente. Playwright local com movimento reduzido (node .local/tarot.mjs) em Chrome e WebKit no Windows, 360×800, 390×844, 430×932, 1366×768 e 1920×1080. Seleção por toque, revelação por teclado, abertura e fechamento de leitura, próxima proposta, escada e carregamento das 15 imagens na comparação. Cinco trios exercitados em 390×844 e o primeiro nos demais tamanhos. Sem teste em aparelho físico. Sem alterações na jornada, instalação ou publicação.

# Etapa 4 — Jogo integrado ao 3º andar

26/12/2026 · A composição A3 e a implementação foram autorizadas. [Jornada](http://127.0.0.1:5173/) e prévia independente com npm.cmd run dev. A prévia isolada mantém o placar apenas enquanto a página está aberta. A jornada usa paraela:placar:v1 no localStorage, com alternativa em memória. O reinício geral da Etapa 7 deverá remover também essa chave. A foto fornecida está em WebP para avaliação local. Antes da publicação, confirmar permissão de uso ou substituir por arte original. Nenhuma publicação, dependência ou geração adicional.

Arquivos principais em src/main.tsx, src/scenes/NerdApartment e src/config/game-responses.ts. Convite e comentários provisórios para a Etapa 8. Cada carta bloqueia as escolhas até a revelação. Uma saída antes da revelação cancela a rodada. A jogada rival tem cinco intervalos iguais e independentes. O resultado explica a regra e permite repetir. A escada segue para o 2º andar sem exigir vitória.

Capturas no Brave do build local em celular e desktop, com resultado no celular e resultado no desktop. Testados três jogos em cada formato, vídeos de entrada e saída, recarga e retorno simulado. Sem Safari ou celular físico.

npm.cmd run typecheck, lint, test e build passaram, 40 testes unitários incluindo as 25 combinações. Permanece o aviso do módulo 3D do presente acima de 500 kB. npm.cmd run test:e2e -- --workers=4 passou em 65 de 66 casos na primeira execução. Corrigido o foco após recarga no WebKit. Nova execução com tests/apartment.spec.ts e tests/journey.spec.ts passou em 18 de 18, inclusive o caso anterior. Chrome e WebKit Windows em 360×800, 390×844, 430×932, 1366×768, 1920×1080 e jogo em 800×360.

Etapa 4 aprovada.

# Etapa 4 — A3 em revisão

A pedido do responsável, o estudo agora usa a foto anexa como fundo temporário com a mesa central entre as mãos. Abrir a prévia com npm.cmd run dev. Capturas em 390×844 e 1366×768. Sem novas gerações, publicação ou alterações na jornada. A arte final e a lógica da partida continuam pendentes de aprovação visual.

Playwright local em Chrome e WebKit para Windows nas cinco resoluções previstas. Verificados carregamento da foto, cinco gestos, Lagarto dos dois lados, toque simulado, teclado, movimento reduzido, diálogo e ausência de rolagem. Sem aparelho físico.

# Etapa 4 — A2 em revisão

## Revisão A2.1 — Lagarto

26/12/2026 · O gesto foi redesenhado de perfil em docs/apartamento/estudo.js conforme a captura enviada, com quatro dedos juntos e polegar recolhido. Esquerda no celular e direita no desktop. Playwright confirmou a sequência Tesoura → Lagarto → Pedra, a troca de lado e a saída da pose em Chrome e WebKit nas cinco resoluções. Sem créditos adicionais. Aguardando aprovação visual.

26/12/2026 · A1 recusado. O responsável dispensou a representação do autor e solicitou duas mãos animadas na seleção das cartas. A2 substitui a aprovação do retrato pela aprovação das mãos e da sala. Não foram usados novos créditos. A jornada principal permanece na Etapa 3 aprovada.

Prévia local com npm.cmd run dev. Celular e desktop. Arquivos em docs/apartamento/index.html, estudo.js, sala.js e estudo.css. A prévia usa pares fixos e placar ilustrativo. A arte final sem personagem e as regras do jogo aguardam aprovação.

Playwright local em Chrome e WebKit para Windows, 360×800, 390×844, 430×932, 1366×768 e 1920×1080. Conferidos cinco gestos por toque simulado e teclado, revelação, movimento reduzido, áreas dos controles, ausência de rolagem e diálogo de saída. Sem teste físico ou Safari real.

# Etapa 4 — Apartamento nerd em revisão visual

26/12/2026 · O responsável autorizou até duas gerações para o apartamento, com créditos do plano e sem cobrança extra. Utilizadas as duas. Pediu a roupa de 1330-1539787445.webp como referência, com o raio do Flash preservado. A solicitação altera a orientação anterior de evitar logotipos especificamente para a estampa desta camiseta no estudo. O rosto é fictício e provisório. A vista da janela e a caneca remetem ao Rio de Janeiro por escolha visual do estudo, sem atribuição pessoal.

Prévia local após npm.cmd run dev. Celular e desktop. Controles de seleção e diálogo de saída demonstrativos. A partida, a animação das mãos e o placar funcional aguardam aprovação do cenário e do adversário. Nenhuma alteração na jornada, instalação ou publicação.

Playwright local em Chrome e WebKit para Windows, 360×800, 390×844, 430×932, 1366×768 e 1920×1080. Verificados carregamento, ausência de rolagem, área de toque, seleção única por toque simulado e teclado, abertura e fechamento do diálogo. Sem teste físico ou Safari real.

# Etapa 4 — Conceito do apartamento nerd

26/12/2026 · Etapa 3 aprovada e início da Etapa 4 autorizado. Proposta de composição. O ambiente e a representação do adversário aguardam aprovação específica. A jornada continua na versão aprovada do closet.

# Etapa 3 — Closet integrado ao 4º andar

26/12/2026 · O responsável aprovou as seis peças com a ordem de camadas corrigida e autorizou a integração. [Experiência local](http://127.0.0.1:5173/) com npm.cmd run dev. A primeira descida leva ao closet. O botão de escada inicia a descida ao 3º andar a qualquer momento. A recarga mantém o andar e reinicia as roupas. A prévia em docs/closet usa o mesmo componente, com diálogo de demonstração no lugar da navegação.

Implementação em src/main.tsx, src/scenes/Dollhouse/Closet.tsx, wardrobe.ts, fitted-tops.ts, closet.css e src/config/doll-clothes.ts. As imagens em public/assets/dollhouse somam 241.586 bytes, carregadas a partir da primeira descida. Sem dependências novas ou gerações adicionais. Pensamentos provisórios para personalização na Etapa 8.

Capturas da jornada no Brave em 390×844 e 1366×768, com conjunto no celular e conjunto no desktop. Verificados ambos os vídeos do trecho terraço → 4º → 3º com arraste por mouse. Testes automatizados em Chrome e WebKit para Windows com 360×800, 390×844, 430×932, 1366×768 e 1920×1080. Toque simulado em Chrome. Sem Safari real ou aparelho físico.

npm.cmd run typecheck, lint, test e build passaram. 12 testes unitários. Aviso existente do Vite sobre o tamanho do módulo 3D do presente. npm.cmd run test:e2e -- --workers=4 concluiu 52 testes com sucesso em 2,8 min. O build local no Chrome foi conferido com teclado, inclusive após ajustar o foco da jaqueta. A introdução não requisitou as imagens do closet. Etapa 3 aprovada em 26/12/2026.

# Etapa 3 — Revisão das duas blusas

26/12/2026 · O responsável recusou o encaixe da blusa de babados e da camiseta de estrela. As duas peças agora mantêm a representação original no gancho e têm desenhos SVG próprios para o corpo, com decote aberto, mangas inclinadas e barra sobre o cós. A pedido do responsável, todas as peças superiores usam a camada 2 e as inferiores usam a camada 1. A jaqueta, as saias e o short mantêm sua arte. Sem consumo de créditos. A revisão continua separada da jornada.

Experimentar no navegador com npm.cmd run dev. Detalhe dos seis encaixes no Brave. Galeria completa atualizada.

Arquivos principais em src/scenes/Dollhouse/fitted-tops.ts, src/scenes/Dollhouse/fit-review.ts, src/config/doll-clothes.ts e docs/closet/fit.css. tests/closet.spec.ts verifica a troca entre as versões de gancho e corpo. Conferência no Brave em retrato e paisagem. Após a inversão das camadas, npm.cmd run test:e2e -- tests/closet.spec.ts --workers=4 passou nos 20 casos, com verificação da ordem nas nove combinações. Os 50 testes de navegador passaram com npm.cmd run test:e2e -- --workers=4. Sem teste em aparelho físico. npm.cmd run typecheck, lint, test e build passaram, com 12 testes unitários e o aviso existente de tamanho do módulo do presente.

# Etapa 3 — Seis peças em revisão

26/12/2026 · O responsável aprovou a jaqueta e pediu uma revisão única para as cinco roupas restantes. Abrir o closet com npm.cmd run dev. A prévia continua separada da jornada até o aceite das peças. O botão de escada explica a saída. Pensamentos provisórios.

As peças usam a arte C2/E1 já disponível, sem novas gerações ou instalações. O navegador mostra cinco regiões da prancha com contornos transparentes e desenha os ganchos livres em CSS. A jaqueta mantém seu PNG. src/config/doll-clothes.ts reúne posições, contornos, alvos, camadas e mensagens. src/scenes/Dollhouse/fit-review.ts gerencia o arraste e as trocas. docs/closet/index.html e fit.css apresentam a cena.

Arraste blusas ao tronco e partes inferiores ao quadril. Cada encaixe devolve a peça da mesma categoria ao gancho. Pelo teclado, use Tab, Enter, seta em direção à boneca e Enter. Escape cancela. Enter sobre uma peça vestida a devolve. A seta circular limpa o conjunto. Nada é salvo ao recarregar.

| Amostra no Brave | 390×844 | 1366×768 |
| --- | --- | --- |
| Seis roupas nos ganchos | Celular | Desktop |
| Blusa turquesa e saia lilás | Celular | Desktop |
| Camiseta amarela e short azul | Celular | Desktop |
| Jaqueta e saia rosa | Celular | Desktop |

npm.cmd run typecheck, lint, test e build aprovados. 12 testes unitários. Aviso já conhecido do módulo 3D do presente. Comparar os nove conjuntos. Os 50 testes de navegador passaram com npm.cmd run test:e2e -- --workers=4. As nove combinações foram conferidas no Brave com mouse e animação habilitada. Testes de closet em Chrome e WebKit para Windows nas dimensões 360×800, 390×844, 430×932, 1366×768 e 1920×1080, com toque simulado no Chrome em retrato. Sem validação física ou Safari real.

# Etapa 3 — Teste da jaqueta rosa

26/12/2026 · O responsável aprovou o segundo conceito do armário dobrável e autorizou até duas novas gerações para o encaixe. As duas foram usadas. Encaixe aprovado. Neste primeiro teste as outras cinco roupas eram estáticas.

Experimentar no servidor local após npm.cmd run dev. Capturas no Brave em retrato antes e depois, paisagem antes e depois.

A prévia usa docs/closet/index.html e fit.css, src/scenes/Dollhouse/fit-review.ts e src/config/doll-clothes.ts. A camada transparente usa posições independentes por orientação e reforço nas mangas para cobrir a camiseta. Arrastar pelo mouse ou toque e soltar no tronco. Fora dele a peça retorna ao gancho. Pelo teclado, focar a peça, pressionar Enter, seta direita e Enter. A seta circular permite repetir. Pensamento provisório. A escada abre apenas a explicação da prévia. Jornada principal preservada.

Verificações com npm.cmd run typecheck, lint, test e build aprovadas. 12 testes unitários. O Vite mantém o aviso do módulo 3D do presente acima de 500 kB. O Playwright registrou 40 aprovações em 2,2 min com npm.cmd run test:e2e -- --workers=4. O PowerShell retornou 1 ao redirecionar a saída com avisos de cor. Os dez casos de tests/closet.spec.ts passaram em Chrome e WebKit para Windows em 360×800, 390×844, 430×932, 1366×768 e 1920×1080. Toque simulado no Chrome em retrato, mouse, teclado, retorno, rotação e acesso ao diálogo. Sem validação física ou Safari real.

## Segundo estudo — armário dobrável

26/12/2026 · Primeiro mockup recusado. O responsável enviou duas referências e solicitou uma nova geração. Uma única prancha reúne retrato e paisagem em docs/closet/closet-v2.png. Estudo aprovado. Armário roxo articulado com gaveta rosa e interior ilustrado. Miniboneca frontal e roupas de plástico moldado. Na porta esquerda ficam a blusa turquesa, a camiseta amarela e a jaqueta rosa. Na direita ficam a saia lilás, o short azul e a saia rosa.

Playwright local, Chrome e WebKit Windows, cinco resoluções por navegador. Verificados carregamento, ausência de rolagem, balão, teclado e controle de revisão. O limite externo da porta direita aparece cortado em retrato, com as seis peças visíveis. Estudo aprovado para o teste de encaixe.

## Closet de margaridas — estudo anterior recusado

Usadas as duas gerações autorizadas para o primeiro estudo. Estudo arquivado. Os controles são de revisão. As imagens são estudos planos, fora do build.

- Câmera frontal, armário de brinquedo amarelo manteiga, nicho verde sálvia, pedestal rosa, margaridas e cerejas em relevo. Na versão móvel, duas fileiras ao alcance dos polegares. Na horizontal, blusas à esquerda e partes inferiores à direita.
- Peças provisórias — camiseta listrada, cardigã lilás, blusa bordada, short jeans, saia xadrez rosa e saia plissada verde. Duas categorias independentes, uma peça de cada por vez. Na implementação, substituir apenas a peça da mesma categoria. O balão será automático ao encaixar. A escada permitirá descer diretamente.
- Camadas planejadas — armário e móveis, boneca frontal única, roupas sobrepostas, detalhes de mãos e cabelo, balão HTML, controle de descida. Os desenhos diferem levemente entre as proporções. Usar uma única base para os dois formatos. Proposta de teclado — Tab até a peça, Enter ou Espaço para pegar, setas para selecionar a zona, Enter para soltar e Esc para devolver.
- Próximo aceite — direção visual, categorias e teclado. Em seguida, testar o cardigã lilás isoladamente, validando ombros, punhos, cintura e oclusão. Aguardar o aceite do encaixe antes de produzir as outras peças. Sem novas gerações autorizadas.

Validação local do estudo com Playwright em Chrome e WebKit Windows nas cinco telas do projeto (10 combinações). Verificados carregamento, dimensões, ausência de rolagem, alternância por teclado, espaço para o balão curto e abertura e fechamento do aviso de revisão. Controles de 46 a 64 px. Capturas Chrome em .local/preview/closet-*.jpg. Sem teste de arraste, encaixe ou celular físico. Build, lint, tipos e 12 testes unitários da aplicação passaram. O aviso do módulo Three.js permanece.

# Etapa 2 — Aprovada

26/12/2026 · Após a correção da introdução, o responsável confirmou “etapa aprovada”. O aceite abrange a entrada gradual, a passagem para o terraço, o presente, a descida única com vídeo, as cinco rotas e a persistência da demonstração. Não houve autorização de publicação nem início da Etapa 3.

## Acabamento da entrega

Mantidos texto, ritmo, enquadramentos e sequência aprovados. O filtro de textura do presente suaviza a trama da fita em telas menores. A sombra de contato e a luz do acesso receberam ajustes sutis. Os quatro novos trechos usam a câmera original, 32 amostras por quadro no Blender e as mesmas dimensões de saída da primeira descida. O histórico abaixo documenta as versões preliminares. As portas com identificação de prévia continuam como pontos de integração para as próximas etapas.

## Verificação final da Etapa 2

Blender 4.5.18 com variants.py, node tools/encode-floors.mjs e ffprobe. Dez MP4 H.264 de 90 quadros e 3 s. Retrato 540×1152 e paisagem 1280×720. De 1.200.404 a 1.946.911 bytes por clipe. Revisões arquivadas em .local/review-stage2, fora de public. Foram mantidas a chave de progresso e a versão do schema anteriores.

Passaram build, typecheck, lint, 12 testes unitários e 30 verificações Playwright em dois lotes. O primeiro lote cobriu introdução e prova de abertura e primeira descida (26). Após a troca dos quatro trechos restantes, o segundo percorreu as cinco rotas (4) no Chrome e WebKit Windows. Vite avisou sobre o módulo 3D carregado sob demanda, 626 kB minificado. WebKit usou a alternativa animada. Sem Safari ou aparelhos físicos.

Brave automatizado com movimento reduzido, build de produção local, uma passagem por tamanho, sem limitação de rede. node tools/measure.mjs com BRAVE_PATH. Tempos em ms de playing até ended. Abertura do presente estimada em 59 FPS nas cinco telas. Uma perda de quadro na primeira descida em 360×800. Sem outras perdas reportadas. Carga da introdução inclui antecipação do fundo e da caixa. O navegador registrou primeira pintura de conteúdo entre 2.904 e 3.240 ms com a entrada gradual habilitada.

| Tela | Introdução em bytes | Até presente em bytes | 4 | 3 | 2 | 1 | T |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 360×800 | 232490 | 1077480 | 2916 | 2916 | 2916 | 2913 | 2915 |
| 390×844 | 232490 | 1077480 | 2916 | 2916 | 2916 | 2913 | 2915 |
| 430×932 | 232490 | 1077480 | 2915 | 2915 | 2914 | 2917 | 2916 |
| 1366×768 | 270824 | 1115814 | 2914 | 2914 | 2914 | 2915 | 2915 |
| 1920×1080 | 270824 | 1115814 | 2919 | 2913 | 2914 | 2915 | 2914 |

Capturas em .local/preview/ com prefixos 390-final e 1366-final. Próximo passo sujeito à autorização explícita para a Etapa 3 e ao aceite visual do closet antes da produção de arte.

## Histórico da revisão visual

26/12/2026 · O responsável autorizou o início da Etapa 2 após aprovar a prova. Prévia disponível em [servidor local](http://127.0.0.1:5173/). Sem instalação adicional, publicação, geração externa ou produção de arte dos andares temáticos. Os arquivos de revisão estão no [manifesto](ASSET_MANIFEST.md).

## Composição proposta

- Introdução em fundo quase preto (#090a0f), com Georgia do sistema, texto marfim e segunda frase em itálico champanhe. O texto exato de src/config/messages.ts aparece em dois tempos. A leitura termina por ação em “Continuar”.
- Terraço e presente mantêm as proporções, os materiais e as câmeras da prova aprovada. Proposta de acabamento definitivo após o aceite visual — refinar a trama do laço, as sombras de contato e a luz do acesso, preservando o comportamento de abertura e a descida única.
- Porta 4 preserva o vídeo aprovado. As portas 3, 2, 1 e T recebem novas versões de estudo, em resolução reduzida. Conforme a câmera desce, há menos céu e menos luz azul da janela. A luz das portas passa por âmbar suave, cobre, verde discreto e dourado. O mesmo corredor, corrimão e movimento da câmera mantêm a continuidade. A placa da porta T apenas sinaliza o destino. A cena narrativa do térreo permanece na Etapa 7.
- O teste de navegação em src/main.tsx e src/progress.ts segue a ordem do PRD, sem atalhos. A chave paraela:review2 isola o aceite anterior. Uma recarga na preparação mantém a origem, e na descida já iniciada restaura o destino reservado. A repetição só aparece na porta T. Os letreiros “Prévia” e “Fim da demonstração” serão removidos na integração dos ambientes.

## Ajuste de ritmo da introdução em 26/12/2026

Após relato de entrada instantânea e corte seco, as palavras agora aparecem em sequência por opacidade, inclusive com a preferência de movimento reduzido. Sem deslocar o texto. A primeira frase começa em 120 ms, a segunda em 1,69 s e “Continuar” em 2,85 s. O clique bloqueia repetições durante 1,25 s, enquanto a mensagem desaparece e a tela escura revela o terraço e a caixa. O fundo e a imagem de espera do presente são pré-carregados durante a leitura. Isso altera os bytes iniciais em relação à medição da revisão anterior.

Brave automatizado com redução de movimento, gravações locais em .local/preview/390-intro.mp4 e .local/preview/1366-intro.mp4. Conferidos estados intermediários de opacidade em ambas as telas. Testes de regressão em tests/intro.spec.ts.

## Verificação da revisão anterior

Passaram npm run typecheck, npm run lint, npm run build, npm run test (12/12) e npm run test:e2e (26/26). O Vite mantém o aviso do módulo 3D assíncrono de 626 kB minificado (156 kB gzip), carregado após a introdução.

Blender 4.5.18 com tools/blender/variants.py, depois node tools/encode-review.mjs. O ffprobe confirmou 90 quadros e 3 s nos oito MP4 de revisão. Tamanhos entre 657.324 e 1.964.990 bytes. A introdução carregou 73.578 bytes na prévia local de produção do Brave antes de abrir o terraço. Abertura e vídeo continuam ativos com a preferência de movimento reduzido, conforme solicitação anterior.

| Brave automatizado no Windows | Porta 4 | Porta 3 | Porta 2 | Porta 1 | Térreo |
| --- | ---: | ---: | ---: | ---: | ---: |
| 360×800 | 2916 | 2914 | 2914 | 2913 | 2918 |
| 430×932 | 2917 | 2914 | 2914 | 2914 | 2914 |
| 1920×1080 | 2914 | 2915 | 2914 | 2915 | 2916 |

Intervalo em ms entre playing e ended, uma execução por tamanho, sem limitação de CPU ou rede. Toque simulado nas duas telas menores. Chrome e WebKit Windows percorreram os cinco destinos em 390×844 e 1366×768, com recarga no 2º andar. O WebKit usou as animações alternativas. Sem aparelho físico, Safari real ou navegador integrado do VS Code. Capturas em .local/preview/ com o prefixo 390-review ou 1366-review.

Próximo aceite visual — introdução, composição do terraço, presente e variações de iluminação e chegada. Após o aceite, finalizar a produção, conferir os arquivos definitivos e apresentar a Etapa 2 para aprovação antes de começar o closet.

# Etapa 1 — Concluída e aprovada

26/12/2026 · Após a revisão da abertura e da descida única, o responsável confirmou “aprovo a etapa”. Aceite da fundação e da prova do terraço até a porta do 4º andar, com abertura animada, chave e um único botão de descida. Última validação da prova concluída com build, lint, checagem de tipos, 11 testes unitários e 22 testes de navegador aprovados.

Próximo ponto de decisão — autorização para iniciar a Etapa 2, que inclui introdução, terraço e presente finais, cinco descidas, navegação e persistência inicial. Os recursos definitivos continuam sujeitos à aprovação visual. As seções abaixo registram o histórico da prova.

## Revisão da abertura e descida única em 26/12/2026

O responsável confirmou que a reprodução funcionou e pediu uma única ação, sempre com vídeo, e animação ao abrir o presente. Esta solicitação substitui a decisão anterior sobre movimento reduzido nestes dois momentos da prova. Nenhuma preferência do Windows foi alterada. Abertura em 3D com tampa, laço e chave em 1,75 s, seguida da liberação de “Descer a escada” em 1,8 s. Caso o GLB esteja indisponível ao tocar, a sequência usa WebP transparente renderizado no Blender. A descida tenta primeiro o MP4 aprovado. As alternativas automáticas existem apenas para falhas técnicas.

No Brave automatizado com movimento reduzido, conferi o GLB durante a abertura, o botão único e o avanço do MP4 até ended. A captura intermediária está em .local/lid.jpg.

## Revisão da reprodução em 26/12/2026

O responsável considerou o vídeo adequado e relatou dois cortes no Brave e no navegador do VS Code. Etapa 1 ainda em avaliação. Windows informou ClientAreaAnimation e MinimizeAnimation desativados. O caminho anterior de movimento reduzido reproduzia o sintoma. Não houve alteração no sistema, no perfil dos navegadores nem nos MP4.

Com movimento reduzido há agora uma escolha por descida. “Descer com vídeo” autoriza a reprodução naquela passagem. “Descer sem movimento” mantém a alternativa estática sem baixar o vídeo. Em caso de recusa de reprodução ao solicitar vídeo, a aplicação tenta WebP animado dos mesmos renders (70 quadros, 2.916 ms) antes da alternativa estática. O Brave automatizado com movimento reduzido reproduziu o MP4 até o evento ended. A janela incorporada do VS Code não foi testada diretamente. As medições abaixo são da primeira entrega, anteriores à correção.

Validação da revisão — build, lint, typecheck, 11 testes unitários e 22 testes Playwright passaram. Chrome usou MP4 e WebKit Windows usou WebP animado nos cinco tamanhos. Com play() bloqueado, as capturas em dois instantes da alternativa animada diferiram nos dois motores.

## Primeira entrega

26/12/2026 · O responsável aprovou o Conceito A apresentado para terraço, presente e escada (“aprovo o conceito”). Aguardando avaliação desta prova antes de qualquer avanço à Etapa 2. Nenhuma nova geração de imagens, instalação ou publicação nesta parte da etapa.

## Escopo e decisões

O teste começa no terraço, revela a chave ao abrir a caixa e habilita a única descida até a porta 4. A demonstração termina ali. O botão de repetição serve apenas à avaliação. A aprovação da prova ainda precisa confirmar o conforto da curva e a liberação da primeira descida após abrir o presente. Introdução, terraço definitivo, demais descidas e ambientes ficam para etapas posteriores.

- `tools/blender/` contém a construção de teste em EEVEE e os parâmetros de câmera. Renderizei um lance de dez degraus, deslocamento vertical de 1,70 m, curva à direita e chegada. Os dois recortes do mesmo render preservam a trajetória. O terraço tem câmeras distintas. A vista urbana usa a imagem do conceito aprovado como textura. Não se trata de uma reprodução fotográfica da faculdade.
- `src/gift.ts` usa Three.js diretamente, GLTFLoader e renderização sob demanda para um único objeto. O arquivo GLB inclui tampa com laço e chave independente. `src/Present.tsx` usa imagens em caso de perda de contexto ou falha. `src/main.tsx` gerencia carregamento, controles e fases. `src/progress.ts` usa a chave de teste paraela:poc, versão 1. Recarregar durante a abertura restaura a chave. Se o vídeo já começou, a retomada conclui a chegada à porta 4. Uma espera interrompida retorna ao presente aberto.
- Comandos de produção registrados no README e em `tools/blender/encode.ps1`. A política do Windows impediu invocar o arquivo .ps1. Os mesmos comandos FFmpeg foram executados diretamente, sem alterar a política. O Blender avisou que não gravou cache no perfil do Windows, mas gerou os arquivos locais. MP4 H.264 sem áudio, 30 fps, 90 quadros e 3,000 s em ambos os arquivos conforme ffprobe. O site reproduz a 1,03× para acomodar a entrega do último quadro. Versões de 1.253.258 e 1.946.911 bytes. [Manifesto](ASSET_MANIFEST.md).

## Resultados

Passaram npm run typecheck, npm run lint, npm run build, npm run test (11/11) e npm run test:e2e (20/20, 53 s). Vite avisou sobre o módulo assíncrono de Three.js de 626 kB minificado e 156 kB gzip. Ele só é importado no presente. A carga inicial local ficou abaixo da meta de 3 MB.

Chrome reproduziu o vídeo nos cinco tamanhos. WebKit 27.2 no Windows recusou H.264 (erro de mídia 4) e uma amostra WebM. Ali foi validado o caminho alternativo com imagem e chegada, sem confirmação de reprodução normal. A suíte cobre acionamento repetido, teclado, recarga, rotação, movimento reduzido, espera do destino, falha de modelo, WebGL ausente, vídeo indisponível e bloqueio de reprodução. Sem Safari real nem aparelho físico. A duração de rede e a fluidez em celulares reais permanecem em aberto.

### Medição do build

Uma execução de `node tools/measure.mjs`, Chrome local automatizado, novo contexto por tamanho, sem limitação de rede ou CPU. Transferência inicial conforme Resource Timing antes de abrir. FPS de abertura estimados por quadros com chamadas de desenho WebGL, sem medir apresentação física. Espera do clique até playing separada do intervalo playing → ended. A coluna de perdas vem de getVideoPlaybackQuality. A primeira pintura de conteúdo não foi reportada em 360×800.

| Tela CSS | Inicial (bytes) | Primeira pintura (ms) | Abertura (FPS) | Espera (ms) | Descida (ms) | Perdas |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 360×800 | 1.076.113 | — | 59 | 12 | 2918 | 1/90 |
| 390×844 | 1.076.113 | 68 | 59 | 11 | 2917 | 0/90 |
| 430×932 | 1.076.113 | 52 | 59 | 10 | 2915 | 0/90 |
| 1366×768 | 1.114.447 | 60 | 58 | 13 | 2914 | 0/90 |
| 1920×1080 | 1.114.447 | 48 | 59 | 13 | 2914 | 0/90 |

Capturas locais em `.local/preview/` com os sufixos presente, chave, descida e chegada. O [servidor de desenvolvimento](http://127.0.0.1:5173/) é local. Reabrir com npm run dev quando necessário.

## Histórico da fundação e do primeiro aceite visual

26/12/2026 · Responsável aprovou A–E da etapa anterior e escolheu o Conceito A. Autorizou duas gerações com créditos do plano sem cobrança extra. Ambas usadas para estudos. Nenhuma publicação.

- Blender 4.5.18 LTS e FFmpeg Essentials 9.1 portáteis baixados das fontes indicadas abaixo, verificados por SHA-256 e extraídos em .local. Versões conferidas com blender --version, ffmpeg -version e ffprobe -version.
- npm install local com package-lock.json, React 19, Vite 8, TypeScript 6, Three.js, Fiber, Vitest, ESLint e Playwright. WebKit 27.2 instalado com playwright install webkit em .local/browsers.
- npm run dev inicia a revisão. src/main.tsx e src/views.ts exibem os dois estudos do manifesto. Os botões servem apenas para revisão.
- npm run typecheck, npm run lint, npm run build, npm run test (2/2) e npm run test:e2e (10/10) passaram. Primeira execução exigiu encerrar servidor manualmente. Com tests/server.ts, repetição encerrou sozinha em 14,3 s. Teclado, decodificação e dimensões nas cinco resoluções em Chrome e WebKit Windows. Capturas Chrome em .local/preview. Sem Safari real.
- Camadas propostas — céu e cidade, parapeito e entrada, banco de granilite, sombra, caixa vinho, laço champanhe e chave em latão acetinado (ainda não ilustrada). Escada com luz quente lateral sobre concreto, granilite e aço, janela azul no patamar e curva à direita. No celular a entrada fica parcialmente fora do quadro, com corrimão visível.
- Sem avaliação de FPS, carga final, WebGL ou duração. Aguardar aceite visual antes da maquete, presente GLB e primeiro clipe. Depois validar a prova e parar novamente.

## Histórico da Etapa 0

26/12/2026 · Diagnóstico concluído. Aguardando aprovação explícita.

O responsável autorizou exclusivamente a Etapa 0. Conceito narrativo e estratégia técnica aprovados nos documentos. Implementação, instalações, aparência, assets, gastos e publicação continuam pendentes. Leitura integral de PRD.md, DESIGN.md, AGENTS.md e PROMPT_INICIAL.md.

## Inventário local

Pasta paraela inicialmente com os quatro documentos e README.md, sem .git, package.json, lockfile, node_modules ou assets. Nenhum instalador executado. Nenhuma alteração de PATH ou configuração externa.

| Recurso | Evidência |
| --- | --- |
| Windows 11 Home x64 | 10.0.26300, Ryzen 5 7600 com 6 núcleos e 12 threads, 31,1 GiB de RAM visíveis, cerca de 63,5 GiB livres em C: |
| Vídeo | Radeon RX 7600 e Radeon Graphics integrada. VRAM, aceleração WebGL e tempo por quadro ainda sem validação |
| Node e npm | 26.15.1 e 11.21.3 em `C:\Program Files\nodejs\` |
| Git | 2.54.0.windows.1 em `C:\Program Files\Git\cmd\git.exe` |
| VS Code | 1.151.1 x64 em `%LOCALAPPDATA%\Programs\Microsoft VS Code\bin\code.cmd` |
| Chrome | 159.0.8154.113 em `C:\Program Files\Google\Chrome\Application\chrome.exe` |
| Edge | 159.0.4402.78 em `C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe` |
| Brave | 159.1.101.68 no registro, executável em `C:\Program Files\BraveSoftware\Brave-Browser\Application\brave.exe` |

Consultas executadas com Get-ChildItem, Get-Content, Get-Command, Get-Item, Get-ItemProperty, Get-CimInstance, node --version, npm.cmd --version, git --version, code.cmd --version e node com fs.statfsSync e existsSync. A consulta CIM exigiu leitura fora do ambiente restrito. O VS Code informou a versão e gerou um debug.log de erro de permissão do Crashpad, removido após conferir origem e conteúdo. A consulta npm.cmd list --global --depth=0 --offline falhou com ENOENT em %APPDATA%\npm. Inventário global inconclusivo. A versão do npm respondeu normalmente.

Blender, FFmpeg, ffprobe, Python/py, ImageMagick, cwebp e avifenc não foram encontrados nos caminhos de comandos ou verificações complementares aplicáveis. A busca foi limitada a PATH, registros de programas e locais usuais. Pode haver cópias portáteis fora desses locais. Sem Three.js, Fiber, Drei, Vite, React, Sharp ou Playwright locais. Cache padrão ms-playwright não localizado.

Skills instaladas e lidas em `%USERPROFILE%\.codex\skills\<nome>\SKILL.md` — emil-design-eng (sem versão declarada), impeccable 4.13.21 e design-taste-frontend (Taste Skill 2.6). Aplicar resposta imediata ao toque, foco visível, movimento reduzido, cena dominante e revisão em tamanhos reais. O briefing prevalece. Sem execução de geradores de layouts.

O ambiente oferece image_gen e ferramentas Playwright para capturas, redimensionamento, console e rede. Apenas inventariadas. Não há comprovação de geração, custo, sessão funcional de navegador ou WebKit local. Sem integração dedicada de Blender ou Three.js identificada.

## Autorizações propostas para a Etapa 1

1. Ferramentas portáteis Windows x64 isoladas, excluídas do Git e do site, sem PATH global. [Blender 4.5 LTS](https://www.blender.org/releases/4-5/) em ZIP de aproximadamente 380 MB para maquete, câmera, render e GLB. Usar o Python interno. [FFmpeg](https://ffmpeg.org/download.html) com ffprobe, [build Windows Essentials da Gyan](https://www.gyan.dev/ffmpeg/builds/) indicada pelo projeto, ZIP de aproximadamente 113 MB para H.264, posters, otimização e medição. Verificar integridade antes de executar. Os arquivos extraídos ocupam mais espaço. Reservar alguns GB para ferramentas e quadros temporários.
2. Dependências locais via [npm](https://www.npmjs.com/) com package-lock.json. [Vite](https://vite.dev/guide/), plugin React, React, React DOM, TypeScript, tipos correspondentes, Three.js e React Three Fiber, ESLint com suporte TypeScript e React, Vitest e [Playwright Test](https://playwright.dev/docs/browsers). Volume variável conforme versões e dependências transitivas, prever centenas de MB em disco. Conferir compatibilidade antes da instalação. Usar Chrome existente. Adiar Drei, GSAP, Zustand e otimizadores extras até haver necessidade.
3. Opcional e separado — WebKit do Playwright para comparação entre motores. Download e cache adicionais de tamanho dependente da versão. Não equivale a Safari em iPhone. Não baixar outros navegadores automaticamente.
4. Preparar conceitos em retrato e paisagem apenas após autorização da Etapa 1. Confirmar uso de geração de imagens antes de consumir créditos. Pausar para aprovação visual antes de modelar a prova. Nenhum serviço pago autorizado.

## Proposta visual para avaliação futura

**A — Janela no patamar, recomendada.** A porta do terraço enquadra um corrimão de aço escovado. A luz azul da cidade entra pela janela alta e recorta os degraus de concreto claro. Uma luminária quente marca a chegada. A janela ajuda a perceber a mudança de altura. Retomar esses materiais na base do prédio, sem revelar a história.

**B — Escada interna fechada.** Granilite cinza, paredes claras, corrimão de metal pintado e uma faixa de luz quente na porta inferior. O corrimão conduz o olhar na curva. Testar se há contraste suficiente para distinguir os degraus sem a janela.

Apresentar paleta, câmera, camadas, acesso à escada, embrulho e chave em duas composições. No retrato alinhar presente, porta e início do corrimão em profundidade. No desktop ampliar a cidade e deslocar a porta para a lateral, mantendo o presente central. Nenhuma cor ou composição aprovada.

## Prova proposta após os respectivos aceites

1. Criar fundação local e apresentar conceitos. Se a geração estiver indisponível, fornecer prompts com perspectiva e luz comuns, solicitar referências autorizadas ou imagens do responsável em 1080×1920 e 1920×1080, sem textos ou marcas. Aguardar aprovação.
2. Após aprovação visual, modelar apenas terraço → 4º em Blender. Criar degraus, patamar, corrimão e porta em escala coerente. Usar câmera em primeira pessoa em trajetória suave, horizonte estável e leve inclinação para os degraus. Aproximação entre 0 e 0,4 s, descida e curva até 2,3 s, chegada até 3 s. Casar os quadros inicial e final pela porta. Testar primeiro quadros-chave e prévia de baixa resolução em EEVEE. Se o movimento parecer acelerado, encurtar o trecho visível e revisar a curva. Se houver limitação de modelagem, propor maquete simplificada para validar câmera e pedir aprovação ou modelo autorizado antes de prosseguir.
3. Renderizar até 90 quadros a 30 fps por enquadramento. Comprimir em MP4 H.264 sem áudio, preparar poster da descida e medir com ffprobe. Carregar apenas a variante adequada. Manter fontes de produção separadas da entrega web.
4. Prototipar GLB com caixa, tampa, laço e chave separados, iluminação compatível e sombra de contato. Three.js/Fiber ativo apenas no presente. Abrir uma vez por toque, mouse ou teclado. Propor liberar a primeira descida ao revelar a chave simbólica. Sem WebGL, usar imagens fechada e aberta com ação acessível.
5. Integrar em cena local com chegada de teste claramente provisória. Preparar destino e vídeo inline antes da partida, informar espera, bloquear cliques repetidos e salvar origem, destino e abertura em localStorage versionado. Concluir uma vez, recuperar recarga sem saltar andares e suportar storage indisponível. Em erro, travamento ou movimento reduzido, mostrar imagem da descida e seguir sem bloquear.
6. Testar 360×800, 390×844, 430×932, 1366×768 e 1920×1080. Verificar recortes, continuidade, conforto, foco, contraste, áreas de toque próximas de 44×44 CSS px, redimensionamento, recarga e falhas. Executar npm run build, typecheck, lint, test e test:e2e pelos respectivos scripts. Medir duração máxima de 3 s e espera separadamente, bytes iniciais, peso por clipe e FPS. Metas negociáveis de 3 MB iniciais e 2 MB por variante, 60 FPS ideal e 30 desejável para interação. Entregar preview local, capturas, métricas e limitações. Parar. Testes físicos de Safari iOS e Chrome Android na homologação.

Sem preview, benchmark, build ou testes de aplicação nesta etapa. Se a descida não convencer, revisar a prova antes de qualquer outra conexão. As quatro descidas restantes, os ambientes finais, a personalização e a implantação permanecem fora do escopo.

















## 29/12/2026 — Revisão do 3º andar · aguardando aprovação visual

Após o closet, o responsável pediu nova MD3 na sala A4 e confirmou “(tira print)” abaixo da aposta e a escolha entre descer e seguir jogando. Galeria estática com 7 cenas em desktop e celular. A propõe papel e carimbo, B propõe lousa e giz. As duas usam stickers enviados. Proposta de regra para aprovação — duas vitórias encerram a aposta, empates contam apenas no acumulado, jogo livre preserva o placar. Prever animação simultânea das duas mãos em cada rodada, inclusive no jogo livre.

Conferência visual com Chrome via Playwright em 360×800, 390×844, 430×932, 1366×768 e 1920×1080. Capturas em 390 e 1366. Galeria via npm run dev em /docs/apartamento/md3/ com 14 imagens carregadas. Apenas documentação, sem alterações no jogo ou testes de interação. Aguardar escolha antes do protótipo.

## Revisão da MD3 — papel escolhido

O responsável escolheu papel, pediu mãos originais sem nomes embaixo, contrato formal sem aviso e correção do recorte do L. Galeria revisada com 5 cenas em duas larguras. Conferidas as 10 imagens no Chrome e os limites das telas nas cinco dimensões previstas. Aguardar aprovação antes do teste interativo, que deverá ajustar a animação dos punhos e dedos em todas as rodadas sem alterar os desenhos.

## MD3 — teste interativo isolado, aguardando aprovação para integrar

Mockups em papel aprovados pelo responsável. Com npm run dev, abrir /docs/apartamento/md3/teste.html. Entrada em src/scenes/NerdApartment/preview.tsx, estilo em preview.css, regras em series.ts e textos em src/config/md3.ts. Reutiliza hand.ts e game.ts. Os dois punhos fazem três movimentos, revelam os gestos após 1080 ms e assentam em 310 ms. A preferência por movimento reduzido elimina a contagem animada. A primeira pessoa a vencer duas rodadas encerra a aposta. Placar da prévia em sessionStorage independente do site. Descer reproduz o vídeo do 2º andar e encerra a demonstração com retorno ou reinício. O jogo principal permanece inalterado.

npm run typecheck, npm run lint, npm run build e npm test passaram (52 testes). Build do site com aviso de tamanho de chunk, prévia servida separadamente pelo Vite. Playwright local em Chrome e WebKit (360×800, 390×844, 430×932, 1366×768 e 1920×1080) validou toque ou mouse, bloqueio de clique repetido, animações, empates, vitória, derrota, recarga e jogo livre com adversário controlado para repetir os cenários. Descida em Chrome e fluxo por teclado em Chrome. Sem teste físico ou Safari real. Aguardando aceite do teste.

## MD3 — correção da sequência na prévia

Após relato de cortes, a preferência de movimento reduzido mantém o ciclo de três batidas (1,2 s), a revelação e a acomodação dos punhos (330 ms), o papel e o sticker, com menor deslocamento. A revelação aguarda as duas animações terminarem. Substitui o comportamento de pular a contagem descrito acima. Sem alteração no sistema ou no andar integrado. Aguardando revisão.

tests/md3-preview.spec.ts passou no Brave, Chrome e WebKit com movimento reduzido emulado. Fluxos em cinco resoluções repetidos no Chrome e WebKit. Lint, build com TypeScript e 52 testes unitários passaram. Nenhum asset novo.

## Sala A4 — dois estudos estáticos no Blender

A pedido do responsável, apenas duas propostas de mãos com toon shading. Comparação em /docs/apartamento/maos/ com Tesoura e Spock. A usa quatro tons e linha fina. B usa três tons, proporções mais largas e linha marcada. PNGs renderizados no Blender local e conferidos em composição sobre a sala. Poses estáticas sem rig. Aguardar escolha antes de animar. Prévia e jogo preservados.

## Sala A4 — última prévia 2D integrada

O responsável descartou ambas as propostas 3D e autorizou integrar a prévia 2D corrigida. Apartment.tsx e apartment.css são compartilhados entre a prévia e o site. main.tsx usa series.ts para persistir MD3 e placar em paraela:placar:v1. Quem tinha pontuação antiga inicia a MD3 com o acumulado preservado. A prévia continua isolada em sessionStorage. Sair do resultado leva ao tarot e libera jogo livre no retorno. Reiniciar a experiência apaga a série.

npm run typecheck, npm run lint, npm run build (aviso de chunk acima de 500 kB) e npm test (52) passaram. Playwright local via Vite em localhost:5173 com 16 casos da Sala A4 em Chrome e WebKit, 2 jornadas completas no Chrome (390×844 e 1366×768), revisitação e reinício em 360×800. Conferida também a saída do resultado ao tarot no Chrome. Sem teste em celular físico. Aguardando aprovação do 3º andar.

## 31/12/2026 — Tarot, revisão visual

Mesa voltada à visitante, mãos do lado oposto e proposta de entrada gradual pelas cortinas. Galeria estática em docs/tarot/revisao/index.html conferida no Chrome. Cinco trios em tiragens.md, com ajustes gramaticais. Aguardar escolha antes de animar ou trocar os textos no site.

## Tarot · teste Sol de Tinta

O responsável escolheu A e autorizou a prévia com abertura de cortinas. Abrir /docs/tarot/revisao/teste.html com npm run dev. Abertura de 3,55 s, embaralhamento automático, sete posições, revelação após três escolhas e mensagens de tiragens.md em avaliação. Estado separado em sessionStorage. A saída encerra a prévia. A aproximação move a ilustração como um todo. Chrome e WebKit em 360×800, 390×844, 430×932, 1366×768 e 1920×1080. Chrome também validou seis tiragens, recarga parcial, teclado e o ajuste final de luz e aproximação. Sem alteração no jogo principal. Aguardar aprovação antes de integrar.

Cortinas de Sol de Tinta redesenhadas em 2D a pedido do responsável. Mesma abertura de 3,55 s. Chrome e WebKit validaram abertura, leque, seleção, revelação e nova tiragem em cinco resoluções. Prévia ainda separada do site.

Sol de Tinta — [novo estudo horizontal](tarot/revisao/sol-desktop.png) com mesa até as cortinas. Aguardando aprovação. Revisar anatomia da mão à esquerda antes de integrar. Celular e prévia interativa preservados.

Sol de Tinta horizontal aprovado para teste em docs/tarot/revisao/teste.html. A cena usa o novo enquadramento a partir de 768 px e proporção de 6:5. Abaixo disso mantém a composição anterior. Chrome e WebKit em 360×800, 390×844, 430×932, 1366×768 e 1920×1080 passaram por abertura, embaralhamento, escolha, revelação, mensagem e nova tiragem. O site principal aguarda aprovação.

## 31/12/2026 · Sol de Tinta integrado ao 2º andar

O responsável aprovou a integração após conferir a revisão horizontal. Tarot.tsx, table.ts, sol.css e horizontal.css reproduzem as cortinas e a mesa da prévia. As cinco leituras e as memórias estão em src/config/tarot-trios.ts. Os novos identificadores iniciam um ciclo próprio ao encontrar tiragens provisórias da edição anterior. O histórico da prévia isolada permanece separado. [Celular](tarot/revisao/integrado-390.png) · [Desktop](tarot/revisao/integrado-1366.png) · [Mensagem no Brave](tarot/revisao/brave-read.jpg).

Passaram npm run typecheck, npm run lint, npm test (53), npm run build (aviso de chunk acima de 500 kB), 10 testes Playwright do tarot com Chrome e WebKit em cinco resoluções e duas jornadas completas em Chrome. Brave local com build de produção, toque emulado, reembaralhamento e mudança de orientação durante a seleção. Sem teste em telefone físico ou Safari real. Aguardando aprovação do andar. Sem publicação.

## 31/12/2026 · Sala musical em revisão

Tarot aprovado. Quatro mockups estáticos em docs/musica/revisao/index.html. Cada proposta apresenta desktop e celular antes e depois da primeira escolha. Na próxima prévia, entrada por fade, dica dispensada no primeiro toque, deslocamento e rotação visual do vinil, braço e aviso de Spotify. Configuração de links ainda vazia. Aguardar escolha do responsável antes do teste interativo.

### Prata e sálvia · teste interativo

Aprovada a proposta A para teste isolado. Com npm run dev, acessar /docs/musica/revisao/teste.html. O parâmetro ?movimento=1 permite conferir a animação completa mesmo com movimento reduzido. Fade, dica persistida após a primeira escolha, troca dos vinis, giro, braço e modal com destaque vermelho só no aviso. Grafia “sportify” mantida conforme solicitação. Links pendentes em src/config/playlists.ts. Descer apenas sinaliza o fim do teste.

Brave e WebKit via Playwright em 360×800, 390×844, 430×932, 844×390, 1366×768 e 1920×1080. Verificados escolha, troca, giro em movimento normal, movimento reduzido em 360, teclado, toque emulado, aviso de link ausente, retorno, saída e persistência da dica após recarregar. Sem teste em aparelho físico. Typecheck, lint, 53 testes e build do site passaram com aviso de chunk do presente acima de 500 kB. A prévia fica fora do build. Aguardando aprovação para integração.

Revisão da prévia Prata e sálvia a pedido do responsável. Textos das duas playlists e aviso corrigidos, incluindo a grafia de Spotify. Fade de entrada ampliado de 0,75 s para 2 s com aceleração e desaceleração suaves. Brave em 390×844 e 1366×768 com movimento completo confirmou duração e ambos os textos sem cortes. Capturas atualizadas. Integração pendente.

## 31/12/2026 · Sala musical integrada

Integração de Prata e sálvia aprovada pelo responsável. MusicRoom.tsx, turntable.ts e music.css reproduzem o teste no 1º andar, incluindo fade de 2 s, dica dispensada até reiniciar, animação de troca e retorno à playlist aberta após recarregar. O aviso é contextual após o térreo. Textos, capas e URLs ficam em src/config/playlists.ts. As duas URLs continuam vazias. O botão informa a pendência sem abrir link externo.

npm run typecheck, npm run lint, npm test (53) e npm run build passaram. Persiste aviso do pacote do presente acima de 500 kB. Playwright validou os dois discos em Chrome e WebKit nas seis dimensões da prévia. O teste de links interceptados falhou inicialmente no WebKit. Após aguardar a remoção do diálogo e o retorno do foco, a nova execução passou nos oito casos de links, revisitação, reinício e jornadas completas em 390×844 e 1366×768 nos dois navegadores. Brave com build local, toque emulado, entrada pelo tarot, giro, rotação da tela durante a transferência, troca e descida ao térreo passaram. Sem teste em aparelho físico ou Safari real. Capturas em docs/musica/integrada-*.png. Aguardando avaliação da integração. Sem publicação.

### Correção de movimento na sala musical

O Brave local reportou movimento reduzido e a versão integrada ignorava ?movimento=1. MusicRoom.tsx passou a controlar a animação de turntable.ts e music.css com o mesmo modo. Em localhost, 127.0.0.1 e [::1] o padrão é completo. Fora desses endereços o padrão segue o sistema. ?movimento=1 ativa a sequência, ?movimento=0 reduz e ?movimento=auto segue o sistema. A mudança vale apenas para a sala musical.

Brave local com preferência nativa confirmou entrada de 2 s, transferência, braço e rotação de ambos os vinis durante o aviso. Seis casos Playwright em Chrome e WebKit passaram, incluindo regressão com movimento reduzido no sistema. Typecheck, lint, 53 testes e build passaram com o aviso conhecido do pacote do presente. Sem novos assets ou publicação.

## 31/12/2026 · Térreo em revisão

Quatro propostas animadas em docs/terreo/revisao/index.html. Com npm run dev, abrir /docs/terreo/revisao/. O responsável pediu para retirar a frase sobre a primeira conversa e priorizar os confetes, balões ascendentes, abertura e leitura gradual. Os estudos omitem a frase e usam os parágrafos provisórios. Capturas no Chrome em 1366×768 e 390×844. No Brave, verificados o vídeo de abertura, a revelação progressiva e o movimento da celebração nas quatro propostas. Aguardando a escolha antes do teste interativo. O térreo integrado permanece inalterado.

## 31/12/2026 · Lacre de Ouro

Proposta A escolhida para o teste isolado em /docs/terreo/revisao/teste.html com npm run dev. Toque no envelope, abertura pelo vídeo com alternativa WebP, desdobramento da folha, leitura gradual, Mostrar tudo e celebração única. Fechar e reler preserva a leitura durante o teste. Repetir teste reinicia a sequência sem afetar o site. A prévia local usa movimento completo por padrão, ?movimento=auto acompanha o sistema e ?movimento=0 mostra a versão reduzida.

Brave e WebKit via Playwright em 360×800, 390×844, 430×932, 844×390, 1366×768 e 1920×1080. Doze casos passaram, incluindo toque emulado, teclado, releitura, falha forçada de MP4, movimento reduzido e repetição. Sem aparelho físico. Typecheck, lint, 53 testes e build do projeto passaram com o aviso conhecido do pacote do presente. O teste isolado não faz parte do build. Texto da carta provisório. Aguardando aprovação para integrar.

## 31/12/2026 · Lacre de Ouro integrado

O responsável aprovou a integração do teste A. GroundFloor.tsx, ground.css e confetti.ts agora apresentam o envelope sem a frase de chegada, papel com dobra e lacre, palavras graduais e celebração única atrás da carta. Mostrar tudo conclui a leitura. O botão de repetir da prévia foi substituído por Rever os andares. Fechar e reler ou recarregar após o final não repete a celebração. src/useSceneMotion.ts compartilha a preferência de movimento com a sala musical. Em localhost, a sequência completa é padrão. Em produção, o padrão respeita o sistema.

Passaram npm run typecheck, npm run lint, npm test (53) e npm run build, com o aviso conhecido do pacote do presente acima de 500 kB. Playwright, 14 casos aprovados. Térreo em 360×800, 390×844, 430×932, 1366×768 e 1920×1080, mais jornadas completas de celular e desktop no Chrome e WebKit. Brave com build local, toque emulado, giro de tela, abertura MP4, falha simulada do vídeo com alternativa WebP, leitura antecipada, recarga, releitura e percurso do tarot até o térreo. Sem telefone físico ou Safari real. O texto em src/config/birthday-letter.ts continua provisório. Sem publicação. Aguardando avaliação do responsável.

## 01/01/2027 · Closet da Polly em 2D

O responsável confirmou o rabo de cavalo alto, a porta rosa sem quarto seletor, os óculos rosa e a estrela de cabelo, com uma frase para cada uma das 18 combinações. Vídeo anexado de 43,2 s analisado por quadros, especialmente de 33 a 35 s. Quatro propostas estáticas em /docs/closet/retro/ com tutorial, escolha e resultado. As botas acompanham a parte de baixo por proposta de design. As falas permanecem provisórias. Aguardando escolha para teste interativo. Sem mudança no andar integrado.

Closet · revisão Flash. As quatro propostas anteriores foram rejeitadas. O responsável pediu fidelidade ao jogo dos anexos e correção da origem do balão. Galeria estática em docs/closet/flash com tutorial, seleção, abertura e fala final em desktop e celular. Sem integração. Aguardando aprovação.

Closet Flash · Revisão da figura. Nova base com regata e short brancos e 18 figuras completas em docs/closet/flash/looks/. Mockups de celular e desktop atualizados. Chrome carregou os 19 PNGs de 504 × 1200, com hashes distintos. Aguardando aprovação antes do teste interativo.

## 01/01/2027 · Cabine Flash interativa

Base e 18 imagens aprovadas para teste isolado em /docs/closet/flash/teste.html. Fade, tutorial, setas e seleção por toque, porta em duas folhas, avanço, balão numerado após a saída, retorno à base e escada para o terceiro andar. A descida encerra a prévia sem modificar a jornada. O modo padrão da prévia mostra as animações, ?movimento=0 reduz e ?movimento=auto segue o sistema.

Brave e WebKit via Playwright em 390×844, 1366×768, 430×932, 360×800, 1920×1080 e 844×390. Doze casos passaram, incluindo as 18 combinações em ambos os navegadores a 360×800, movimento completo nos dois primeiros tamanhos, interação por teclado, toque emulado, reinício e saída. Sem aparelho físico. Falas provisórias. Aguardando aprovação para integração.

## 01/01/2027 · Closet da Polly integrado ao quarto andar

O responsável autorizou a integração e a criação das falas. A cabine aprovada substitui o closet de arraste. Cada uma das 18 combinações tem uma imagem completa e uma fala em src/config/closet.ts. O balão aparece após a saída. Jogar novamente reinicia as escolhas e Descer leva ao terceiro andar mesmo sem montar um look. A prévia isolada usa as mesmas falas.

npm.cmd run typecheck, npm.cmd run lint, npm.cmd test (53 testes) e npm.cmd run build concluídos. O Vite mantém o aviso de tamanho do módulo do presente. Brave com a build de produção e toque emulado passou por seleção, rotação durante a abertura, fala, reinício e descida. Sem teste em aparelho físico ou publicação.

Playwright passou nos 20 casos selecionados em Chrome e WebKit, incluindo as 18 falas a 360×800, cinco outros tamanhos de tela, falha do fundo, revisitação e as cinco descidas. Capturas em docs/closet/flash/integrado-*.png. Aguardando avaliação.

## Abertura do presente · prévias para aprovação

Em docs/presente/index.html, A abre lateralmente e inclina a bandeja em 3,1 s. B abre para trás com a chave na tampa em 2,6 s. Chrome em 390×844 e 1366×768, capturas intermediárias, finais e teste de repetição. Sem integração. Aguardando escolha.

## 01/01/2027 · Bandeja aprovada e integrada

A tampa abre para o lado e a chave permanece presa à bandeja durante os 3,1 s. A versão sem WebGL acompanha o movimento. Removidos estudos substituídos, ativos duplicados e o antigo closet de arraste. O responsável autorizou o commit e o push incluindo a edição provisória da carta.

Passaram typecheck, lint, build, 53 testes unitários e 12 casos de Playwright selecionados entre Chrome e WebKit. O teste de foco na chegada foi atualizado para o botão Jogar. O Vite alerta sobre o tamanho do módulo 3D (629 kB). Sem teste em celular físico.

01/01/2027 · Playlists e revisitação. Endereços diretos do Spotify por ID, sem parâmetros de compartilhamento. Capas recebidas aplicadas na ordem solicitada. Sala A4 com Anton local e menu no cabeçalho. Posição ajustada no tarot. Typecheck, lint, build, 53 testes unitários e 6 casos em Chrome e WebKit aprovados. Conferência no Brave desktop em seis tamanhos. Navegação ao Spotify interceptada nos testes. Sem Android físico ou validação de acesso da destinatária.
