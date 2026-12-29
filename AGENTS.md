# Instruções permanentes ao Codex

## 1. Escopo e autoridade

Leia PRD.md e DESIGN.md antes de alterar o projeto. O responsável já aprovou o conceito e a estratégia técnica, mas não aprovou assets, aparência específica ou implementação. Execute UMA etapa por vez; solicite aprovação explícita antes de avançar. Não interprete silêncio como autorização. Não modifique essas decisões sem registrar a solicitação e a confirmação do responsável.

Trabalhe em uma nova pasta de projeto no Windows/VS Code. Não acesse, altere, instale, copie ou remova arquivos de outros projetos sem necessidade e aprovação. Não publique, faça push ou configure conta/serviço externo sem aprovação da etapa de implantação. Git e Vercel são destino planejado, não conexão já configurada.

## 2. Diagnóstico e ferramentas

Use ferramentas locais quando disponíveis. Inicialmente, faça apenas inventário: Node.js/npm, Git, Blender, FFmpeg, Python (se necessário), browser, ferramentas de imagem, skills e recursos de máquina pertinentes à renderização. Verifique caminhos e versões; não alegue instalação sem evidência. Não execute instaladores, winget, alterações de PATH, instalação global ou downloads de ferramentas sem pedir aprovação prévia individual/conjunta com justificativa, fonte oficial, tamanho aproximado quando conhecido e impacto. Instalação de dependências locais do projeto integra a etapa de implementação aprovada; informe dependências e registre lockfile. Não adicione dependências desnecessárias nem segredos.

Procure skills legítimas de Emil Kowalski Design, Impeccable Design e Taste Skill já instaladas; leia as instruções aplicáveis se encontradas. Verifique também recursos de Blender/Three.js, geração de imagens, browser/Playwright e otimização. Não invente skill, caminho, plugin ou acesso. Se faltar, descreva como obter ou proponha alternativa mediante aprovação. Solicite referências/arte ao responsável quando a ferramenta necessária não estiver disponível. Sem serviços pagos sem confirmação.

## 3. Arquitetura

- Vite + React + TypeScript + CSS; GSAP para sequências quando justificar.
- Three.js/React Three Fiber e Drei apenas para o presente e elementos reais 3D. Não criar ambiente WebGL global permanente.
- Estado React ou Zustand se necessário, com schema versionado e persistência localStorage. Sem Supabase, Cloudflare, PostgreSQL, autenticação ou backend.
- Canvas Confetti opcional tecnicamente (respeitar requisitos do confete); Playwright para testes E2E; unitários com Vitest ou equivalente; lint e checagem TypeScript.
- Usar navegação de cenas com máquina de estado ou transições explícitas: intro, rooftop, floor4, floor3, floor2, floor1, ground, revisitation. Controlar transições, desbloqueios e histórico.
- Assets organizados por cena e manifestados. Carregar apenas recursos necessários; evitar dependências pesadas. Tratar carregamento/falha, modo de movimento reduzido e WebGL não suportado.
- Conteúdo pessoal vive em src/config, não espalhado pelo JSX. Todos os placeholders marcados. Não codificar dados pessoais, links falsos ou interpretações finais sem autorização.

Estrutura sugerida:
```
src/
  scenes/{Introduction,Rooftop,Dollhouse,NerdApartment,Tarot,MusicRoom,GroundFloor}/
  animations/
  components/
  config/{messages,doll-clothes,game-responses,tarot-trios,playlists,birthday-letter}.ts
  store/
  hooks/
  styles/
  lib/
public/assets/{rooftop,stairs,dollhouse,nerd-apartment,tarot,music-room,ground-floor}/
public/models/
public/transitions/
tools/blender/
tests/
docs/
```
Adaptar detalhes com justificativa. Guardar fontes de modelagem/produção de grande porte separadas dos arquivos web; avaliar armazenamento/versionamento com o responsável antes de inserir arquivos pesados no Git. Nunca versionar node_modules, caches, credenciais ou arquivos temporários. Repositório privado sugerido; site publicado é público conforme decisão. Sem analytics/tracking.

## 4. Etapas e gates

