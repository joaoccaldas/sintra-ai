import type { GuideText } from "../guidesI18n";

export const PART5: Record<string, GuideText> = {
  "higgsfield-claude-workflow": {
    title: "Como usar o Higgsfield com o Claude",
    tagline: "Conecte os modelos de imagem e vídeo do Higgsfield ao Claude via MCP e dirija gerações cinematográficas de dentro de uma conversa.",
    sections: [
      {
        heading: "O que é o Higgsfield, afinal",
        body: "O Higgsfield é uma plataforma de mídia generativa construída sobre mais de 30 modelos de imagem e vídeo, organizados em ferramentas específicas em vez de uma única caixa de prompt genérica. As principais são o Cinema Studio (movimentos de câmera, iluminação e composição de planos inspirados em técnicas reais de cinematografia), o SOUL ID (um personagem de IA consistente e reutilizável entre gerações), o Higgsfield Audio (geração de som e voz para acompanhar o vídeo) e o Sora 2 Enhancer (uma etapa de pós-processamento que melhora a coerência e a fidelidade de clipes gerados pelo Sora). A proposta da plataforma é que um bom vídeo de IA precisa de controle cinematográfico, não só de um modelo de difusão melhor.",
        tip: "Pense no Higgsfield como um kit de direção em cima de vários modelos de vídeo, e não como um modelo único que você escolhe pelo nome.",
      },
      {
        heading: "Conectando o Higgsfield ao Claude via MCP",
        body: "O Higgsfield oferece um servidor MCP (Model Context Protocol) hospedado em https://mcp.higgsfield.ai/mcp, o que permite ao Claude chamar as ferramentas de geração direto na conversa, sem você precisar trocar de aplicativo. Adicione-o uma vez pelo terminal: `claude mcp add --transport http --scope user higgsfield https://mcp.higgsfield.ai/mcp`. A opção `--scope user` deixa a conexão disponível em todos os seus projetos, não só na pasta atual. Funciona do mesmo jeito no chat web do Claude.ai, no Claude Cowork e no Claude Code.",
        tip: "Se você só precisa do Higgsfield em um projeto, tire o `--scope user` e rode o mesmo comando de dentro da pasta desse projeto.",
      },
      {
        heading: "Autenticação: nenhuma chave de API para gerenciar",
        body: "Ao contrário da maioria das integrações MCP, que pedem para você gerar e colar uma chave de API, o servidor do Higgsfield autentica por um fluxo OAuth no navegador. Na primeira vez em que o Claude tenta usar uma ferramenta do Higgsfield, abre-se um login no seu navegador; depois que você aprova, a sessão fica guardada e é reaproveitada nas próximas chamadas. Não há chave para copiar, trocar periodicamente ou publicar sem querer num repositório: a autenticação fica na sua conta do Higgsfield, não num arquivo de configuração.",
      },
      {
        heading: "Gerando a partir de um pedido em linguagem natural",
        body: "Depois de conectado, você descreve o que quer em linguagem natural e o Claude encaminha o pedido para a ferramenta certa do Higgsfield — você não precisa saber qual dos mais de 30 modelos escolher. Para uma imagem: \"Gere um retrato SOUL ID de um personagem narrador calmo, sob luz natural suave, e depois me dê três variações com ângulos de câmera diferentes\". Para vídeo: \"Use o Cinema Studio para criar um travelling de 10 segundos por uma feira de rua iluminada por neon, luz de fim de tarde, aproximação lenta (dolly-in)\". Para áudio: \"Acrescente uma ambientação sonora de 'café num dia de chuva' a esse último clipe\". O Claude cuida das idas e vindas — refinar o prompt, repetir uma geração que falhou ou passar a saída de vídeo para a ferramenta de áudio — dentro da mesma conversa.",
        tip: "Seja específico na linguagem de câmera (dolly-in, travelling, contra-plongée): o Cinema Studio responde bem ao vocabulário real da cinematografia, não só a adjetivos visuais.",
      },
      {
        heading: "Resolução, duração e limites da plataforma",
        body: "Os limites de geração do Higgsfield quando este guia foi escrito (2026): imagens de até 4K e clipes de vídeo de até 15 segundos — confira os limites atuais no site do Higgsfield. Esses limites valem qualquer que seja o modelo que atende o pedido; por isso, planeje sequências com vários planos como gerações separadas de 15 segundos, unidas depois na edição, em vez de esperar um clipe longo e contínuo. A consistência do SOUL ID funciona melhor dentro de uma mesma sessão: para um personagem que precisa reaparecer em muitas gerações ao longo do tempo, salve e reutilize a referência do SOUL ID em vez de descrever o personagem do zero a cada vez.",
      },
      {
        heading: "Dicas de produção e onde isso se encaixa",
        body: "Use o Higgsfield pelo Claude para storyboards, rascunhos de criativos publicitários, conceitos de vídeo para redes sociais e prévias rápidas para clientes — situações em que a velocidade de iteração importa mais que um resultado final perfeito quadro a quadro. Para entregas finais, trate o vídeo gerado por IA como um primeiro corte: revise erros de continuidade (ponto fraco conhecido de todos os modelos de vídeo atuais em sequências mais longas), confira a sincronia do áudio se você acrescentou o Higgsfield Audio separadamente e mantenha uma etapa de edição humana antes de publicar qualquer coisa. Como a conexão MCP é vinculada à conta, o uso e a cobrança acontecem na sua conta do Higgsfield, não no Claude — consulte a página de preços do próprio Higgsfield para os custos atuais.",
      },
    ],
    relatedLabels: ["Conceitos: MCP", "IA multimodal: imagens, documentos e visão", "Construa seu primeiro agente de IA"],
  },

  "ai-scratch-game-pipeline": {
    title: "Crie e teste automaticamente um jogo de Scratch com IA",
    tagline: "Da ideia a um arquivo .sb3 de verdade, e depois um agente de navegador que joga o jogo usando visão computacional: o pipeline completo.",
    sections: [
      {
        heading: "Dois ciclos de IA separados, não um só",
        body: "Este pipeline tem duas metades distintas, que usam a IA de formas muito diferentes. A primeira fase é generativa: um LLM (o Claude) transforma uma ideia vaga num documento de design, nos desenhos dos sprites e num arquivo de projeto Scratch funcionando — quase tudo geração de uma vez, com uma pessoa ou um agente juntando as peças. A segunda fase é agêntica: um agente que controla o navegador abre o jogo pronto no player do Scratch, tira capturas de tela, raciocina sobre o que vê e envia comandos de teclado num ciclo — percepção e ação, repetidas, sem roteiro fixo. Trate-as como sistemas separados. Construir o jogo não exige o agente de navegador; testá-lo não exige gerar a arte de novo.",
        tip: "Faça a primeira fase funcionar com um jogo que você monta e confere manualmente. Não construa o testador autônomo para um jogo que você ainda não confirmou que dá para jogar.",
      },
      {
        heading: "Da ideia a um documento de design que um agente consegue executar",
        body: "Jogos de Scratch fracassam como alvo de geração por IA quando a ideia continua vaga: \"um jogo de plataforma\" não dá nada concreto ao agente. Exija um documento de design com: a condição de vitória/derrota numa única frase, os controles exatos (quais teclas e o que cada uma faz), uma lista fechada de sprites (nome, papel, quantas fantasias cada um precisa, aproximadamente, para a animação) e o número de fases. Um prompt como \"crie um jogo de desviar numa única tela: o jogador se move para a esquerda e para a direita com as setas, desvia de objetos que caem, perde ao colidir, pontuação = segundos sobrevividos\" dá ao Claude tudo de que ele precisa para nomear os sprites, planejar as variáveis (pontuação, estado do jogo) e definir a lógica dos blocos — antes de existir qualquer arte ou código.",
      },
      {
        heading: "Gerando sprites e cenários",
        body: "Peça ao modelo de imagem fantasias individuais com fundo transparente, e não uma cena pronta: o próprio Scratch sobrepõe os sprites ao cenário, e um sprite com o fundo embutido não consegue passar por cima de nada de forma convincente. Peça cada fantasia como um PNG quadrado (o Scratch redimensiona à vontade, mas o formato quadrado evita distorção), de 2 a 4 quadros por sprite animado (parado e um ou dois quadros de movimento — a troca de fantasias do Scratch cuida do resto) e o cenário como uma imagem única do tamanho do palco, à parte. Mantenha o mesmo prompt de estilo artístico em todos os elementos de um projeto: estilos desencontrados são o jeito mais rápido de fazer um jogo de IA bem construído parecer inacabado.",
        tip: "Gere o cenário por último, depois de ver o estilo dos sprites: é mais fácil adequar o fundo aos personagens do que o contrário.",
      },
      {
        heading: "Como o Scratch representa um jogo de verdade",
        body: "Um projeto Scratch não é código no sentido tradicional: é uma árvore JSON que descreve os sprites e os scripts de blocos ligados a eles. Cada sprite (e o palco) é um \"target\" com suas fantasias, sons, variáveis e um dicionário `blocks`: um mapa plano de ID do bloco para o objeto do bloco, ligados em scripts por ponteiros `next`/`parent`, e não por aninhamento. Um bloco como \"mova 10 passos\" é `{ opcode: \"motion_movesteps\", inputs: { STEPS: [1, [4, \"10\"]] }, next: <id-do-próximo-bloco>, parent: <id-do-bloco-chapéu> }`. Isso importa porque significa que o agente não precisa entender a interface de arrastar e soltar do Scratch para construir um jogo: precisa entender essa estrutura de grafo, que é só JSON.",
      },
      {
        heading: "Escrevendo o project.json e empacotando o .sb3",
        body: "Um arquivo `.sb3` é um ZIP com um `project.json` e todos os arquivos de fantasias e sons, cada um nomeado `<md5-dos-próprios-bytes>.<ext>` e referenciado no JSON por esse mesmo hash. O padrão prático de construção: escreva um pequeno script (Python ou Node — é só manipulação de JSON e ZIP, sem biblioteca específica do Scratch) que (1) calcula o md5 de cada PNG de sprite gerado e o renomeia, (2) monta o array `targets` — um objeto por sprite mais o palco — com `costumes` apontando para esses nomes com hash, (3) constrói o dicionário `blocks` de cada sprite a partir da lógica do documento de design (um padrão \"quando a bandeira verde for clicada → sempre → verificar teclas → mover\" é um punhado de objetos de bloco ligados) e (4) compacta o `project.json` com todos os arquivos na raiz do ZIP, sem subpastas. Vale validar contra o JSON Schema oficial (`sb3_schema.json`, no repositório do parser da Scratch Foundation) antes de confiar que um arquivo montado à mão vai abrir.",
        tip: "Monte e abra primeiro o projeto mais simples possível — um sprite, um script \"mover com a seta\" — antes de gerar qualquer coisa complexa. É muito mais fácil depurar um grafo de blocos malformado com cinco blocos do que com cinquenta.",
      },
      {
        heading: "Carregando o jogo pronto no scratch.mit.edu",
        body: "O menu Arquivo do editor web do Scratch tem a opção \"Carregar do seu computador\", que aceita qualquer `.sb3` válido. É aí que o jogo passa para um jogador humano, e é também assim que você deve confirmar que o arquivo gerado por IA funciona antes de montar qualquer teste automatizado. Se o arquivo não abrir, o erro costuma ser uma incompatibilidade com o esquema (um campo obrigatório faltando num target ou num bloco), e não um problema no formato ZIP; validar contra o JSON Schema antes pega a maioria desses casos antes mesmo de tentar carregar. O TurboWarp — um runtime compatível com o Scratch muito usado — também abre arquivos `.sb3` e vale a pena conhecer se você precisar iterar mais rápido do que no editor oficial, mas confira a situação atual do projeto antes de depender dele para algo em produção.",
      },
      {
        heading: "Montando um agente de navegador para jogar",
        body: "A metade de testes deste pipeline é um agente comum de automação de navegador apontado para o player do Scratch, nada específico do Scratch. O Claude controlando o Playwright — pelo servidor MCP do Playwright ou pelas ferramentas de Computer Use da Anthropic — é hoje o padrão bem documentado para isso: o agente recebe ferramentas para navegar, capturar a tela, clicar e enviar teclas, e o Claude decide o que chamar. Aponte-o para a página do player do projeto (ou carregue o arquivo num player local, se não quiser publicar o projeto para testá-lo) e dê uma tarefa clara: \"clique na bandeira verde para começar e jogue para sobreviver o máximo possível usando as setas\".",
      },
      {
        heading: "Lendo o jogo pelos pixels, não por uma API de depuração",
        body: "O Scratch não expõe console nem API de inspeção de estado a um script de navegador externo: tudo o que o agente sabe sobre o jogo precisa vir do que a captura de tela mostra. É uma tarefa real de visão computacional, não um atalho: o agente precisa olhar o palco e determinar a posição dos sprites, se há uma tela de fim de jogo ou um placar visível e se algo mudou desde o último quadro. A visão do Claude faz isso direto na captura bruta — na maioria dos jogos 2D simples de Scratch não é preciso uma etapa separada de OCR ou de detecção de objetos, porque sprites e placares costumam ser visualmente distintos e o texto do placar normalmente é um objeto de texto desenhado no próprio palco.",
        tip: "Recorte a captura só para o palco antes de enviá-la ao modelo: tirar o editor de blocos e os menus reduz o ruído e torna a leitura do estado mais confiável.",
      },
      {
        heading: "Fechando o ciclo: perceber, decidir, agir",
        body: "O ciclo de jogo é: captura de tela → envio ao Claude com um prompt que descreve o objetivo atual e os controles → o Claude devolve uma decisão (qual tecla apertar, ou \"não fazer nada neste quadro\") → o Playwright envia a tecla → espera um intervalo curto e fixo → nova captura. É o mesmo padrão de percepção e ação documentado para automação de jogos com computer use em geral: nenhum código específico do jogo, só um modelo de visão raciocinando sobre os pixels a cada ciclo. Deixe o intervalo curto o bastante para reagir a um jogo rápido, mas longo o bastante para que cada captura mostre um estado realmente diferente — num jogo simples de tela única, algumas centenas de milissegundos por ciclo são um bom ponto de partida para ajustar.",
      },
      {
        heading: "Transformando partidas de teste em relatórios de bugs",
        body: "Rode o ciclo perceber-decidir-agir por um número fixo de ciclos ou até detectar o fim do jogo, e depois peça ao Claude um resumo da partida: o jogo chegou a um fim claro? Algum sprite pareceu travado ou inalcançável? A pontuação se comportou como esperado? Algo quebrou visualmente (sprite sumido, ordem de camadas errada)? Peça isso como saída estruturada — uma lista curta de verificações aprovado/reprovado mais observações livres — para que partidas repetidas sejam comparáveis. Assim, o que seria só uma demonstração curiosa vira uma etapa real de controle de qualidade: pegar um sprite travado ou uma condição de vitória impossível antes que uma pessoa abra o projeto.",
      },
      {
        heading: "Ferramentas — e uma que não se encaixa aqui",
        body: "O Claude é a ferramenta certa para as duas metades: gerar o documento de design, raciocinar sobre o grafo de blocos e conduzir o ciclo de jogo por visão. O Playwright (pelo servidor MCP dele ou pelo padrão de Computer Use da Anthropic) é o mecanismo real de controle do navegador — não existe ferramenta de automação específica do Scratch que faça isso. Se você quer um pipeline totalmente auto-hospedado ou com pesos abertos, os modelos Hermes da Nous Research (ajustes do Llama com pesos abertos, treinados para uso de ferramentas) são um substituto razoável para a metade de geração, mas confira os termos de licença atuais antes de uso comercial. Uma observação direta: o OpenClaw é um projeto real e ativo, mas é um gateway que liga aplicativos de mensagem a agentes (WhatsApp/Telegram/Slack a um backend de IA) — não é ferramenta de visão computacional nem de teste em navegador, e não faz parte deste pipeline, apesar de o nome sugerir.",
      },
      {
        heading: "Referência de formato para IA: guia rápido do project.json",
        body: "Para um agente que constrói ou analisa um arquivo Scratch diretamente — nível superior: `targets` (array, palco + sprites), `monitors` (mostradores de variáveis visíveis), `extensions` (IDs das extensões usadas, por exemplo `pen`), `meta` (semver + versão da VM). Cada **target**: `isStage`, `name`, `variables`/`lists`/`broadcasts` (dicionários indexados por ID), `blocks` (dicionário indexado pelo ID do bloco), `costumes`/`sounds` (arrays, cada item com `name`, `md5ext` e dimensões), `currentCostume`, mais os campos exclusivos de sprite `x`/`y`/`size`/`direction`/`visible`/`rotationStyle`/`draggable`. Cada **bloco**: `opcode` (por exemplo `event_whenflagclicked`, `motion_movesteps`, `control_forever`, `sensing_keypressed`), `next`/`parent` (ponteiros para IDs de bloco, ou null), `inputs` (dicionário de blocos repórter encaixados ou valores literais), `fields` (valores de menus suspensos e nomes de variáveis), `shadow` (booleano) e `topLevel` (booleano, com posição `x`/`y` no palco quando verdadeiro). O esquema oficial fica no repositório do parser da Scratch Foundation, como `sb3_schema.json` — valide contra ele em vez de adivinhar o formato.",
      },
    ],
    relatedLabels: ["Conceitos: agentes de IA", "Conceitos: IA multimodal", "Construa seu primeiro agente de IA"],
  },
};
