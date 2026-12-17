import type { ToolText } from "../toolsI18n";

export const PT_1: Record<string, ToolText> = {
  claude: {
    tagline: "O assistente de IA da Anthropic para análise, escrita e programação",
    description: "Claude é o principal assistente de IA da Anthropic, conhecido pelo raciocínio cuidadoso, pela análise de documentos longos e por respostas seguras e honestas. O Claude.ai tem um plano gratuito e uma assinatura Pro com acesso aos modelos Claude mais capazes, envio de arquivos e Projetos, que guardam contexto entre conversas.",
    highlight: "Raciocínio de primeira linha sobre textos longos, com forte foco em segurança e honestidade.",
    priceNote: "Plano gratuito · $20/mês Pro · $25/mês Team",
  },
  chatgpt: {
    tagline: "O assistente de IA da OpenAI, usado por mais de 200 milhões de pessoas",
    description: "O ChatGPT é o assistente de IA mais usado do mundo. Roda no GPT-5.5 Instant (padrão desde maio de 2026), com GPT-5.5 e GPT-5.5 Thinking nos planos pagos. Aceita texto, imagem, voz e arquivos e oferece GPTs personalizados, interpretador de código, navegação na web e geração de imagens — tudo numa só interface.",
    highlight: "O assistente de IA mais usado, com o conjunto de recursos mais amplo entre os produtos para o consumidor.",
    priceNote: "Plano gratuito · $20/mês Plus · $25/mês Team",
  },
  gemini: {
    tagline: "O assistente de IA do Google, com Busca em tempo real e contexto de até 2 milhões de tokens",
    description: "O Gemini é o assistente de IA do Google para o consumidor, movido pela família de modelos Gemini 3.x. Integra-se ao Google Workspace (Docs, Planilhas, Gmail), aceita arquivos e imagens e pode basear as respostas em resultados ao vivo da Busca. O Gemini Advanced libera o Gemini 3.1 Pro, com janela de contexto de 2 milhões de tokens.",
    highlight: "Integração profunda com a Busca do Google e janela de contexto muito longa no plano Advanced.",
    priceNote: "Plano gratuito · $19.99/mês Advanced (Google One AI Premium)",
  },
  copilot: {
    tagline: "O assistente de IA da Microsoft, com GPT-5.5 e busca ao vivo no Bing",
    description: "O Microsoft Copilot usa os modelos GPT-5.5 da OpenAI e o índice em tempo real do Bing para dar respostas atualizadas, com fontes. Está integrado ao Windows 11, ao Edge, ao Microsoft 365 e ao Teams, o que o torna a camada de IA padrão do ecossistema Microsoft para centenas de milhões de usuários.",
    highlight: "Nativo no Windows e no Microsoft 365, com respostas apoiadas no Bing em tempo real.",
    priceNote: "Gratuito · $30/mês Copilot para Microsoft 365",
  },
  grok: {
    tagline: "O assistente da xAI, com dados em tempo real do X/Twitter e geração de imagens Aurora",
    description: "O Grok é o assistente de IA da xAI integrado à plataforma X (antigo Twitter), com acesso único ao fluxo de dados em tempo real do X. O Grok 4.1 está disponível para todos; o Grok 4.3 Beta (abr. 2026) acrescenta compreensão de vídeo e raciocínio aprimorado. O app independente gera imagens com o Aurora. O Grok costuma ter menos restrições de conteúdo que os outros grandes assistentes.",
    highlight: "Noção única do que está acontecendo agora, graças ao acesso ao vivo aos dados do X/Twitter.",
    priceNote: "Gratuito no X (limitado) · $8/mês X Premium para acesso completo",
  },
  "meta-ai": {
    tagline: "O assistente gratuito da Meta, dentro do WhatsApp, Instagram e Facebook",
    description: "A Meta AI roda no Llama 4 e está embutida no WhatsApp, Instagram, Facebook e Messenger, alcançando mais de 3 bilhões de usuários ativos por mês. O app web independente gera imagens com o Imagine e faz buscas na web em tempo real. É um dos poucos grandes assistentes totalmente gratuitos, sem assinatura.",
    highlight: "Assistente totalmente gratuito, presente nas redes da Meta — inclusive no WhatsApp que você já usa.",
    priceNote: "Gratuito",
  },
  "le-chat": {
    tagline: "O assistente europeu da Mistral AI: rápido e com foco em privacidade",
    description: "O Le Chat é a interface de chat da Mistral AI para pessoas e empresas, rodando nos modelos de ponta da Mistral, como o Mistral Large 2 e o multimodal Pixtral. Construído com os padrões europeus de privacidade em mente, faz buscas na web e tem um plano gratuito generoso — popular entre quem se preocupa com privacidade e entre empresas europeias.",
    highlight: "Assistente europeu rápido, em conformidade com o RGPD e com bom suporte a vários idiomas.",
    priceNote: "Plano gratuito · €14.99/mês Pro",
  },
  jasper: {
    tagline: "Assistente de escrita com IA feito para equipes de marketing e marca",
    description: "O Jasper é uma plataforma de escrita com IA feita para equipes de marketing, com treino da voz da marca, fluxos de campanha e modelos para anúncios, posts de blog, e-mails e redes sociais. O recurso Brand Voice aprende o tom da empresa e o aplica de forma consistente em todo o conteúdo gerado.",
    highlight: "O treino de Brand Voice garante que todo conteúdo soe como a sua marca.",
    priceNote: "A partir de $49/mês Creator · $69/mês Pro · Enterprise sob consulta",
  },
  "copy-ai": {
    tagline: "Plataforma de IA para vendas e marketing que gera textos em escala",
    description: "O Copy.ai começou como ferramenta de redação publicitária e virou uma plataforma de IA de go-to-market, que automatiza prospecção de vendas, fluxos de conteúdo e operações de marketing em escala. Oferece mais de 90 modelos de texto, um construtor de fluxos em várias etapas e integrações com CRMs e plataformas de marketing.",
    highlight: "Foi além da redação e virou uma plataforma completa de automação comercial.",
    priceNote: "Plano gratuito · $49/mês Starter · $249/mês Advanced",
  },
  grammarly: {
    tagline: "Assistente de escrita com IA para gramática, clareza e tom (em inglês)",
    description: "O Grammarly é o principal assistente de escrita com IA para revisão gramatical em tempo real, sugestões de estilo e ajustes de tom. A camada generativa GrammarlyGO acrescenta geração de texto, reescrita e ideias diretamente no navegador, no Google Docs, no Microsoft Word e no e-mail. Usado por mais de 30 milhões de pessoas por dia.",
    highlight: "Mais de 30 milhões de usuários diários confiam nas sugestões de gramática e clareza em tempo real.",
    priceNote: "Gratuito · $12/mês Premium · $15/mês Business",
  },
  "notion-ai": {
    tagline: "Escrita e perguntas com IA dentro do seu espaço no Notion",
    description: "O Notion AI acrescenta IA generativa ao espaço de trabalho do Notion: rascunhar, editar, resumir e fazer perguntas sobre páginas e bancos de dados. O recurso de perguntas e respostas pesquisa todo o espaço conectado e encontra na hora respostas em atas de reunião, documentos e wikis.",
    highlight: "Perguntas e respostas em todo o espaço de trabalho, com respostas de qualquer página na hora.",
    priceNote: "Plano gratuito do Notion · $10/mês por membro pelo complemento de IA",
  },
  writesonic: {
    tagline: "Plataforma de conteúdo com IA para artigos de SEO, anúncios e landing pages",
    description: "O Writesonic é uma plataforma de conteúdo com IA que combina um assistente de escrita com um redator de artigos otimizado para SEO. O Chatsonic acrescenta busca na web em tempo real à conversa. Cobre posts de blog, anúncios, descrições de produto e landing pages, com integração ao Surfer SEO para melhorar o posicionamento.",
    highlight: "A integração com o Surfer SEO otimiza os artigos para os buscadores.",
    priceNote: "Plano gratuito · A partir de $20/mês Individual · $99/mês Teams",
  },
  quillbot: {
    tagline: "Ferramenta de IA para parafrasear, resumir e revisar gramática",
    description: "O QuillBot é especializado em paráfrase com IA, com vários modos de escrita (Padrão, Fluência, Formal, Criativo, Acadêmico), além de resumidor de documentos, revisor gramatical e gerador de citações. Muito usado por estudantes, pesquisadores e criadores de conteúdo para reescrever e condensar textos.",
    highlight: "Vários modos de paráfrase dão controle fino sobre tom e formalidade.",
    priceNote: "Plano gratuito · $9.95/mês Premium",
  },
  wordtune: {
    tagline: "Companheiro de escrita com IA que reescreve, resume e enriquece textos",
    description: "O Wordtune é um companheiro de escrita com IA que sugere reescritas em tempo real para melhorar clareza, tom e concisão. Diferente dos corretores gramaticais, reescreve frases inteiras para torná-las mais convincentes. O recurso Spices gera complementos factuais, analogias e exemplos para enriquecer qualquer rascunho.",
    highlight: "O recurso Spices acrescenta fatos e analogias para enriquecer qualquer rascunho.",
    priceNote: "Grátis 10 reescritas/dia · $13.99/mês Advanced · $19.99/mês Unlimited",
  },
  cursor: {
    tagline: "Editor de código com IA no centro, baseado no VS Code e com contexto profundo do projeto",
    description: "O Cursor é um fork do VS Code que coloca a IA no centro da programação. O Composer faz edições em vários arquivos a partir de um único prompt, e o painel de chat responde perguntas sobre todo o código usando embeddings. Integra modelos da Anthropic, da OpenAI e do Google e virou a IDE de IA que mais cresce.",
    highlight: "O Composer faz edições com IA em vários arquivos do projeto de uma vez.",
    priceNote: "Plano gratuito · $20/mês Pro · $40/mês Business",
  },
  "github-copilot": {
    tagline: "Assistente de programação com IA integrado ao GitHub e às principais IDEs",
    description: "O GitHub Copilot é o assistente de programação com IA mais adotado, integrado ao VS Code, Visual Studio, IDEs da JetBrains e ao editor web do GitHub. Oferece sugestões no próprio código, chat lateral, resumos de pull requests e o Copilot Workspace para tarefas de programação autônomas em várias etapas. Usa o GPT-5.5 da OpenAI e o Claude Sonnet 4.6.",
    highlight: "O assistente de programação com IA mais adotado, com integração nativa às IDEs.",
    priceNote: "Gratuito para estudantes e mantenedores de código aberto verificados · $10/mês Individual · $19/mês Business",
  },
  windsurf: {
    tagline: "IDE de programação com IA agêntica e o Cascade, que conclui tarefas sozinho",
    description: "O Windsurf (da Codeium) é uma IDE com IA no centro, com o Cascade, um sistema agêntico que planeja e executa sozinho tarefas de programação em várias etapas. Diferente das ferramentas de autocompletar, o Cascade lê a saída do terminal, roda comandos e repete até concluir a tarefa — um dos ambientes de programação mais autônomos disponíveis.",
    highlight: "O ciclo agêntico do Cascade lê o terminal e repete até a tarefa ficar pronta.",
    priceNote: "Plano gratuito · $15/mês Pro · $60/mês Teams",
  },
  replit: {
    tagline: "IDE no navegador com agentes de IA que criam e publicam apps completos",
    description: "O Replit é um ambiente de programação na nuvem para escrever, rodar e publicar código direto do navegador. O Replit Agent recebe um pedido em linguagem simples e monta sozinho um app completo: instala dependências, configura bancos de dados e publica num endereço ao vivo — sem instalar nada no computador.",
    highlight: "Crie e publique apps completos a partir de um pedido em linguagem simples, tudo no navegador.",
    priceNote: "Plano gratuito · $25/mês Core · $40/mês Teams",
  },
  tabnine: {
    tagline: "Autocompletar de código com IA e foco em privacidade, local ou na nuvem",
    description: "O Tabnine é uma ferramenta de autocompletar código com IA que prioriza a privacidade do desenvolvedor, com opções de modelo que rodam totalmente no dispositivo, além de modelos na nuvem. Funciona com as principais IDEs e mais de 80 linguagens. O plano corporativo permite treinar um modelo personalizado no código privado da empresa.",
    highlight: "A opção de modelo no dispositivo mantém o seu código totalmente privado, sem passar pela nuvem.",
    priceNote: "Plano gratuito · $12/mês Pro · Enterprise sob consulta",
  },
};
