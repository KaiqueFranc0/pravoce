# DESIGN — Direção artística e produção de recursos

## 1. Princípios

A experiência deve parecer uma aventura narrativa visual, não uma landing page comum, dashboard ou coleção de cartões genéricos. A cena ocupa a tela, com poucos controles integrados e hierarquia clara. O cenário sustenta a narrativa. Evitar textos decorativos, excesso de gradientes, ícones genéricos e objetos construídos unicamente de formas CSS como substitutos da arte final.

Cada andar possui identidade própria. A continuidade vem da arquitetura e da escada realista. O tom visual começa divertido e termina contemplativo. Não antecipar a revelação final.

Toda referência de franquia é apenas direção temática: produzir personagens, cenários e arte originais, sem copiar assets, marcas ou interfaces identificáveis. Para tarot, verificar as imagens de edição de domínio público; para capas das playlists, usar fontes autorizadas ou assets fornecidos pelo autor.

## 2. Mobile First

Compor primeiro em retrato, usando 360×800, 390×844 e 430×932 como referências de viewport CSS; não são resoluções obrigatórias. Desktop: composição horizontal própria, com cenas expandidas ou camadas reordenadas, não ampliar uma tela de celular.

Usar unidades responsivas, safe-area-insets, viewport dinâmico, controles tocáveis de pelo menos cerca de 44×44 CSS px sempre que possível, contraste e foco acessível. Recalcular zonas de encaixe e escala com resize. Evitar scroll da página durante arraste, mas não impedir zoom/scroll de conteúdo legível. Nunca exigir hover. Respeitar prefers-reduced-motion, teclado e leitura. Mensagens sobrepostas devem ser legíveis mesmo em fundo complexo.

## 3. Direção visual por cena

### Introdução
Tela negra/escura, texto claro, tipografia legível, entrada suave. Usar mensagem exata do PRD; não acrescentar explicações que antecipem o presente.

### Terraço
Arquitetura de faculdade urbana realista no começo da noite; céu azul escuro, janelas e cidade iluminadas, materiais concretos e metal, luz ambiente quente/fria equilibrada. Sem estética romântica exagerada. O acesso à escada deve existir no conceito, mesmo se o botão for sobreposto. Presente 3D real iluminado de modo compatível com fundo. Chave simbólica com acabamento coerente com presente. Criar composição vertical e horizontal. A cor do presente e o embrulho ainda dependerão de aprovação.

### Escada
Prioridade máxima. Fazer uma maquete única em Blender para criar transições e, quando útil, fundos estáticos do terraço e térreo. Referência geral: escada interna universitária realista, degraus de concreto/revestimento institucional, patamar, corrimão metálico, paredes e iluminação coerentes. Esses materiais são hipóteses para aprovação; não há fotografia real. Não anunciar o significado da escada.
Revisão solicitada em 29/12/2026. Manter o prédio, a atmosfera e o ritmo da descida até o patamar. A sequência deve durar cerca de 5 s, com mais tempo para a abertura da porta. Mostrar a chave do presente girando mais devagar, a maçaneta baixando e a porta abrindo para dentro. A câmera atravessa a soleira em primeira pessoa e o vão preto ocupa a tela, sem prévia do cômodo. Revelar o destino a partir do preto. Validar primeiro uma única descida antes de renderizar as cinco conexões. Gerar poster/fallback com sinais claros de descida. Não adicionar vídeo de escada genérico de terceiros.

### 4º — Closet
Miniatura lúdica nostálgica, predominância pastel, móveis pequenos, guarda-roupa organizado, acabamento de brinquedo e tecidos artesanais. Revisão aprovada em 29/12/2026. Usar a Polly 3D conforme referências fornecidas, em vista frontal, com roupa branca e proporções estáveis. Casinha lilás em foco sobre o quarto levemente desfocado, letreiro único para instrução e pensamentos, mangas ajustadas aos braços. Manter seis peças de miniatura. O closet deve ter identidade própria, não uma cópia de brinquedo de marca.
Camadas: fundo, móveis/varão/decoração, boneca base, roupas por categoria, acessórios, balões de pensamento. Fazer assets das roupas em transparência com âncoras comuns; aprovação de teste de encaixe antes de gerar todas as peças. No mobile, boneca central e roupas facilmente alcançáveis; no desktop, peças laterais.

### 3º — Apartamento nerd
Sala acolhedora original, sofá, estante, livros e referências científicas, iluminação quente, mesa central. 2.5D com planos distintos e sombras de contato. Representação autoral do usuário, originalmente ilustrada, sem personagem protegido. Mãos ilustradas coerentes de mesmo ângulo e dimensões, animação preparação–revelação–resultado. Cinco opções claras, placar integrado, explicação humorística legível e botão para próxima partida. Não copiar interface ou cenário exato da série.

### 2º — Tarot
Sol de Tinta, conforme revisão aprovada em 31/12/2026. Mesa vista por quem recebe a tiragem, mãos do outro lado, traços de tinta preta, magenta, violeta e dourado, cristais, velas e cortinas 2D. Enquadramentos próprios para celular e desktop. Baralho tradicional de edição de domínio público. Verso consistente para todas as cartas, faces nítidas e proporções preservadas. Embaralhamento, leque, seleção tridimensional aparente, virada via CSS/GSAP, pergaminho animado quando todas virarem. Chamas e sombras sutis se viável. Texto da leitura legível em HTML.

