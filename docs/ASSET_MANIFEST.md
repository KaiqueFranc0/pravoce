# Manifesto de recursos

Na revisão integrada, os arquivos de execução atuais ficam em public/assets/dollhouse, public/assets/nerd-apartment e public/transitions. Os registros históricos abaixo incluem estudos e prévias retirados na limpeza. As mãos 2D são geradas por src/scenes/NerdApartment/hand.ts.

## 4º andar · casinha integrada em 29/12/2026

[Arte web](../public/assets/dollhouse/casinha.webp) · 1921×819, 325.884 bytes, WebP Q95 gerado localmente com FFmpeg a partir da [imagem C aprovada](closet/revisao/C-Polly.png). A boneca usa as referências fornecidas pelo responsável. A imagem reúne os dois enquadramentos. O SVG aplica o desfoque leve ao quarto e mantém o brinquedo em foco. Mangas, encaixes e letreiro em src/scenes/Dollhouse. A versão anterior do closet está no histórico do Git.

Capturas do build local no Brave em docs/closet/revisao. Em 390×844, casa-390-inicio.jpg (103.499 bytes) e casa-390-look.jpg (101.620 bytes). Em 1366×768, casa-1366-inicio.jpg (256.900 bytes) e casa-1366-look.jpg (251.447 bytes).

Casinha C v2 · 29/12/2026 · mangas.js usa vetores locais e recortes da arte aprovada. Capturas para avaliação em docs/closet/revisao, mangas-celular.jpg (1170×844, 242830 bytes) e mangas-desktop.jpg (1366×768, 254702 bytes).

## Casinha C · prévia interativa de 29/12/2026

Estudo para aprovação em docs/closet/revisao/casinha.html. Reutiliza C-Polly.png com filtro SVG de 3,2 unidades no fundo e recortes em tempo de execução. Capturas locais em 1366×768 e 390×844. casinha-1366-jacket.jpg (250922 bytes), casinha-inicio.jpg (126504 bytes), casinha-touch.jpg (123232 bytes).


29/12/2026 · Casinha C com fundo desfocado e boneca original · PNG 1920x819, 1983623 bytes. Uma geração autorizada com ImageGen a partir de C-Polly.png. Estudo estático para aprovação, sem alteração da prévia D2.

29/12/2026 · [Casinha C com Polly 3D e roupa branca](closet/revisao/C-Polly.png) · PNG 1921x819, 2043390 bytes. Uma geração autorizada com ImageGen a partir de C e D2. Estudo estático para aprovação, sem alteração da prévia D2.

## Boutique Pop · teste D2 · 29/12/2026

Estudo local em docs/closet/revisao com D2.png e camadas SVG de boutique.js. Capturas Playwright para aprovação em 1366×768 e 390×844, respectivamente. d2-1366-jacket.jpg (310122 bytes) e d2-390-shorts.jpg (128834 bytes).

## Closet · Boutique Pop com Polly

Versões e prompts · ImageGen integrado, estudo D e duas referências do responsável. Mockups estáticos de 1922×818 para aprovação. D1.png com 2.320.084 bytes e D2.png com 2.322.073 bytes.

## Closet · revisão de 29/12/2026

Estudos estáticos e prompts gerados com ImageGen integrado a partir das três referências do responsável. PNG originais, versão 1, fora do site, aguardando escolha.

| Arquivo | Dimensões | Bytes |
| --- | --- | ---: |
| Maleta | 1923×818 | 2185354 |
| Camarim | 1920×819 | 2312420 |
| Casinha | 1922×818 | 2063264 |
| Boutique | 1923×818 | 2309948 |

## Escada e porta · estudo 3 · 29/12/2026

Maquete de chegada ao quarto andar aprovada para as cinco descidas. Renderização local no Blender a partir de `tools/blender/build.py` e `gift.py`, com vão, ferragens, câmera e iluminação de `tools/blender/door.py`. A porta abre para um vão preto sem textura do andar. Sem novos recursos externos. Arquivos em `docs/escada-porta/`, fora da distribuição do site.

