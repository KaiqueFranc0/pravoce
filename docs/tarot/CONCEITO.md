# Etapa 5 — Mesa de Tarot

Estudo T3 para aprovação. A câmera olha de cima, com leve inclinação para que a espessura das cartas e as sombras apareçam. A mesa é de madeira escura com veios visíveis. Uma vela baixa à esquerda ilumina flores secas em tons de ferrugem, um cristal de quartzo e um pequeno ramo de alecrim. O centro recebe luz suave para preservar a leitura da gravura e do papel envelhecido.

## Composição

No celular, as três posições formam uma fileira no centro. O leque ocupa a metade inferior, perto do polegar. Os objetos ficam nas bordas. O canto superior direito fica reservado para a escada. No desktop, a mesa se estende pelas laterais com um segundo ponto de luz e pequenos objetos de latão. O baralho continua ao alcance do centro da tela.

1. Fundo de madeira e tecido de linho, sem texto.
2. Vela, cristais, flores secas e sombras de contato. Chama estática no estudo.
3. Na revisão T4, a cada tiragem o baralho se divide em dois montes, intercala as cartas e abre o leque. A seleção fica bloqueada durante o embaralhamento. É possível repetir antes da primeira escolha. O modo reduzido mostra os montes com transição de opacidade.
4. Cada carta escolhida vai para uma posição central. A terceira escolha dispara a virada automática das três da esquerda para a direita. Com movimento reduzido, o leque e as três faces aparecem sem animação.
5. Pergaminho após a terceira revelação, com texto HTML legível, rolagem própria quando necessário e retorno à mesa para acessar a escada.

## Acervo proposto

A [coleção Roses & Lilies de 1909](https://commons.wikimedia.org/wiki/Category:Rider-Waite_tarot_deck_%28Roses_%26_Lilies%29) reúne digitalizações de Saskia Jansen. As fichas individuais de [A Estrela](https://commons.wikimedia.org/wiki/File:RWS1909_-_17_Star.jpeg), [A Lua](https://commons.wikimedia.org/wiki/File:RWS1909_-_18_Moon.jpeg) e [O Sol](https://commons.wikimedia.org/wiki/File:RWS1909_-_19_Sun.jpeg) identificam a ilustradora Pamela Colman Smith (1878–1951) e indicam domínio público. O [verso de rosas e lírios](https://commons.wikimedia.org/wiki/File:Waite%E2%80%93Smith_Tarot_Roses_and_Lilies.jpg) é de autoria incerta e também está marcado como domínio público. Referência brasileira para prazos patrimoniais nos [arts. 41 a 43 da Lei 9.610/1998](https://planalto.gov.br/ccivil_03/leis/l9610.htm).

As 15 faces têm fichas individuais no [manifesto](../ASSET_MANIFEST.md). O verso histórico não ficou disponível para download. A proposta usa um verso botânico original em verde e dourado.

## Como revisar e editar

Com npm.cmd run dev, abra a [mesa](http://127.0.0.1:5173/docs/tarot/index.html) ou [compare todas as leituras](http://127.0.0.1:5173/docs/tarot/leituras.html). As duas páginas usam o mesmo [arquivo de configuração](../../src/config/tarot-trios.ts). Edite titulo, leitura ou texto entre aspas. Mova uma linha inteira para mudar a ordem das cartas. Use três nomes diferentes do catálogo por trio e preserve o id. Uma nova face fora do catálogo requer conferir a fonte e adicionar a imagem.

Para ajustar a posição de uma imagem, edite em face.js as coordenadas da borda impressa em pixels do arquivo original, na ordem esquerda, topo, direita, base. As duas páginas usam o mesmo enquadramento. [Conferir as quinze gravuras](gravuras.png).

O estudo percorre os cinco trios em ordem fixa. A escada explica a saída. Após aprovação da mesa, do verso, das faces e dos textos, a integração incluirá reserva aleatória sem repetição no ciclo, histórico, retomada e descida real.
