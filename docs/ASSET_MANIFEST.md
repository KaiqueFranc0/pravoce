# Manifesto de recursos

## Etapa 7 — Térreo integrado

Estudo 2 aprovado. Os seis arquivos de public/assets/ground-floor correspondem aos dois JPG do estudo 1 e aos MP4 e WebP do estudo 2, nas dimensões e tamanhos abaixo. Apenas a orientação em uso é requisitada. A versão animada em WebP cobre falhas de vídeo. A carta e as partículas são renderizadas pelo navegador em src/scenes/GroundFloor. Capturas integrado-*.png em docs/terreo para avaliação. Textos provisórios em src/config/birthday-letter.ts. Sem geração adicional.

## Etapa 7 — Térreo, estudo 2

[abertura.py](terreo/abertura.py) usa a cena original do estudo 1 em Blender, com rotação da aba e deslocamento do papel. FFmpeg local, sem áudio. 65 quadros a 30 fps no MP4 e alternativa WebP a 20 fps. Recursos em docs/terreo pendentes de aceite.

| Orientação | Tamanho | MP4 em bytes | WebP em bytes |
| --- | --- | --- | --- |
| celular | 540×1168 | 380977 | 403804 |
| desktop | 1366×768 | 575594 | 527970 |

Confetes e animações de leitura originais em movimento.js.

## Etapa 7 — Térreo, estudo 1

[Estudo local](terreo/estudo.py) em Blender 4.5.18 com a escada original de tools/blender/build.py e mobiliário, envelope e lacre modelados para avaliação. Materiais e luzes do projeto. [celular.jpg](terreo/celular.jpg) 540×1168, 211463 bytes. [desktop.jpg](terreo/desktop.jpg) 1366×768, 349435 bytes. Carta de teste em HTML e CSS. Capturas de revisão em docs/terreo. Aprovação pendente.

## Etapa 6 — Sala Musical integrada

Prévia M2 e integração aprovadas. Em public/assets/music-room, fundos convertidos localmente com FFmpeg a partir dos estudos autorizados abaixo. celular.webp (852×1847, 164114 bytes) e desktop.webp (1672×941, 226654 bytes). As capas lado-a.svg e lado-b.svg são cópias dos vetores provisórios. Os vinis e controles usam CSS e SVG em src/scenes/MusicRoom. As capturas integrada-*.png em docs/musica são apenas registros de avaliação.

## Etapa 6 — Sala Musical M2

[Estudo visual](musica/CONCEITO.md) em docs/musica, aprovado. Fundos gerados nas duas chamadas autorizadas ao ImageGen, sujeitos aos termos do plano. O segundo usa a composição do primeiro como referência. A vitrola, o móvel e a iluminação fazem parte de cada fundo. Discos e controles desenhados em CSS e SVG no estudo. Nenhum áudio, imagem ou link obtido do Spotify.

| Arquivo | Finalidade | Origem | Dimensões | Bytes |
| --- | --- | --- | --- | --- |
| [celular.png](musica/celular.png) | Sala vertical | ImageGen | 852×1847 | 2031248 |
| [desktop.png](musica/desktop.png) | Sala horizontal | ImageGen | 1672×941 | 2146189 |
| [lado-a.svg](musica/lado-a.svg) | Capa provisória de Nas suas notas | Vetor original | 600×600 | 2257 |
| [lado-b.svg](musica/lado-b.svg) | Capa provisória de Pensei em você | Vetor original | 600×600 | 2396 |

As capturas PNG da sala, dos dois detalhes e do aviso são registros de revisão. Antes de publicar, registrar a origem e a autorização das capas definitivas.

## Etapa 5 — Tarot integrado

Prévia T4 e integração aprovadas. Em public/assets/tarot, fundos convertidos com FFmpeg dos PNG descritos abaixo. mobile.webp (852×1846, 354718 bytes) e desktop.webp (1672×941, 291474 bytes). O verso.svg e as 15 faces de cartas/ são cópias dos arquivos documentados abaixo, com 1436258 bytes no conjunto das faces. A jornada solicita o fundo da orientação atual e as três gravuras reservadas. Enquadramento e pergaminho em src/scenes/Tarot.