| Arquivos | Formato | Tamanho em bytes |
| --- | --- | ---: |
| A a D.jpg, A-cel a D-cel.jpg e montagens quadros.jpg e quadros-cel.jpg | 1280×720, 540×1152, 1600×900 e 1440×778 | 496.893 no total |
| brave-*.jpg · capturas locais de chave, porta e chegada | 390×844 e 1366×768 | 272.201 no total |
| desktop.mp4 | H.264 1280×720, 150 quadros a 30 fps | 1.889.014 |
| celular.mp4 | H.264 540×1152, 150 quadros a 30 fps | 1.377.553 |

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
| sala-referencia.jpg | Sala | Fundo da prévia | the-big-bang-theory-living-room.jpg enviado pelo responsável | Cópia local intacta para estudo, enquadramento no navegador. Direitos de publicação não verificados | A3 | 1920×1080 | 1.666.280 | Composição aprovada |
| estudo.css | Sala | Composição responsiva | CSS local | Estudo | A3 | Responsivo | 2.397 | Aprovado |
| estudo.js | Sala | Mãos e animações | SVG original, pose Lagarto conforme a captura enviada | Ensaio local | A2.1 / A3 | 150×220 por mão | 5.957 | Aprovado |
| sala.js | Sala | Quadro e sofá | Canvas local | Fora da prévia atual | A2 | 1200×900 | 2.595 | Substituído |
| mobile.png | Sala | Composição retrato | ImageGen com a foto fornecida | Estudo interno com estampa de terceiros | A1 | 898×1752 | 2.308.666 | Recusado |
| desktop.png | Sala | Composição paisagem | ImageGen com estudo retrato e foto fornecida | Estudo interno com estampa de terceiros | A1 | 1672×941 | 2.436.728 | Recusado |

## Etapa 3 — Closet integrado

| Arquivo | Cena | Finalidade | Origem | Licença e edição | Versão | Dimensões | Bytes | Aceite |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| closet.webp | 4º andar | Armário, boneca e cinco peças nos ganchos | base.png aprovado | Conversão local FFmpeg WebP Q94 | E4 | 1876×838 | 194.898 | Integrado |
| jacket.webp | 4º andar | Jaqueta com transparência | jaqueta.png aprovada | Redução Lanczos e conversão local FFmpeg WebP Q93 | E4 | 572×440 | 46.688 | Integrado |
| [Blusas vestidas](../src/scenes/Dollhouse/fitted-tops.ts) | Closet | Versões para o corpo da blusa de babados e da camiseta de estrela | SVG original desenhado em código com base na boneca C2 | Uso local, sem novas gerações | E3 | 100×96 unidades, escaláveis | 4.557 | Aprovado |
| [Contornos](../src/config/doll-clothes.ts) e [camadas CSS](../src/scenes/Dollhouse/closet.css) | Closet | Blusa turquesa, camiseta amarela, saia lilás, short azul e saia rosa | Regiões de closet.webp no navegador | Mesma origem E1, sem novos arquivos de imagem | E2 | 147×106, 145×121, 166×103, 149×110 e 187×125 | 0 bytes adicionais de imagens | Encaixe das duas blusas recusado e substituído em E3 |
| base.png | Closet | Armário e boneca sem jaqueta | ImageGen a partir de C2 | Estudo interno com gancho livre | E1 | 1876×838 | 1.870.640 | Aprovado |
| jaqueta.png | Closet | Peça transparente | ImageGen a partir de C2 | Estudo interno com ajuste de gola e mangas em CSS | E1 | 1430×1100 | 1.046.064 | Encaixe aprovado |
| closet-v2.png | Closet | Armário dobrável, retrato e paisagem | ImageGen com as duas fotos enviadas pelo responsável | Estudo interno | C2 | 1876×838 | 1.976.429 | Conceito aprovado |
| mobile.png | Closet | Mockup retrato | ImageGen integrado | Estudo original interno | C1 | 851×1848 | 2.321.445 | Recusado |
| desktop.png | Closet | Mockup paisagem | ImageGen integrado com referência mobile.png | Estudo original interno | C1 | 1672×941 | 2.470.554 | Recusado |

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
| transitions/portrait.mp4 | Escada | Descida retrato | door.py | Interno | Escada v3 | 540×1152 | 1377553 | Animação aprovada em 29/12/2026 |
| transitions/wide.mp4 | Escada | Descida paisagem | door.py | Interno | Escada v3 | 1280×720 | 1889014 | Animação aprovada em 29/12/2026 |
| transitions/wide-motion.webp | Escada | Alternativa animada sem MP4 | door.py | Interno | Escada v3 | 832×468 | 1387878 | Animação aprovada em 29/12/2026 |
| transitions/portrait-motion.webp | Escada | Alternativa animada sem MP4 | door.py | Interno | Escada v3 | 432×922 | 1299018 | Animação aprovada em 29/12/2026 |
| transitions/portrait-start.webp | Escada | Início | door.py | Interno | Escada v3 | 540×1152 | 62744 | Animação aprovada em 29/12/2026 |
| transitions/portrait-steps.webp | Escada | Alternativa | door.py | Interno | Escada v3 | 540×1152 | 66680 | Animação aprovada em 29/12/2026 |
| transitions/portrait-end.webp | Escada | Quadro final preto | door.py | Interno | Escada v3 | 540×1152 | 1176 | Animação aprovada em 29/12/2026 |
| transitions/wide-start.webp | Escada | Início | door.py | Interno | Escada v3 | 1280×720 | 94676 | Animação aprovada em 29/12/2026 |
| transitions/wide-steps.webp | Escada | Alternativa | door.py | Interno | Escada v3 | 1280×720 | 101510 | Animação aprovada em 29/12/2026 |
| transitions/wide-end.webp | Escada | Quadro final preto | door.py | Interno | Escada v3 | 1280×720 | 1764 | Animação aprovada em 29/12/2026 |

