# PRD — Experiência interativa de aniversário

## 1. Objetivo

Criar um presente digital narrativo, acessível por navegador, que percorre um prédio inspirado na faculdade onde o autor e a aniversariante tiveram a primeira conversa, em uma escada. O significado da arquitetura só é revelado no final. O tom é divertido, atento aos detalhes pessoais, nostálgico e emocionante no encerramento, sem romantismo exagerado.

A experiência tem seis ambientes: terraço, quarto, terceiro, segundo, primeiro andar e térreo; uma introdução em tela escura antecede o terraço. Existem cinco transições de descida. Não há rolagem vertical para mudar de andar. A leitura da carta e conteúdos internos podem rolar quando necessário.

## 2. Requisitos globais

- Mobile First em retrato; desktop deve receber enquadramento e distribuição próprios. Suportar toque e mouse, sem obrigar rotação do celular.
- Cada andar tem estética própria; terraço, escada e térreo compartilham a identidade arquitetônica realista de uma faculdade urbana.
- A navegação inicial é linear, descendente e sem atalhos para andares anteriores. Após concluir a carta, permitir escolher qualquer andar ou reiniciar tudo.
- A partir do quarto andar, mostrar permanentemente um botão discreto de escada para avançar, mesmo sem iniciar, concluir ou vencer a atividade. Não usar requisitos de pontuação, inventário ou desbloqueio nesses andares.
- Introdução, abertura do presente e encerramento são momentos narrativos; a sugestão inicial é liberar a primeira descida após abrir o presente. Confirmar no protótipo.
- Cada transição mostra a descida em primeira pessoa. Na revisão solicitada em 29/12/2026, o responsável pediu uma duração total próxima de cinco segundos para incluir a abertura da porta e a entrada no andar. Preparar o próximo cenário antes de iniciar a animação. Não tratar a escada como carregamento. Se houver falha de reprodução, usar fallback que comunique a descida e permita avançar. Respeitar preferência por movimento reduzido.
- Sem música de fundo. Efeitos sonoros apenas se facilmente disponíveis, originais/autorizados, opcionais e aprovados; não são requisito para entrega.
- Não exigir login, banco de dados ou backend. Site público, hospedado na Vercel e versionado no GitHub.
- Progresso no navegador; nenhum rastreamento, analytics ou coleta de dados necessários.
- Não exibir mensagens pessoais provisórias como se fossem definitivas. Centralizar textos e dados em configurações editáveis.

## 3. Introdução

Abrir em tela escura com a mensagem exata, podendo quebrar visualmente em dois períodos:

> Como você só finge que trabalha mesmo, sobra muito tempo livre. Agora você tem algo pra se ocupar!

A mensagem aparece suavemente e dá lugar ao terraço após leitura/ação de continuar, conforme aprovação visual. A interface deve ser mínima.

## 4. Terraço — abertura

- Prédio universitário urbano realista no início da noite, cidade iluminada.
- Presente em 3D verdadeiro, centralizado na composição, com iluminação integrada ao cenário.
- Ao tocar/clicar, executar animação de abertura (laço e/ou tampa conforme protótipo), revelar chave simbólica.
- A chave não é um inventário, requisito de jogos ou objeto que precisa ser carregado.
- Permitir continuar pela escada; mensagem adicional configurável, se desejada.
- Não revelar o significado da escada.

## 5. Transições — requisito prioritário

Cinco conexões: terraço→4º, 4º→3º, 3º→2º, 2º→1º, 1º→térreo.

A descida deve representar uma escada interna de faculdade, recriada sem foto de referência. A câmera automatizada em primeira pessoa mostra os degraus e o patamar. Em cada chegada, a chave do presente destranca a porta, a folha abre e a câmera atravessa o vão suavemente. Usar o mesmo modelo, materiais e atmosfera, com variações discretas. A composição deve fazer sentido nas duas orientações e não parecer um vídeo genérico desconectado do prédio.

Não avançar duas vezes por cliques repetidos. Pré-carregar mídia e cena; iniciar a transição quando pronta, com feedback discreto em caso de espera real. Persistir a origem/destino de forma consistente para recuperar uma interrupção sem cenas puladas. A transição deve terminar de modo determinístico e não bloquear a navegação em caso de erro. A experiência normal continua sempre pelas escadas; revisitação pós-conclusão pode usar acesso direto.

## 6. 4º andar — Closet em miniatura