0. **Diagnóstico.** Ler documentos, confirmar ferramentas/skills, recursos e lacunas, apresentar proposta de instalação e plano de prova de conceito. Parar. Nenhum instalador, framework novo, publicação ou produção definitiva nesta etapa.
1. **Fundação e POC de escada e presente.** Após aprovação: configurar projeto, gerar conceito arquitetônico para validação; após aprovação do conceito, construir uma escada de teste em Blender (um trecho de até 3s), integrar vídeo e fallback, prototipar presente 3D com tampa/laço e chave, comprovar mobile e desktop. Mostrar preview e métricas. Parar.
2. **Terraço e transições finais.** Conceitos e assets aprovados, depois produzir layout do terraço, introdução, presente final e as cinco variações de descida com continuidade. Criar navegação base e persistência inicial. Parar.
3. **Closet.** Aprovar mockups/arte, integrar seis roupas e drag, mensagens e avanço livre. Parar.
4. **Apartamento nerd.** Aprovar mockups/arte e representação do autor; implementar jogo, regras, aleatoriedade, placar e mensagens. Parar.
5. **Tarot.** Aprovar mesa e recursos, verificar domínio público, implementar baralho, 5 trios, histórico e pergaminho. Parar.
6. **Sala musical.** Aprovar conceitos, incorporar capas autorizadas/placeholder e links configuráveis, aviso de saída, retomada. Parar.
7. **Térreo.** Aprovar conceito, integrar mensagem, envelope/carta, confetes e revisitação/reinício. Parar.
8. **Personalização e homologação.** Solicitar todos os conteúdos finais, corrigir falhas, validar fluxo completo e performance, confirmar ausência de conteúdo provisório em release. Parar.
9. **GitHub e Vercel.** Após autorização explícita, preparar repositório e deploy, verificar funcionamento no link publicado, documentar manutenção. Não publicar textos pessoais antes de confirmação.

Além dos gates acima, antes da produção definitiva de recursos gráficos de cada andar, apresentar conceito e aguardar aprovação específica. Se o usuário pedir ajustes, permaneça na etapa atual.

## 5. Testes obrigatórios e aceite

Executar scripts npm run build, checagem de tipos, lint e testes após alterações relevantes. Definir scripts npm run dev, build, preview, lint, typecheck, test e test:e2e ou equivalentes documentados. Testar em viewports móveis 360×800, 390×844, 430×932, desktop 1366×768 e 1920×1080 (ajustar para dispositivo real fornecido). Usar browser/Playwright para capturas e fluxos. Se Playwright/WebKit não estiver instalado, solicitar autorização apropriada; não alegar teste Safari real por mera emulação. Solicitar testes em celular físico durante homologação, particularmente Safari iOS e Chrome Android.

Testes:
- Introdução/presente: abertura única, recuperação de reload, chave revela; fallback WebGL.
- Escada: cinco rotas normais até 3s, ausência de saltos, cliques repetidos, preloading e falha de mídia, reload, movimento reduzido.
- Closet: drag touch/mouse, zonas de encaixe, troca de incompatíveis, mensagens, saída livre sem concluir.
- Jogo: todas 25 combinações, oponentes aleatórios, placar correto, bloqueio durante animação, preservação após voltar.
- Tarot: três posições distintas, revelação individual, pergaminho só após terceira, cinco trios distintos antes de repetição, ciclo seguinte, interrupção e recuperação, saída a qualquer momento.
- Música: dois links corretos com aviso; cancelamento continua no site; confirmação abre destino; retomada; aviso contextual após conclusão.
- Final: mensagem automática, envelope, carta por parágrafos, confete uma vez ao final, revisitação só após conclusão, reinício confirmado, estado apagado.
- E2E: jornada inteira pulando atividades; jornada inteira interagindo; revisitar; recarregar/fechar; navegação do browser; erros de assets; orientação/resizes; teclado/foco; contraste e texto não cortado.
- Medir carga inicial, tamanhos de assets e tempo de transição. 60 FPS ideal, 30 desejável em aparelhos moderados; 3 MB inicial e 2 MB/clipe são metas negociáveis. Registrar resultados, não inventar métricas ou declarar teste não executado.

## 6. Entrega de etapa

A cada gate, apresentar: objetivo, implementado, arquivos principais, capturas/preview verificável mobile/desktop, testes executados e resultados, limitações/pendências, decisões feitas e justificativas, próximos passos. Atualizar docs/STATUS.md com etapa/status, aprovação registrada, comandos e pendências; ASSET_MANIFEST.md conforme DESIGN.md. Commit local opcional conforme aprovação, sem push automático. Pedir: "Você aprova esta etapa ou deseja ajustes?" e aguardar resposta.

Não transformar uma aprovação parcial em autorização para concluir todo o projeto. Se a escada não estiver convincente, corrigir a prova de conceito primeiro. Se houver custo, ferramenta ausente ou arte inadequada, pausar e apresentar alternativas.
