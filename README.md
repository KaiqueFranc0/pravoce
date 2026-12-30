# Projeto de aniversário — guia de início

Os seis ambientes estão integrados para avaliação local. Há textos, capas e links pendentes de personalização. Veja [o relatório de testes](docs/STATUS.md) e [o manifesto de recursos](docs/ASSET_MANIFEST.md).

## Como usar

1. Na pasta já preparada, execute `npm run dev` e acesse o endereço local indicado.
2. Escolha “Continuar” e abra o presente. Depois da animação da chave, use a escada para descer a cada andar. As atividades são opcionais. No térreo, abra a carta e aguarde o último parágrafo ou use “Mostrar tudo”. A opção “Rever os andares” abre a lista dos seis ambientes. Durante a revisitação, o ícone de camadas reabre a lista. “Reiniciar experiência” pede confirmação e apaga o progresso, o placar e o histórico de Tarot deste navegador.
3. Use `npm run typecheck`, `npm run lint`, `npm run test`, `npm run test:e2e` e `npm run build` para validar. O Playwright usa Chrome instalado e WebKit em .local/browsers. Para conferir o build, execute `npm run preview`.

Para medir a versão de produção após o build, execute `node tools/measure.mjs`. O script inicia uma prévia temporária em 127.0.0.1:4174, usa o Chrome instalado e imprime uma linha por resolução. Os testes de navegador usam a porta 4173 e salvam capturas em `.local/preview/`.

## Personalização do encerramento

Edite [birthday-letter.ts](src/config/birthday-letter.ts). O campo `arrival` contém a mensagem da escada e cada item de `paragraphs` corresponde a um parágrafo da carta. Mantenha `provisional` ativo até a aprovação dos textos pessoais. O áudio não é necessário. Com movimento reduzido, a carta aparece inteira e os confetes ficam estáticos. O controle “Ativar animações” permite ver a abertura em movimento.

## Produção local dos recursos de teste

Os arquivos web já estão em `public/`. Não é necessário renderizá-los para testar. Os scripts em `tools/blender/` pressupõem a raiz do projeto como diretório atual, Blender 4.5 LTS e a pasta `.local/render/`. Para reconstruir, passe `-b --factory-startup --python-exit-code 1 -P tools/blender/build.py -- stairs` ao Blender. Substitua `stairs` por `stairs preview` para seis quadros de estudo, `roof` para os dois enquadramentos ou `gift` para o GLB e os dois estados estáticos. Esses comandos regeneram saídas existentes. Fontes .blend, quadros intermediários e ferramentas ficam fora do Git.

Para recriar a descida aprovada de 5 s, execute o Blender com `-b --factory-startup --python-exit-code 1 -P tools/blender/door.py -- movie` e depois com `-b --factory-startup --python-exit-code 1 -P tools/blender/variants.py -- variants`. Os dois comandos geram os quadros em `.local/door-film/`. Execute `node tools/encode-floors.mjs` para codificar os cinco destinos em MP4, WebP animado e imagens estáticas. Os arquivos web ficam em `public/transitions/floors/`. O primeiro trecho permanece diretamente em `public/transitions/`. Para medir as cinco descidas no Brave em vez do Chrome, indique o caminho do executável em `BRAVE_PATH` apenas no processo de medição.

## Documentos

- PRD.md — requisitos funcionais e experiência completa.
- DESIGN.md — direção artística, produção visual, enquadramento e animações.
- AGENTS.md — instruções permanentes para o desenvolvimento.
- PROMPT_INICIAL.md — primeiro comando para o Codex.

## Conteúdos pessoais que serão fornecidos depois

- Mensagens após a abertura da chave (se desejadas), introduções e textos do jogo.
- Seis peças do closet e suas mensagens; versões iniciais provisórias podem ser criadas.
- Representação do autor no jogo (referência visual opcional).
- Cinco trios de tarot e suas interpretações.
- Títulos, capas autorizadas, descrições e links oficiais das duas playlists.
- Aviso ao abrir Spotify e mensagem sobre a escada.
- Carta de aniversário em parágrafos.

Não é necessário ter esses conteúdos definitivos para aprovar a prova de conceito. O Codex deverá utilizar placeholders claramente identificados e concentrá-los em arquivos de configuração. Não publique antes da aprovação final do responsável.

A experiência é pública por escolha do responsável: quem obtiver o endereço poderá visualizar os textos e recursos. Evite colocar dados pessoais sensíveis no repositório ou no site. Um repositório privado é recomendado como padrão de trabalho, sem tornar o site publicado privado.