- Atmosfera nostálgica de brinquedos de bolso dos anos 90/2000, paleta pastel e universo de miniaturas; cenário de closet em miniatura. Em 29/12/2026 o responsável substituiu a proposta de boneca genérica pela Polly 3D das referências que forneceu e aprovou a casinha lilás com regata e short brancos.
- Seis peças fictícias inicialmente, posteriormente substituíveis por referências pessoais. Categorias e proporções serão aprovadas na produção visual.
- Gesto principal exclusivamente arrastar e soltar, por toque/mouse; sem obrigar conclusão. Para acessibilidade, prever alternativa por teclado ou equivalente funcional em diálogo com o responsável.
- Roupas soltas e vestidas devem usar assets compatíveis com o corpo fixo da boneca. Posição de encaixe, categoria, camada e zona de soltura configuráveis. Se soltar fora da zona, retornar suavemente; dentro, encaixar e substituir peça incompatível. Aceitar troca e permitir continuar a qualquer momento.
- Cada encaixe mostra pensamento da boneca configurado para a peça: humor, elogio e lembrança/detalhe. Balões de pensamento legíveis, sem tapar a interação.
- Sem recompensa obrigatória ou mensagem especial ao experimentar todas. Não persistir roupa ao sair e revisitar.

## 7. 3º andar — Apartamento nerd, referência a The Big Bang Theory

- Apartamento nerd original, em 2.5D, com livros, quadrinhos, objetos científicos e mesa. Não reproduzir cenário de série, fotos de elenco, personagens ou logotipos.
- Mensagem inicial personalizada.
- Representação original do autor como adversário (caricatura/ilustração provisória até aprovação do visual).
- Escolher Pedra, Papel, Tesoura, Lagarto ou Spock. O adversário escolhe uniformemente entre as cinco opções de modo independente, sem favorecer resultados.
- Animação de mãos ilustradas (lagarto e Spock por gestos originais), preparação e revelação. Bloquear novas escolhas durante uma rodada para evitar contagem duplicada.
- Resultados: vitória, derrota, empate, explicação da regra e resposta humorística variável. Placar acumulado, partidas ilimitadas, sem necessidade de vencer.
- Regras vencedoras: pedra quebra tesoura e esmaga lagarto; papel cobre pedra e refuta Spock; tesoura corta papel e decapita lagarto (usar representação visual não gráfica); lagarto come papel e envenena Spock; Spock quebra tesoura e vaporiza pedra. Igualdade = empate.
- O jogo é baseado na mecânica de cinco gestos, com interface e arte próprias.
- Preservar placar ao revisitar e recarregar. Sem perda de placar por simples navegação. Reinício geral apaga o progresso; qualquer botão opcional de zerar placar deve pedir confirmação/aprovação de design.

## 8. 2º andar — Tarot

- Sol de Tinta, com a mesa voltada para a visitante e entrada gradual pelas cortinas ilustradas. A composição horizontal estende a cena até as laterais.
- Cartas tradicionais Rider-Waite-Smith, somente imagens verificadas de edição em domínio público e sem tratamento gráfico protegido; registrar fonte, edição e licença. Se não houver fonte segura, usar placeholders até resolução.
- Cinco trios definidos pelo autor, cada um com 3 cartas distintas, textos individuais (se desejados) e interpretação geral própria.
- Ao começar tiragem, selecionar de forma aleatória um trio ainda não apresentado no ciclo atual e reservá-lo para essa tiragem; mostrar baralho com versos idênticos. A escolha de quaisquer três posições distintas revela o trio reservado em ordem definida. Trata-se de uma leitura simbólica preparada, não de uma simulação de sorteio genuíno em todas as 78 cartas.
- Animar o embaralhamento a cada tiragem e abrir o leque. Escolher três cartas distintas, sem contar a mesma posição duas vezes. As escolhidas ficam nos espaços centrais com o verso para cima. Ao completar a terceira escolha, revelar as três automaticamente em sequência, sem toque adicional.
- Somente após revelar todas, apresentar pergaminho com leitura configurada. A conclusão registra o trio como apresentado. Preservar reserva se houver recarga ou navegação e recuperar tiragem pendente ao retornar; essa decisão evita consumir uma combinação sem revelar. Se o responsável preferir descartar uma tiragem incompleta, mudar apenas mediante aprovação.
- Novas tiragens ilimitadas: nenhuma repetição antes de completar o ciclo de cinco; após completar, iniciar novo ciclo, de preferência evitando repetição imediata da última combinação. Persistir histórico, ciclo e tiragem pendente.
- Sem bloquear a descida em qualquer fase; textos não devem ficar apertados em telas pequenas.