## Etapa 5 — Mesa de Tarot T3

T3 preserva os arquivos de T2. A mesa e a comparação usam [face.js](tarot/face.js) e [face.css](tarot/face.css) para enquadrar cada gravura pela borda impressa. [Captura das 15 cartas](tarot/gravuras.png). Nenhuma geração adicional.

Recursos de estudo em docs/tarot, pendentes de aprovação. Fundos gerados com ImageGen nas duas gerações autorizadas, sujeitos aos termos do plano. Verso original em SVG. Pergaminho em HTML e CSS no index.html. As capturas de revisão não integram a jornada.

As faces são da edição Rider-Waite-Smith Roses & Lilies de 1909, ilustrada por Pamela Colman Smith, com indicação de domínio público nas fichas. A Imperatriz veio do Commons e as demais faces do [Tarot Museum](https://waitesmith.org/decks/rider-roses-lilies-deck-1909/). [Pesquisa](tarot/CONCEITO.md).

| Arquivo | Origem | Dimensões | Bytes |
| --- | --- | --- | --- |
| mobile.png | ImageGen | 852×1846 | 2995366 |
| desktop.png | ImageGen | 1672×941 | 2702029 |
| verso.svg | Desenho próprio | 180×310 vetorial | 2045 |
| [17.jpg](tarot/cartas/17.jpg) | [Ficha](https://commons.wikimedia.org/wiki/File:RWS1909_-_17_Star.jpeg) · [Fonte](https://waitesmith.org/media/2026/11/ws-rl1909-trumps-17-star.jpg) | 302×483 | 82590 |
| [18.jpg](tarot/cartas/18.jpg) | [Ficha](https://commons.wikimedia.org/wiki/File:RWS1909_-_18_Moon.jpeg) · [Fonte](https://waitesmith.org/media/2026/11/ws-rl1909-trumps-18-moon.jpg) | 278×507 | 85083 |
| [19.jpg](tarot/cartas/19.jpg) | [Ficha](https://commons.wikimedia.org/wiki/File:RWS1909_-_19_Sun.jpeg) · [Fonte](https://waitesmith.org/media/2026/11/ws-rl1909-trumps-19-sun.jpg) | 302×507 | 93877 |
| [0.jpg](tarot/cartas/0.jpg) | [Ficha](https://commons.wikimedia.org/wiki/File:RWS1909_-_00_Fool.jpeg) · [Fonte](https://waitesmith.org/media/2026/11/ws-rl1909-trumps-00-fool.jpg) | 271×468 | 66421 |
| [1.jpg](tarot/cartas/1.jpg) | [Ficha](https://commons.wikimedia.org/wiki/File:RWS1909_-_01_Magician.jpeg) · [Fonte](https://waitesmith.org/media/2026/11/ws-rl1909-trumps-01-magician.jpg) | 309×468 | 73203 |
| [7.jpg](tarot/cartas/7.jpg) | [Ficha](https://commons.wikimedia.org/wiki/File:RWS1909_-_07_Chariot.jpeg) · [Fonte](https://waitesmith.org/media/2026/11/ws-rl1909-trumps-07-chariot.jpg) | 311×496 | 84764 |
| [2.jpg](tarot/cartas/2.jpg) | [Ficha](https://commons.wikimedia.org/wiki/File:RWS1909_-_02_High_Priestess.jpeg) · [Fonte](https://waitesmith.org/media/2026/11/ws-rl1909-trumps-02-high-priestess.jpg) | 271×493 | 81567 |
| [9.jpg](tarot/cartas/9.jpg) | [Ficha](https://commons.wikimedia.org/wiki/File:RWS1909_-_09_Hermit.jpeg) · [Fonte](https://waitesmith.org/media/2026/11/ws-rl1909-trumps-09-hermit.jpg) | 300×481 | 69277 |
| [14.jpg](tarot/cartas/14.jpg) | [Ficha](https://commons.wikimedia.org/wiki/File:RWS1909_-_14_Temperance.jpeg) · [Fonte](https://waitesmith.org/media/2026/11/ws-rl1909-trumps-14-temperance.jpg) | 282×505 | 92181 |
| [8.jpg](tarot/cartas/8.jpg) | [Ficha](https://commons.wikimedia.org/wiki/File:RWS1909_-_08_Strength.jpeg) · [Fonte](https://waitesmith.org/media/2026/11/ws-rl1909-trumps-08-strength.jpg) | 280×481 | 66194 |
| [11.jpg](tarot/cartas/11.jpg) | [Ficha](https://commons.wikimedia.org/wiki/File:RWS1909_-_11_Justice.jpeg) · [Fonte](https://waitesmith.org/media/2026/11/ws-rl1909-trumps-11-justice.jpg) | 300×509 | 85438 |
| [3.jpg](tarot/cartas/3.jpg) | [Ficha](https://commons.wikimedia.org/wiki/File:RWS1909_-_03_Empress.jpeg) · [Fonte](https://commons.wikimedia.org/wiki/File:RWS1909_-_03_Empress.jpeg) | 860×1455 | 298148 |
| [10.jpg](tarot/cartas/10.jpg) | [Ficha](https://commons.wikimedia.org/wiki/File:RWS1909_-_10_Wheel_of_Fortune.jpeg) · [Fonte](https://waitesmith.org/media/2026/11/ws-rl1909-trumps-10-wheel-of-fortune.jpg) | 280×509 | 85443 |
| [20.jpg](tarot/cartas/20.jpg) | [Ficha](https://commons.wikimedia.org/wiki/File:RWS1909_-_20_Judgement.jpeg) · [Fonte](https://waitesmith.org/media/2026/11/ws-rl1909-trumps-20-judgement.jpg) | 284×484 | 82892 |
| [21.jpg](tarot/cartas/21.jpg) | [Ficha](https://commons.wikimedia.org/wiki/File:RWS1909_-_21_World.jpeg) · [Fonte](https://waitesmith.org/media/2026/11/ws-rl1909-trumps-21-world.jpg) | 296×484 | 89180 |

## Etapa 4 — Apartamento integrado

| Arquivo | Cena | Finalidade | Origem | Licença e edição | Versão | Dimensões | Bytes | Aceite |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [sala.webp](../public/assets/nerd-apartment/sala.webp) | 3º andar | Fundo aprovado para avaliação local | Imagem enviada pelo responsável | FFmpeg WebP Q91, autorização para publicação não verificada | A4 | 1920×1080 | 569.998 | Integrado localmente |
| [Mãos](../src/scenes/NerdApartment/hand.ts) e [cartas](../src/scenes/NerdApartment/icons.tsx) | 3º andar | Gestos e seleção | Vetores originais do estudo aprovado | Conversão local para TypeScript | A4 | 150×220 e 48×48 | Incluídos no JS | Integrados |
| [sala-referencia.jpg](apartamento/sala-referencia.jpg) | Sala | Fundo da prévia | the-big-bang-theory-living-room.jpg enviado pelo responsável | Cópia local intacta para estudo, enquadramento no navegador. Direitos de publicação não verificados | A3 | 1920×1080 | 1.666.280 | Composição aprovada |
| [estudo.css](apartamento/estudo.css) | Sala | Composição responsiva | CSS local | Estudo | A3 | Responsivo | 2.397 | Aprovado |
| [estudo.js](apartamento/estudo.js) | Sala | Mãos e animações | SVG original, pose Lagarto conforme a captura enviada | Ensaio local | A2.1 / A3 | 150×220 por mão | 5.957 | Aprovado |
| [sala.js](apartamento/sala.js) | Sala | Quadro e sofá | Canvas local | Fora da prévia atual | A2 | 1200×900 | 2.595 | Substituído |
| [mobile.png](apartamento/mobile.png) | Sala | Composição retrato | ImageGen com a foto fornecida | Estudo interno com estampa de terceiros | A1 | 898×1752 | 2.308.666 | Recusado |
| [desktop.png](apartamento/desktop.png) | Sala | Composição paisagem | ImageGen com estudo retrato e foto fornecida | Estudo interno com estampa de terceiros | A1 | 1672×941 | 2.436.728 | Recusado |

## Etapa 3 — Closet integrado

| Arquivo | Cena | Finalidade | Origem | Licença e edição | Versão | Dimensões | Bytes | Aceite |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [closet.webp](../public/assets/dollhouse/closet.webp) | 4º andar | Armário, boneca e cinco peças nos ganchos | base.png aprovado | Conversão local FFmpeg WebP Q94 | E4 | 1876×838 | 194.898 | Integrado |
| [jacket.webp](../public/assets/dollhouse/jacket.webp) | 4º andar | Jaqueta com transparência | jaqueta.png aprovada | Redução Lanczos e conversão local FFmpeg WebP Q93 | E4 | 572×440 | 46.688 | Integrado |
| [Blusas vestidas](../src/scenes/Dollhouse/fitted-tops.ts) | Closet | Versões para o corpo da blusa de babados e da camiseta de estrela | SVG original desenhado em código com base na boneca C2 | Uso local, sem novas gerações | E3 | 100×96 unidades, escaláveis | 4.557 | Aprovado |
| [Contornos](../src/config/doll-clothes.ts) e [camadas CSS](../src/scenes/Dollhouse/closet.css) | Closet | Blusa turquesa, camiseta amarela, saia lilás, short azul e saia rosa | Regiões de closet.webp no navegador | Mesma origem E1, sem novos arquivos de imagem | E2 | 147×106, 145×121, 166×103, 149×110 e 187×125 | 0 bytes adicionais de imagens | Encaixe das duas blusas recusado e substituído em E3 |
| [base.png](closet/base.png) | Closet | Armário e boneca sem jaqueta | ImageGen a partir de C2 | Estudo interno com gancho livre | E1 | 1876×838 | 1.870.640 | Aprovado |
| [jaqueta.png](closet/jaqueta.png) | Closet | Peça transparente | ImageGen a partir de C2 | Estudo interno com ajuste de gola e mangas em CSS | E1 | 1430×1100 | 1.046.064 | Encaixe aprovado |
| [closet-v2.png](closet/closet-v2.png) | Closet | Armário dobrável, retrato e paisagem | ImageGen com as duas fotos enviadas pelo responsável | Estudo interno | C2 | 1876×838 | 1.976.429 | Conceito aprovado |
| [mobile.png](closet/mobile.png) | Closet | Mockup retrato | ImageGen integrado | Estudo original interno | C1 | 851×1848 | 2.321.445 | Recusado |
| [desktop.png](closet/desktop.png) | Closet | Mockup paisagem | ImageGen integrado com referência mobile.png | Estudo original interno | C1 | 1672×941 | 2.470.554 | Recusado |

## Etapa 1 — Prova de conceito

Etapa 1 · Conceito A aprovado. Prova aprovada em 26/12/2026. O terraço, o presente e o primeiro trecho foram mantidos na Etapa 2 aprovada em 26/12/2026. Tamanhos em bytes. Caminhos de recursos web relativos a public/. As fontes Blender ficam em .local/render/ e usam os scripts originais de tools/blender/.

| Arquivo | Cena | Finalidade | Origem e fonte | Licença e edição | Versão | Dimensões | Tamanho | Aprovação e data |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [terraco.png](conceito-a/terraco.png) | Terraço | Presente e acesso | ImageGen integrado | Estudo original interno | A1 | 1877×838 | 2.648.782 | Conceito aprovado 26/12/2026 |
| [escada.png](conceito-a/escada.png) | Escada | Patamar | ImageGen com referência terraco.png | Estudo original interno | A1 | 1877×838 | 2.845.325 | Conceito aprovado 26/12/2026 |
| roof.blend | Terraço | Maquete de teste | Blender e cidade de terraco.png | Interno | P1 | Duas câmeras por quadros-chave | 1.736.588 | Prova aprovada 26/12/2026 |
| stairs.blend | Escada | Maquete e câmera | Blender e cidade de terraco.png | Interno | P1 | 1536×1152, 90 quadros | 2.416.609 | Prova aprovada 26/12/2026 |
| gift.blend | Presente | Fonte do modelo | Blender | Original | P1 | 3D | 937.792 | Prova aprovada 26/12/2026 |
| models/gift.glb | Presente | Caixa, tampa, laço e chave | gift.blend | Original | P1 | 3D | 689.220 | Prova aprovada 26/12/2026 |
| assets/rooftop/portrait.webp | Terraço | Fundo retrato | roof.blend | Interno | P1 | 900×1920 | 135.888 | Prova aprovada 26/12/2026 |
| assets/rooftop/wide.webp | Terraço | Fundo paisagem | roof.blend | Interno | P1 | 1920×1080 | 174.222 | Prova aprovada 26/12/2026 |
| assets/rooftop/closed.webp | Terraço | Presente sem WebGL | gift.blend | Original | P1 | 860×860 | 22.140 | Prova aprovada 26/12/2026 |
| assets/rooftop/open.webp | Terraço | Chave sem WebGL | gift.blend | Original | P1 | 860×860 | 18.084 | Prova aprovada 26/12/2026 |
| assets/rooftop/opening.webp | Terraço | Abertura sem WebGL ou enquanto o GLB carrega | gift.blend e tools/blender/opening.py | Original | P3 | 688×688, 42 quadros | 469.098 | Prova aprovada 26/12/2026 |
| transitions/portrait.mp4 | Escada | Descida retrato | stairs.blend | Interno | P1 | 540×1152 | 1.253.258 | Prova aprovada 26/12/2026 |
| transitions/wide.mp4 | Escada | Descida paisagem | stairs.blend | Interno | P1 | 1280×720 | 1.946.911 | Prova aprovada 26/12/2026 |
| transitions/wide-motion.webp | Escada | Alternativa animada sem MP4 | Quadros de stairs.blend | Interno | P2 | 832×468 | 1.173.726 | Prova aprovada 26/12/2026 |
| transitions/portrait-motion.webp | Escada | Alternativa animada sem MP4 | Quadros de stairs.blend | Interno | P2 | 432×922 | 1.013.184 | Prova aprovada 26/12/2026 |
| transitions/portrait-start.webp | Escada | Início | stairs.blend | Interno | P1 | 540×1152 | 55.750 | Prova aprovada 26/12/2026 |
| transitions/portrait-steps.webp | Escada | Alternativa | stairs.blend | Interno | P1 | 540×1152 | 58.602 | Prova aprovada 26/12/2026 |
| transitions/portrait-end.webp | Escada | Chegada | stairs.blend | Interno | P1 | 540×1152 | 29.512 | Prova aprovada 26/12/2026 |
| transitions/wide-start.webp | Escada | Início | stairs.blend | Interno | P1 | 1280×720 | 89.138 | Prova aprovada 26/12/2026 |
| transitions/wide-steps.webp | Escada | Alternativa | stairs.blend | Interno | P1 | 1280×720 | 92.698 | Prova aprovada 26/12/2026 |
| transitions/wide-end.webp | Escada | Chegada | stairs.blend | Interno | P1 | 1280×720 | 38.762 | Prova aprovada 26/12/2026 |

## Etapa 2 — Descidas finais

Introdução em Georgia do sistema, com alternativa serifada. Os estudos de continuidade foram arquivados fora da distribuição web. Recursos originados da maquete local e da vista urbana do Conceito A.

| Arquivo | Cena | Finalidade | Origem | Licença | Versão | Dimensões | Bytes | Aceite |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| transitions/floors/1/portrait.mp4 | Porta 1 | Descida | stairs.blend e variants.py | Interno | E2 | 540×1152 | 1213468 | Etapa aprovada 26/12/2026 |
| transitions/floors/1/portrait-end.webp | Porta 1 | Chegada | stairs.blend e variants.py | Interno | E2 | 540×1152 | 28860 | Etapa aprovada 26/12/2026 |
| transitions/floors/1/portrait-motion.webp | Porta 1 | Alternativa animada | stairs.blend e variants.py | Interno | E2 | 432×922 | 1016036 | Etapa aprovada 26/12/2026 |
| transitions/floors/1/portrait-start.webp | Porta 1 | Início | stairs.blend e variants.py | Interno | E2 | 540×1152 | 54586 | Etapa aprovada 26/12/2026 |
| transitions/floors/1/portrait-steps.webp | Porta 1 | Alternativa estática | stairs.blend e variants.py | Interno | E2 | 540×1152 | 58006 | Etapa aprovada 26/12/2026 |
| transitions/floors/1/wide.mp4 | Porta 1 | Descida | stairs.blend e variants.py | Interno | E2 | 1280×720 | 1912350 | Etapa aprovada 26/12/2026 |
| transitions/floors/1/wide-end.webp | Porta 1 | Chegada | stairs.blend e variants.py | Interno | E2 | 1280×720 | 37932 | Etapa aprovada 26/12/2026 |
| transitions/floors/1/wide-motion.webp | Porta 1 | Alternativa animada | stairs.blend e variants.py | Interno | E2 | 832×468 | 1168448 | Etapa aprovada 26/12/2026 |
| transitions/floors/1/wide-start.webp | Porta 1 | Início | stairs.blend e variants.py | Interno | E2 | 1280×720 | 88260 | Etapa aprovada 26/12/2026 |
| transitions/floors/1/wide-steps.webp | Porta 1 | Alternativa estática | stairs.blend e variants.py | Interno | E2 | 1280×720 | 92100 | Etapa aprovada 26/12/2026 |
| transitions/floors/2/portrait.mp4 | Porta 2 | Descida | stairs.blend e variants.py | Interno | E2 | 540×1152 | 1209095 | Etapa aprovada 26/12/2026 |
| transitions/floors/2/portrait-end.webp | Porta 2 | Chegada | stairs.blend e variants.py | Interno | E2 | 540×1152 | 28640 | Etapa aprovada 26/12/2026 |
| transitions/floors/2/portrait-motion.webp | Porta 2 | Alternativa animada | stairs.blend e variants.py | Interno | E2 | 432×922 | 1016064 | Etapa aprovada 26/12/2026 |
| transitions/floors/2/portrait-start.webp | Porta 2 | Início | stairs.blend e variants.py | Interno | E2 | 540×1152 | 55776 | Etapa aprovada 26/12/2026 |
| transitions/floors/2/portrait-steps.webp | Porta 2 | Alternativa estática | stairs.blend e variants.py | Interno | E2 | 540×1152 | 58804 | Etapa aprovada 26/12/2026 |
| transitions/floors/2/wide.mp4 | Porta 2 | Descida | stairs.blend e variants.py | Interno | E2 | 1280×720 | 1917619 | Etapa aprovada 26/12/2026 |
| transitions/floors/2/wide-end.webp | Porta 2 | Chegada | stairs.blend e variants.py | Interno | E2 | 1280×720 | 37486 | Etapa aprovada 26/12/2026 |
| transitions/floors/2/wide-motion.webp | Porta 2 | Alternativa animada | stairs.blend e variants.py | Interno | E2 | 832×468 | 1177686 | Etapa aprovada 26/12/2026 |
| transitions/floors/2/wide-start.webp | Porta 2 | Início | stairs.blend e variants.py | Interno | E2 | 1280×720 | 88746 | Etapa aprovada 26/12/2026 |
| transitions/floors/2/wide-steps.webp | Porta 2 | Alternativa estática | stairs.blend e variants.py | Interno | E2 | 1280×720 | 92668 | Etapa aprovada 26/12/2026 |
| transitions/floors/3/portrait.mp4 | Porta 3 | Descida | stairs.blend e variants.py | Interno | E2 | 540×1152 | 1233560 | Etapa aprovada 26/12/2026 |
| transitions/floors/3/portrait-end.webp | Porta 3 | Chegada | stairs.blend e variants.py | Interno | E2 | 540×1152 | 31666 | Etapa aprovada 26/12/2026 |
| transitions/floors/3/portrait-motion.webp | Porta 3 | Alternativa animada | stairs.blend e variants.py | Interno | E2 | 432×922 | 1018888 | Etapa aprovada 26/12/2026 |
| transitions/floors/3/portrait-start.webp | Porta 3 | Início | stairs.blend e variants.py | Interno | E2 | 540×1152 | 56084 | Etapa aprovada 26/12/2026 |
| transitions/floors/3/portrait-steps.webp | Porta 3 | Alternativa estática | stairs.blend e variants.py | Interno | E2 | 540×1152 | 58896 | Etapa aprovada 26/12/2026 |
| transitions/floors/3/wide.mp4 | Porta 3 | Descida | stairs.blend e variants.py | Interno | E2 | 1280×720 | 1936195 | Etapa aprovada 26/12/2026 |
| transitions/floors/3/wide-end.webp | Porta 3 | Chegada | stairs.blend e variants.py | Interno | E2 | 1280×720 | 40260 | Etapa aprovada 26/12/2026 |
| transitions/floors/3/wide-motion.webp | Porta 3 | Alternativa animada | stairs.blend e variants.py | Interno | E2 | 832×468 | 1178208 | Etapa aprovada 26/12/2026 |
| transitions/floors/3/wide-start.webp | Porta 3 | Início | stairs.blend e variants.py | Interno | E2 | 1280×720 | 88750 | Etapa aprovada 26/12/2026 |
| transitions/floors/3/wide-steps.webp | Porta 3 | Alternativa estática | stairs.blend e variants.py | Interno | E2 | 1280×720 | 92556 | Etapa aprovada 26/12/2026 |
| transitions/floors/T/portrait.mp4 | Porta T | Descida | stairs.blend e variants.py | Interno | E2 | 540×1152 | 1200404 | Etapa aprovada 26/12/2026 |
| transitions/floors/T/portrait-end.webp | Porta T | Chegada | stairs.blend e variants.py | Interno | E2 | 540×1152 | 31170 | Etapa aprovada 26/12/2026 |
| transitions/floors/T/portrait-motion.webp | Porta T | Alternativa animada | stairs.blend e variants.py | Interno | E2 | 432×922 | 1032566 | Etapa aprovada 26/12/2026 |
| transitions/floors/T/portrait-start.webp | Porta T | Início | stairs.blend e variants.py | Interno | E2 | 540×1152 | 55536 | Etapa aprovada 26/12/2026 |
| transitions/floors/T/portrait-steps.webp | Porta T | Alternativa estática | stairs.blend e variants.py | Interno | E2 | 540×1152 | 58986 | Etapa aprovada 26/12/2026 |
| transitions/floors/T/wide.mp4 | Porta T | Descida | stairs.blend e variants.py | Interno | E2 | 1280×720 | 1909423 | Etapa aprovada 26/12/2026 |
| transitions/floors/T/wide-end.webp | Porta T | Chegada | stairs.blend e variants.py | Interno | E2 | 1280×720 | 40784 | Etapa aprovada 26/12/2026 |
| transitions/floors/T/wide-motion.webp | Porta T | Alternativa animada | stairs.blend e variants.py | Interno | E2 | 832×468 | 1193874 | Etapa aprovada 26/12/2026 |
| transitions/floors/T/wide-start.webp | Porta T | Início | stairs.blend e variants.py | Interno | E2 | 1280×720 | 88788 | Etapa aprovada 26/12/2026 |
| transitions/floors/T/wide-steps.webp | Porta T | Alternativa estática | stairs.blend e variants.py | Interno | E2 | 1280×720 | 93820 | Etapa aprovada 26/12/2026 |