## Etapa 2 — Descidas finais

Introdução em Georgia do sistema, com alternativa serifada. Os estudos de continuidade foram arquivados fora da distribuição web. Recursos originados da maquete local e da vista urbana do Conceito A.

| Arquivo | Cena | Finalidade | Origem | Licença | Versão | Dimensões | Bytes | Aceite |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| transitions/floors/1/portrait.mp4 | Porta 1 | Descida | door.py e variants.py | Interno | Escada v3 | 540×1152 | 1291929 | Animação aprovada em 29/12/2026 |
| transitions/floors/1/portrait-end.webp | Porta 1 | Quadro final preto | door.py e variants.py | Interno | Escada v3 | 540×1152 | 1176 | Animação aprovada em 29/12/2026 |
| transitions/floors/1/portrait-motion.webp | Porta 1 | Alternativa animada | door.py e variants.py | Interno | Escada v3 | 432×922 | 1269754 | Animação aprovada em 29/12/2026 |
| transitions/floors/1/portrait-start.webp | Porta 1 | Início | door.py e variants.py | Interno | Escada v3 | 540×1152 | 60080 | Animação aprovada em 29/12/2026 |
| transitions/floors/1/portrait-steps.webp | Porta 1 | Alternativa estática | door.py e variants.py | Interno | Escada v3 | 540×1152 | 64760 | Animação aprovada em 29/12/2026 |
| transitions/floors/1/wide.mp4 | Porta 1 | Descida | door.py e variants.py | Interno | Escada v3 | 1280×720 | 1803000 | Animação aprovada em 29/12/2026 |
| transitions/floors/1/wide-end.webp | Porta 1 | Quadro final preto | door.py e variants.py | Interno | Escada v3 | 1280×720 | 1764 | Animação aprovada em 29/12/2026 |
| transitions/floors/1/wide-motion.webp | Porta 1 | Alternativa animada | door.py e variants.py | Interno | Escada v3 | 832×468 | 1374922 | Animação aprovada em 29/12/2026 |
| transitions/floors/1/wide-start.webp | Porta 1 | Início | door.py e variants.py | Interno | Escada v3 | 1280×720 | 93076 | Animação aprovada em 29/12/2026 |
| transitions/floors/1/wide-steps.webp | Porta 1 | Alternativa estática | door.py e variants.py | Interno | Escada v3 | 1280×720 | 99620 | Animação aprovada em 29/12/2026 |
| transitions/floors/2/portrait.mp4 | Porta 2 | Descida | door.py e variants.py | Interno | Escada v3 | 540×1152 | 1314195 | Animação aprovada em 29/12/2026 |
| transitions/floors/2/portrait-end.webp | Porta 2 | Quadro final preto | door.py e variants.py | Interno | Escada v3 | 540×1152 | 1176 | Animação aprovada em 29/12/2026 |
| transitions/floors/2/portrait-motion.webp | Porta 2 | Alternativa animada | door.py e variants.py | Interno | Escada v3 | 432×922 | 1295082 | Animação aprovada em 29/12/2026 |
| transitions/floors/2/portrait-start.webp | Porta 2 | Início | door.py e variants.py | Interno | Escada v3 | 540×1152 | 61286 | Animação aprovada em 29/12/2026 |
| transitions/floors/2/portrait-steps.webp | Porta 2 | Alternativa estática | door.py e variants.py | Interno | Escada v3 | 540×1152 | 64606 | Animação aprovada em 29/12/2026 |
| transitions/floors/2/wide.mp4 | Porta 2 | Descida | door.py e variants.py | Interno | Escada v3 | 1280×720 | 1829353 | Animação aprovada em 29/12/2026 |
| transitions/floors/2/wide-end.webp | Porta 2 | Quadro final preto | door.py e variants.py | Interno | Escada v3 | 1280×720 | 1764 | Animação aprovada em 29/12/2026 |
| transitions/floors/2/wide-motion.webp | Porta 2 | Alternativa animada | door.py e variants.py | Interno | Escada v3 | 832×468 | 1391266 | Animação aprovada em 29/12/2026 |
| transitions/floors/2/wide-start.webp | Porta 2 | Início | door.py e variants.py | Interno | Escada v3 | 1280×720 | 93670 | Animação aprovada em 29/12/2026 |
| transitions/floors/2/wide-steps.webp | Porta 2 | Alternativa estática | door.py e variants.py | Interno | Escada v3 | 1280×720 | 101116 | Animação aprovada em 29/12/2026 |
| transitions/floors/3/portrait.mp4 | Porta 3 | Descida | door.py e variants.py | Interno | Escada v3 | 540×1152 | 1360293 | Animação aprovada em 29/12/2026 |
| transitions/floors/3/portrait-end.webp | Porta 3 | Quadro final preto | door.py e variants.py | Interno | Escada v3 | 540×1152 | 1176 | Animação aprovada em 29/12/2026 |
| transitions/floors/3/portrait-motion.webp | Porta 3 | Alternativa animada | door.py e variants.py | Interno | Escada v3 | 432×922 | 1300226 | Animação aprovada em 29/12/2026 |
| transitions/floors/3/portrait-start.webp | Porta 3 | Início | door.py e variants.py | Interno | Escada v3 | 540×1152 | 61556 | Animação aprovada em 29/12/2026 |
| transitions/floors/3/portrait-steps.webp | Porta 3 | Alternativa estática | door.py e variants.py | Interno | Escada v3 | 540×1152 | 64984 | Animação aprovada em 29/12/2026 |
| transitions/floors/3/wide.mp4 | Porta 3 | Descida | door.py e variants.py | Interno | Escada v3 | 1280×720 | 1868535 | Animação aprovada em 29/12/2026 |
| transitions/floors/3/wide-end.webp | Porta 3 | Quadro final preto | door.py e variants.py | Interno | Escada v3 | 1280×720 | 1764 | Animação aprovada em 29/12/2026 |
| transitions/floors/3/wide-motion.webp | Porta 3 | Alternativa animada | door.py e variants.py | Interno | Escada v3 | 832×468 | 1396054 | Animação aprovada em 29/12/2026 |
| transitions/floors/3/wide-start.webp | Porta 3 | Início | door.py e variants.py | Interno | Escada v3 | 1280×720 | 94196 | Animação aprovada em 29/12/2026 |
| transitions/floors/3/wide-steps.webp | Porta 3 | Alternativa estática | door.py e variants.py | Interno | Escada v3 | 1280×720 | 101220 | Animação aprovada em 29/12/2026 |
| transitions/floors/T/portrait.mp4 | Porta T | Descida | door.py e variants.py | Interno | Escada v3 | 540×1152 | 1308791 | Animação aprovada em 29/12/2026 |
| transitions/floors/T/portrait-end.webp | Porta T | Quadro final preto | door.py e variants.py | Interno | Escada v3 | 540×1152 | 1176 | Animação aprovada em 29/12/2026 |
| transitions/floors/T/portrait-motion.webp | Porta T | Alternativa animada | door.py e variants.py | Interno | Escada v3 | 432×922 | 1292316 | Animação aprovada em 29/12/2026 |
| transitions/floors/T/portrait-start.webp | Porta T | Início | door.py e variants.py | Interno | Escada v3 | 540×1152 | 59302 | Animação aprovada em 29/12/2026 |
| transitions/floors/T/portrait-steps.webp | Porta T | Alternativa estática | door.py e variants.py | Interno | Escada v3 | 540×1152 | 64162 | Animação aprovada em 29/12/2026 |
| transitions/floors/T/wide.mp4 | Porta T | Descida | door.py e variants.py | Interno | Escada v3 | 1280×720 | 1792447 | Animação aprovada em 29/12/2026 |
| transitions/floors/T/wide-end.webp | Porta T | Quadro final preto | door.py e variants.py | Interno | Escada v3 | 1280×720 | 1764 | Animação aprovada em 29/12/2026 |
| transitions/floors/T/wide-motion.webp | Porta T | Alternativa animada | door.py e variants.py | Interno | Escada v3 | 832×468 | 1405764 | Animação aprovada em 29/12/2026 |
| transitions/floors/T/wide-start.webp | Porta T | Início | door.py e variants.py | Interno | Escada v3 | 1280×720 | 93764 | Animação aprovada em 29/12/2026 |
| transitions/floors/T/wide-steps.webp | Porta T | Alternativa estática | door.py e variants.py | Interno | Escada v3 | 1280×720 | 101294 | Animação aprovada em 29/12/2026 |