## 9. 1º andar — Sala musical

- Sala de música em 2.5D e interface digital verde/escura visualmente própria, sem copiar interface do Spotify.
- Dois discos interativos, “Suas notas” e “Talvez agrade”. A primeira escolha dispensa a dica até reiniciar a experiência. Ao terminar a animação, abrir os detalhes da playlist com o aviso e as ações de continuar ou acessar o Spotify.
- Playlist 1: as músicas que a aniversariante postou nas notas do Instagram, com explicação direta.
- Playlist 2: recomendação musical personalizada com base nessas músicas.
- As playlists ainda serão criadas. Capas existentes no Spotify, obtidas por fonte autorizada ou fornecidas pelo autor; não baixar ou redistribuir faixas, não criar player ou integração de API, não buscar músicas protegidas.
- Exibir o aviso configurável antes da saída, na própria janela de detalhes. Continuar por aqui fecha a janela e mantém o disco girando.
- Ao confirmar link, salvar progresso e abrir URL oficial fornecida, preferencialmente em nova aba (com noopener/noreferrer) ou permitir abertura do app pelo dispositivo. Não prometer controle sobre navegador/app. Se a pessoa voltar ou recarregar a página, retomar o andar.
- Na revisitação após concluir, não dizer falsamente que ainda falta um andar: usar aviso contextual ou dispensá-lo.
- Links provisórios não apontam para músicas aleatórias; em desenvolvimento marcar como pendentes e não publicar antes de substituir.

## 10. Térreo — Lacre de Ouro

- Base da escada da mesma faculdade, com envelope no cenário.
- Após a última descida, mostrar o envelope com a ação “Abrir a carta”. A mensagem sobre a primeira conversa foi removida a pedido do responsável.
- Envelope interativo: tocar/clicar para abrir; carta clássica, legível, em HTML/CSS, não imagem de texto. Aparecimento progressivo por parágrafos, com tempo de leitura confortável e modo de revelar tudo para movimento reduzido/acessibilidade.
- A carta em si é a mensagem de feliz aniversário. Não criar uma nova declaração de aniversário separada como requisito.
- Ao terminar a revelação do último parágrafo, disparar uma única animação de confetes, serpentinas e balões subindo. Reduzir partículas em aparelhos limitados e usar uma composição estática em movimento reduzido. Não depender de áudio. Reler a carta e recarregar após a conclusão preservam a leitura sem repetir a festa.
- A experiência é considerada concluída após todos os parágrafos estarem visíveis; liberar revisitação e opção de reiniciar. A carta continua disponível para leitura.
- Revisitação com seleção direta de qualquer ambiente; não exigir repetir desde o topo. Reinício geral confirma e limpa dados do projeto, retorna à introdução.

## 11. Estado e recuperação

Estado persistente com versão de schema em localStorage, sem armazenar segredos: etapa/andar, presente aberto, transição recuperável, flag de conclusão, placar do jogo, histórico e ciclo de tarot, tiragem pendente. Ao revisitar, reiniciar a interface e seleção de roupas; preservar apenas o placar e o histórico/estado útil da tiragem entre os minijogos. O painel de revisitação e a conclusão também permanecem salvos. Tratar JSON corrompido, storage bloqueado e versão incompatível sem tela branca. O site continua funcional sem persistência, informando se apropriado.

Proibir acesso comum a atalhos na primeira jornada; navegação do browser/reload não deve liberar andares não visitados. Por ser site público e estático, isso não é controle de segurança nem proteção de segredos.

## 12. Critérios de entrega

- Todos os seis ambientes e cinco transições aprovados visualmente, nas orientações mobile e desktop.
- Fluxo principal e fluxo de pular todos os minijogos funcionam.
- Arraste, placar e regras de jogo testados. No Tarot, testar o embaralhamento em cada tiragem, a revelação automática após a terceira escolha, cinco tiragens sem repetição, reload e revisitação.
- Spotify confirma saída e mantém progresso. No térreo, o envelope abre, a folha se desdobra e a festa acontece uma vez após a leitura. Revisitação e reinício funcionam.
- Nenhuma interação essencial depende de hover, áudio, instalação de aplicativo ou tela horizontal.
- Sem placeholders não aprovados ou links inexistentes em produção. Sem erros de console relevantes; falhas de assets e de WebGL/vídeo têm fallback.
- Build, lint, tipos e testes passam; README explica execução, personalização e deploy.
- Aprovação do autor para cada fase, inclusive publicação. Nenhuma publicação antecipada.