### 1º — Sala musical
Prata e sálvia, aprovado em 31/12/2026. Fundo escuro, toca-discos prateado e dois vinis em capas ilustradas à esquerda no desktop ou abaixo do aparelho em retrato. Entrada gradual de 2 s. Ao escolher um disco, ele sai da capa, gira no prato e o braço desce. A troca devolve o anterior à capa. A dica desaparece na primeira escolha. Mostrar título e descrição em uma janela escura, com fundo vermelho restrito ao aviso. Usar aviso contextual na revisita. Sem reprodução de áudio.

### Térreo
Lacre de Ouro, aprovado em 31/12/2026. A mesma escada aparece atrás do envelope sobre a mesa, com luz do início da noite. A chegada não exibe mensagem. Ao toque, o envelope abre e a folha marfim se desdobra com moldura dourada e lacre vinho. As palavras aparecem gradualmente. Ao final, duas rajadas de confetes e serpentinas acompanham os balões que sobem atrás da folha. O painel de revisitação só fica disponível após a leitura.

## 4. Estratégia gráfica

- Presente: modelo GLB/glTF em Three.js, incluindo tampa/laço animáveis e chave, ou modelos separados. Preferir geometria simples com materiais convincentes e iluminação otimizada. Não renderizar presente como ícone na versão final sem aprovação.
- Escadas: render pré-produzido em Blender, preferencialmente MP4 H.264 sem áudio, inline no celular; versão WebM opcional apenas se beneficiar compatibilidade/tamanho. Renderizar retrato e desktop quando a câmera exigir. FFmpeg comprime, gera poster e remove áudio desnecessário. Não carregar dez vídeos simultaneamente.
- Ambientes 2.5D: fundos WebP/AVIF/JPEG otimizados, recortes WebP/PNG transparentes, elementos CSS/HTML animados em planos e perspectiva discreta. Nada de SVG como substituto da arte realista; SVG/CSS adequados apenas a ícones e elementos funcionais.
- Tarot e envelope: perspectiva e rotação CSS 3D, sem WebGL dedicado.
- Menor carga possível: lazy loading, pré-carregamento apenas do próximo ambiente/transição, variantes por dispositivo, decoding de imagens, memória GPU limitada, pausar animações fora da cena.

Metas iniciais, não garantias: 60 FPS ideal, 30 FPS como mínimo desejável em aparelho moderado, até 3 MB na primeira carga quando possível, até 2 MB por clipe de escada/versão quando possível. Medir no protótipo e ajustar qualidade sem comprometer a escada. Registrar orçamento e medições reais no relatório de etapa.

## 5. Produção e aprovação de assets

Na revisão de 29/12/2026, o responsável pediu a revisão de um ambiente por vez, começando pela escada. Aguardar as referências de fundo de cada andar. Preservar os temas próprios e padronizar tipografia, botões e controles compartilhados onde possível. Conferir perspectiva, direção da luz, reflexos e sombras de contato de cada objeto no cenário.

Para cada ambiente:
1. Criar moodboard/conceito (originais ou referências autorizadas), descrição de paleta, materiais, câmera e comportamento.
2. Apresentar ao menos quatro imagens diferentes do mockup, com enquadramentos para celular e desktop e lista dos componentes e camadas. Aguardar aprovação explícita antes de criar o teste interativo.
3. Aguardar aprovação explícita do responsável antes de produção final.
4. Gerar assets em perspectiva uniforme, normalizar dimensões, testar alinhamento e otimizar.
5. Registrar em docs/ASSET_MANIFEST.md: arquivo, cena, finalidade, origem (original/licença/fornecido), edição quando aplicável, versão, dimensões/tamanho, status da aprovação. Incluir fontes e licenças necessárias.
6. Integrar apenas recursos aprovados; testar visual e interação; apresentar preview e aguardar aprovação da etapa.

Não presumir que geração de imagem, Blender ou FFmpeg estejam disponíveis; diagnosticar. Se um gerador de imagens não estiver acessível ao Codex, fornecer prompts específicos, especificações de saída e pedir ao autor os arquivos, sem improvisar arte final inferior. Não gastar créditos nem utilizar serviços pagos sem aprovação. O autor pode gerar recursos com ferramentas disponíveis e importar no projeto. Para edição de materiais próprios, manter originais e versões otimizadas. Não produzir assets com dados pessoais sem autorização.

## 6. Inventário inicial

- Introdução: tipografia.
- Terraço: cenário mobile/desktop, presente GLB, chave GLB, iluminação e poster fallback.
- Escadas: .blend, script de câmera se usado, 5 clips (variantes por orientação quando necessário), posters/fallback.
- Closet: fundo mobile/desktop; móveis em camadas; boneca, 6 peças e respectivas versões/âncoras/teste de encaixe; decoração.
- Nerd: fundo/composição mobile/desktop, planos de móveis, representação autoral, 5 gestos e preparação de mão, elementos de resultado.
- Tarot: fundo, objetos decorativos, verso, imagens das cartas dos cinco trios, pergaminho.
- Música: toca-discos e vinis em CSS, braço e capas em SVG.
- Térreo: fundo e envelope da maquete, carta em HTML, confetes e balões em Canvas 2D.
- UI: ícone de escada comum e botões acessíveis, fonte licenciada ou de sistema.

## 7. Aprovação

Não confundir mockup com produto acabado. Apresente imagens/capturas e testes; se houver problema visual, corrija antes de avançar. Prioridade absoluta: continuidade arquitetônica, descida perceptível, visual elaborado e desempenho mobile. Cenas diferentes não precisam ter a mesma linguagem plástica. Toda decisão de cor específica, modelo de presente, layout final, tipografia, material arquitetônico e aparência do autor que não foi definida no PRD é proposta a aprovar por ambiente.