## Sala A4 — estudos da MD3 de 29/12/2026

- docs/apartamento/md3/ contém a galeria e 14 JPGs de estudo (1 a 7, larguras 390 e 1366), fora do bundle. Cenário reutilizado de public/assets/nerd-apartment/sala.webp.
- inseticida.jpg e letra-l.jpg são os dois anexos WhatsApp de 21.25.37, respectivamente com e sem (1). gestos.jpg veio de download (3).jpg. Uso de referência e composição estática. Sem autorização de publicação presumida.
- download (2).jpg serviu de referência tipográfica. Impact local nas capturas, sem distribuição da fonte. Sem gerações pagas ou novos downloads.

Revisão em papel — a galeria da MD3 agora usa os pares 1, 2, 3, 4 e 7. As mãos de cena vêm de src/scenes/NerdApartment/hand.ts. O diagrama segue apenas nas cartas. Recorte interno do L corrigido na composição. Os pares 5 e 6 da lousa são estudos anteriores fora da galeria.

MD3 interativa — docs/apartamento/md3/teste.html reutiliza sala.webp, gestos.jpg, inseticida.jpg e letra-l.jpg com máscaras CSS e as duas versões MP4 em public/transitions/floors/2. Capturas teste-{inicio,partida,vitoria,contrato}-{390,1366}.jpg em Chrome. Fonte Impact local com alternativas do sistema. Sem novas gerações.

Sala A4 — docs/apartamento/maos/{A,B}.png são renders transparentes em 1600×900 com Cycles no Blender 4.5.18. Fonte procedural em tools/blender/maos_toon.py. sala-A.jpg e sala-B.jpg apresentam os mesmos renders no cenário existente. Estudos locais sem créditos.

Sala A4 integrada — public/assets/nerd-apartment/{gestos,inseticida,letra-l}.jpg vêm dos anexos usados nos mockups aprovados. Fundo sala.webp e mãos SVG de hand.ts mantidos. Sem renders 3D no jogo. Capturas em docs/apartamento/md3/integrado-{rodada,resultado}-{390,1366}.png. Sem publicação.

## Tarot — quatro estudos de 31/12/2026

docs/tarot/revisao contém A, B e D gerados a partir dos dois anexos de 30/12 às 23h48. Quatro tentativas autorizadas, uma recusada pelo gerador. C.html usa a ilustração B e as cartas 3, 17 e 19 do acervo do site. C.png é a captura dessa composição no Chrome. Sem alterações em produção.

Sol de Tinta · prévia estática e interativa em docs/tarot/revisao. teste.html, sol.css, sol.ts e verso solar sol.svg. Usa o topo de A.png, gravuras do catálogo existente e textos de tiragens.md. Capturas sol-390 e sol-1366 em seleção e revelação. Sem novas gerações.

Cortinas vetoriais originais para a prévia em docs/tarot/revisao — cortina.svg, estrelas.svg e lateral.svg. Capturas sol-390open.jpg e sol-1366open.jpg. Sem créditos adicionais.

docs/tarot/revisao/sol-desktop.png — mockup estático a partir de A.png e sol-1366ready.jpg, uma geração autorizada para desktop.

Sol de Tinta horizontal — horizontal.css e trama.svg em docs/tarot/revisao. Recorte SVG no HTML esconde o dedo extra e os elementos estáticos de sol-desktop.png. A arte original está preservada. Capturas sol-1366 atualizadas.

## Sol de Tinta integrado · 31/12/2026

Em public/assets/tarot, sol-mobile.webp (744.986 bytes) e sol-desktop.webp (814.758 bytes) são conversões WebP Q92 pelo FFmpeg local das propostas A.png e sol-desktop.png. O carregamento usa o mesmo critério do enquadramento, com desktop a partir de 768 px e proporção mínima de 6:5. Verso sol.svg, cortina.svg, estrelas.svg, lateral.svg e trama.svg vêm da prévia. As 15 gravuras existentes continuam em uso. Sem novas gerações ou dependências.

Sala musical — docs/musica/revisao apresenta 16 capturas de mockups HTML/CSS e SVG autorais, 1366×768 e 390×844, e uma prancha comparativa. Capas provisórias. Referência de movimento https://br.pinterest.com/pin/816629344975833053/ consultada por quadros visuais, sem incorporar material do pin. Sem áudio ou créditos.

Prata e sálvia · docs/musica/revisao/teste.html, sala.css e sala.js reaproveitam os vetores e o toca-discos da proposta A. Capturas teste-celular.jpg e teste-desktop.jpg via Brave. Sem áudio, dependências novas ou geração paga. Capas provisórias.

Sala musical integrada · 31/12/2026

Em public/assets/music-room, suas-notas.svg (6.223 bytes), talvez-agrade.svg (6.229 bytes) e braco.svg (978 bytes) vêm dos vetores da prévia aprovada. As capas usam o filtro de granulação incorporado no SVG. O toca-discos e os vinis são CSS. Os fundos WebP e as capas lado-a.svg e lado-b.svg da versão antiga ficaram fora do carregamento da cena. Capturas atualizadas em docs/musica/integrada-*.png. Sem música incorporada, serviços pagos ou dependências novas.

Térreo · estudos A a D em docs/terreo/revisao. Galeria, quatro sequências automáticas em HTML, CSS, SVG e Canvas, 24 imagens JPG de abertura, leitura e celebração, mais comparativo.jpg. Reutilizam os fundos e vídeos de docs/terreo e os parágrafos de src/config/birthday-letter.ts. Sem novas dependências, créditos ou publicação.

Lacre de Ouro · docs/terreo/revisao/teste.html, lacre.css e lacre.js reutilizam cena.js, papel.css, festa.js e os arquivos locais de abertura do envelope. Capturas lacre-390-entrada.jpg, lacre-390-festa.jpg, lacre-1366-entrada.jpg e lacre-1366-festa.jpg obtidas no Brave. Sem novos créditos, dependências ou mídia externa.

Lacre de Ouro integrado · 31/12/2026

Reutiliza os seis arquivos de public/assets/ground-floor. No celular, JPG de 211.463 bytes, MP4 de 380.977 bytes e alternativa WebP de 403.804 bytes. No desktop, JPG de 349.435 bytes, MP4 de 575.594 bytes e alternativa WebP de 527.970 bytes. Os arquivos de abertura são carregados ao tocar no envelope. Moldura e lacre em CSS e SVG, texto HTML e animação de confetes, serpentinas e oito balões em Canvas 2D. As capturas docs/terreo/integrado-*.png mostram chegada, abertura, carta e menu no Chrome. Sem novas dependências ou mídia externa.

Closet 2D · docs/closet/retro contém galeria, comparativo e 24 capturas de estudos vetoriais em 1366×768 e 390×844. Referências fornecidas pelo responsável em 01/01/2027, com consulta a https://www.numuki.com/game/polly-s-wacky-wardrobe/ para o vestuário. Desenhos locais em SVG renderizados pelo Chrome. Sem mídia do TikTok incorporada ou consumo de créditos de geração.

docs/closet/flash · oito imagens de estudo combinam quadros do MP4 de 12.38.56 e captura de 12.01.54 enviados pelo responsável em 01/01/2027 com controles e peças vetoriais. Fonte aproximada e dimensões adaptadas. Sem publicação ou créditos.

Closet Flash · Base e 18 combinações em PNG transparente, desenhadas em vetor com base na referência fornecida. Ordem dos arquivos 01 a 18 por blusa, saia e acessório, ímpares para estrela e pares para óculos. As botas acompanham a saia. A composição da cabine usa uma única imagem completa da personagem por vez. Prancha em docs/closet/flash/18-looks.jpg.

Cabine Flash · docs/closet/flash/teste.html, teste.css e teste.js. Fundos wide.png e mobile.png, painel help.png e oito miniaturas piece-0.svg a piece-7.svg derivados da composição aprovada. Usa as 19 figuras de looks/ e a transição para o terceiro andar já disponível. Capturas teste-*.png no Brave. Sem dependências ou créditos novos.

Closet da Polly integrado em 01/01/2027. A pasta public/assets/dollhouse/flash contém os dois fundos, help.png, oito miniaturas SVG e looks/base.png com 01.png a 18.png. As 18 falas ficam em src/config/closet.ts na mesma ordem. Capturas integrado-*.png em docs/closet/flash. Sem novas dependências.

Prévias em docs/presente reutilizam public/models/gift.glb e fundos do terraço. Bandeja, moldura e presilhas em Three.js no preview.ts. Capturas PNG locais. Sem novos recursos externos.

Bandeja aprovada. src/gift.ts monta a bandeja, moldura e presilhas sobre gift.glb. Os arquivos closed.webp, opening.webp (20 fps) e open.webp em public/assets/rooftop foram renderizados com o mesmo movimento. Capturas em docs/presente. Retiradas as prévias interativas substituídas do presente e do closet, a casinha 3D e a abertura antiga do Blender.

01/01/2027 · Capas fornecidas pelo responsável em public/assets/music-room/suas-notas.jpeg (cavalo) e talvez-agrade.jpeg (pintura). Fonte local public/assets/nerd-apartment/Anton-Regular.ttf, Google Fonts, licença Anton-OFL.txt. Fonte e imagens servidas pelo próprio site.
