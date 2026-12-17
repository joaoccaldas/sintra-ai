import type { ToolText } from "../toolsI18n";

export const PT_4: Record<string, ToolText> = {
  l2p: {
    tagline: "Gerador de imagens da Tencent no espaço de pixels — sem artefatos de VAE, qualidade nativa em 1K",
    description: "O L2P (Latent-to-Pixel), da Tencent YouTu Research, contorna o gargalo de compressão do VAE dos modelos de difusão comuns e gera as imagens direto no espaço de pixels. Congelando uma base de difusão latente de 6 bilhões de parâmetros e treinando só camadas adaptadoras rasas, transfere tudo o que o modelo aprendeu para a geração nativa em 1024×1024, sem desvio de cor nem desfoque do espaço latente. Pesos no Hugging Face; há nós para ComfyUI prontos para usar.\n\n**Passo a passo:** 1) `git clone https://github.com/TencentYoutuResearch/T2I-L2P`. 2) Baixe os pesos: `huggingface.co/zhen-nan/L2P`. 3) `pip install -r requirements.txt`. 4) Rode o script de inferência com um prompt e a resolução desejada. 5) Ou instale os nós para ComfyUI (rebels-l2p ou gjnave/ggf-ltp-zimage). **VRAM:** 8 GB (512px) · 24 GB recomendados para 1K nativo.",
    highlight: "Gerar no espaço de pixels elimina o desvio de cor e o desfoque do VAE dos modelos latentes.",
    priceNote: "Gratuito (código aberto, instalado por você) · modelo de ~20 GB em disco",
  },
  lito: {
    tagline: "Da Apple: de uma única foto a um modelo 3D com iluminação e reflexos que mudam com o ângulo",
    description: "O LiTo (Surface Light Field Tokenization) é um modelo da Apple ML Research (ICLR 2026) que reconstrói um objeto 3D completo, com aparência que muda conforme o ângulo — reflexos especulares, efeito Fresnel — a partir de uma única foto. Codifica o campo de luz da superfície em vetores latentes compactos que guardam geometria e iluminação. Diferente das reconstruções 3D estáticas, o resultado aparece corretamente enquanto você gira em volta do objeto.\n\n**Passo a passo:** 1) `git clone https://github.com/apple/ml-lito`. 2) Baixe o checkpoint `lito_new.ckpt` nas releases do repositório. 3) `pip install -r requirements.txt`. 4) Rode o script de inferência com uma única imagem. 5) Exporte a representação 3D para motores de jogo, apps de realidade aumentada ou efeitos visuais. Demonstrações em apple.github.io/ml-lito.",
    highlight: "Extrai de uma foto um modelo 3D com reflexos e iluminação corretos em qualquer ângulo.",
    priceNote: "Gratuito (código + checkpoint no GitHub, licença da Apple ML Research)",
  },
  panoworld: {
    tagline: "De uma planta baixa a um tour 3D navegável pela casa toda, com troca de estilo",
    description: "O PanoWorld (arXiv, maio de 2026) gera tours virtuais 3D navegáveis e consistentes por vários cômodos a partir de uma planta baixa 2D. Usa geração panorâmica autorregressiva com uma memória espacial em 3D Gaussian Splatting, que evita que um cômodo \"vaze\" visualmente para o outro, e permite trocar o estilo por texto (por exemplo, de moderno para rústico). O resultado segue o formato de tours de RV por pontos usado por plataformas imobiliárias.\n\n**Status:** só o artigo de pesquisa — ainda sem código ou pesos públicos. Vale acompanhar para: tours virtuais de imóveis, geração de fases de jogos, pré-visualização de design de interiores. Artigo: arxiv.org/abs/2605.17916.",
    highlight: "Transforma uma planta baixa num tour 3D navegável por vários cômodos, com estilos de decoração intercambiáveis.",
    priceNote: "Prévia de pesquisa — pesos ainda não liberados",
  },
  "marlin-2b": {
    tagline: "Modelo de vídeo de 2B — legendas detalhadas e busca por momentos em linguagem simples",
    description: "O Marlin-2B é um modelo de visão e linguagem para vídeo, com 2 bilhões de parâmetros, ajustado a partir do Qwen3.5-2B e feito para duas tarefas de que os desenvolvedores realmente precisam: legendas detalhadas (o que aconteceu e quando, com marcações de tempo precisas ao segundo) e localização de momentos em linguagem natural (pergunte em texto simples e receba o início e o fim exatos). Com ~4–5 GB, cabe numa placa de vídeo doméstica de 6 GB, supera o Qwen2.5-VL-7B em +6,4 mIoU no TimeLens-Bench e empata com o Gemini-2.0-Flash na localização temporal.\n\n**Passo a passo:** 1) `pip install transformers`. 2) `from transformers import AutoModelForCausalLM, AutoProcessor`. 3) Carregue: `AutoModelForCausalLM.from_pretrained('NemoStation/Marlin-2B', trust_remote_code=True)`. 4) Chame `.caption(video_path)` para as marcações detalhadas ou `.find(video_path, 'sua pergunta')` para a busca em linguagem natural. **Melhor para:** indexação de vídeos, detecção de eventos e segurança, busca em gravações de reuniões, melhores momentos de esportes.",
    highlight: "Pergunte a qualquer vídeo em linguagem simples e receba o início e o fim exatos do trecho.",
    priceNote: "Gratuito (código aberto no Hugging Face) · ~4–5 GB de VRAM",
  },
  "mega-asr": {
    tagline: "Modelo de reconhecimento de fala feito para o áudio do mundo real, onde o Whisper falha",
    description: "O Mega-ASR é um modelo de reconhecimento de fala de código aberto feito para áudio do mundo real — ruído, fala distante, eco, reverberação, defeitos de gravação, distorção eletrônica e cortes de transmissão —, cobrindo 54 cenários acústicos combinados num único modelo. Construído sobre o Whisper com roteamento LoRA, reduz em até 30% a taxa de erro de palavras em relação ao estado da arte em condições difíceis. Lançado em 19 de maio de 2026, com pesos Apache 2.0 no Hugging Face.\n\n**Passo a passo:** 1) `git clone https://github.com/xzf-thu/Mega-ASR`. 2) `pip install -r requirements.txt`. 3) Baixe os pesos no Hugging Face (link no repositório). 4) Rode o script de inferência com o seu arquivo de áudio. 5) Ou instale pelo Pinokio, como app de desktop com um clique. **Melhor para:** áudio de call center, gravações de campo, podcasts com microfone ruim, vigilância, qualquer fluxo em que o Whisper perde qualidade.",
    highlight: "Até 30% menos erros de palavras que o Whisper em gravações com ruído, eco ou fala distante.",
    priceNote: "Gratuito (Apache 2.0, instalado por você) · menos de 5 GB numa placa de vídeo doméstica",
  },
  "stable-audio-3": {
    tagline: "O gerador de música com pesos abertos da Stability AI — faixas completas de até 6 minutos",
    description: "O Stable Audio 3.0 (20 de maio de 2026) é uma família de quatro modelos de difusão de texto para áudio, treinados só com dados licenciados. O modelo Medium gera composições musicais de até 6 minutos e 20 segundos a partir de um texto. Três modelos (Small SFX, Small, Medium) têm pesos abertos no Hugging Face; o Large é só por API, para plataformas de música.\n\n**Passo a passo:** 1) `pip install diffusers transformers torch`. 2) Carregue `stabilityai/stable-audio-3-medium` no Hugging Face (ou `-optimized`, para menos VRAM). 3) Passe o prompt e a duração desejada. 4) Resultado: arquivo WAV estéreo. **Tamanhos:** Small SFX (~2 GB, só efeitos sonoros) · Small (~3 GB, ~90 s) · Medium (~6,5 GB, 6min20) · Large (só API). **Melhor para:** trilha de fundo para vídeos, áudio de jogos, vinhetas de podcast, protótipos musicais rápidos.",
    highlight: "Três modelos com pesos abertos geram faixas de até 6min20 — todos treinados com dados licenciados.",
    priceNote: "Small/Medium com pesos abertos (grátis) · Large pela API da Stability AI",
  },
  "lerobot-humanoid": {
    tagline: "O robô bípede de código aberto e impresso em 3D do Hugging Face, para pesquisa em aprendizado de IA",
    description: "O LeRobot Humanoid (21 de maio de 2026) é uma plataforma de robô humanoide bípede totalmente aberta, que pode ser montada por cerca de US$ 2.500 com peças impressas em 3D e eletrônicos comuns. Vem como um pacote completo: manuais de montagem, código de controle, scripts de identificação do sistema e ambientes de simulação em MuJoCo/Isaac — permitindo o ciclo completo de pesquisa: imprimir → simular → coletar dados → treinar → implantar. Faz parte do ecossistema LeRobot (Apache 2.0), ao lado dos braços SO-ARM100 e OpenArm.\n\n**Passo a passo:** 1) `git clone https://github.com/huggingface/lerobot`. 2) Siga o guia de montagem em huggingface.co/blog/lerobot-humanoid. 3) Imprima em 3D todas as peças a partir dos arquivos STL do repositório. 4) Compre os eletrônicos conforme a lista de materiais (motores, controladores, IMU). 5) Grave o firmware e rode a identificação do sistema. 6) Treine as políticas na simulação MuJoCo antes de usar no mundo real. **Melhor para:** pesquisa em robótica, transferência de políticas da simulação para o real, laboratórios acadêmicos, comunidade maker.",
    highlight: "Monte um robô humanoide bípede de verdade por US$ 2.500, com um pacote completo e aberto de treino de IA.",
    priceNote: "Gratuito (software Apache 2.0) · ~$2,500 em componentes",
  },
  lovable: {
    tagline: "Criador de apps completos com IA — descreva e publique",
    description: "O Lovable permite que qualquer pessoa crie apps web completos descrevendo-os em linguagem simples. Ele monta um projeto React + Supabase, escreve o código, publica e ajusta conforme o seu feedback — sem IDE. Em fevereiro de 2026 passou de US$ 400 milhões em receita recorrente anual, uma das ferramentas para desenvolvedores que mais cresceram na história. O recurso \"Skills\", de junho de 2026, permite salvar fluxos de IA reutilizáveis (sistemas de design, checagens de acessibilidade, regras de SEO) como comandos de barra.\n\n**Passo a passo:** 1) Acesse lovable.dev. 2) Descreva a ideia do app em linguagem natural. 3) O Lovable gera um app React completo, com backend. 4) Ajuste pelo chat. 5) Publique com um clique num domínio próprio. **Melhor para:** fundadores criando MVPs, profissionais de marketing fazendo landing pages, equipes de produto prototipando funcionalidades e qualquer pessoa que pensa mais rápido do que programa.",
    highlight: "US$ 400 milhões de receita recorrente anual em fev. 2026 — de nenhum código a um app completo em minutos.",
    priceNote: "Plano gratuito (5 mensagens/dia) · Pro $25/mês · Teams a partir de $49/mês",
  },
  "bolt-new": {
    tagline: "Ambiente de desenvolvimento completo com IA no navegador, da StackBlitz",
    description: "O Bolt.new roda um ambiente Node.js completo dentro do navegador e permite criar, rodar, editar e publicar apps completos com ajuda da IA. Executa pacotes npm, cuida das ferramentas de build e publica num endereço público — tudo sem sair da aba. Funciona com qualquer framework (React, Vue, SvelteKit, Astro, Next.js) e usa o Claude Sonnet para gerar o código.\n\n**Passo a passo:** 1) Abra bolt.new. 2) Descreva o que quer criar. 3) O Bolt monta e roda o app no navegador em ~30 segundos. 4) Ajuste pelo chat. 5) Clique em \"Deploy\" para ter um link compartilhável. **Melhor para:** protótipos rápidos, hackathons, ensino e testar frameworks novos sem configuração.",
    highlight: "Roda um Node.js completo no navegador — crie, rode e publique sem sair da aba.",
    priceNote: "Gratuito (tokens limitados) · Pro $20/mês",
  },
  v0: {
    tagline: "O gerador de componentes de interface com IA da Vercel — descreva e copie React + Tailwind",
    description: "O v0, da Vercel, gera componentes de interface em React a partir de pedidos em linguagem natural, com código limpo em Tailwind CSS + shadcn/ui para colar direto no projeto. Permite ajustar em várias rodadas (\"deixe mais escuro\", \"acrescente um menu para celular\") e gera páginas inteiras, painéis e formulários. É muito integrado ao Next.js e publica na Vercel com um clique.\n\n**Passo a passo:** 1) Acesse v0.dev. 2) Descreva o componente (\"uma barra lateral escura de painel SaaS, com navegação recolhível\"). 3) Copie o código React/Tailwind gerado. 4) Cole no seu projeto. 5) Ajuste pelo chat. **Melhor para:** desenvolvedores front-end começando uma interface, designers que querem código, equipes que usam shadcn/ui e projetos em Next.js.",
    highlight: "Gera componentes React com shadcn/ui + Tailwind, prontos para produção, a partir de uma descrição.",
    priceNote: "Gratuito (200 créditos/mês) · Pro $20/mês (ilimitado)",
  },
  devin: {
    tagline: "O engenheiro de software autônomo da Cognition — planeja, programa e depura de ponta a ponta",
    description: "O Devin é o engenheiro de software com IA da Cognition, que cuida sozinho de tarefas completas de engenharia: lê os requisitos, planeja a abordagem, escreve o código, roda os testes, corrige bugs e abre pull requests — sem uma pessoa no meio do caminho. Em junho de 2026, a Cognition rebatizou o Windsurf como Devin Desktop, uma IDE neutra em relação a agentes, com o protocolo aberto Agent Client Protocol (ACP) para orquestrar vários agentes. A empresa foi avaliada em US$ 25 bilhões após captar US$ 1 bilhão em maio de 2026.\n\n**Passo a passo:** 1) Abra devin.ai ou instale o Devin Desktop. 2) Atribua uma issue do GitHub ou uma tarefa em linguagem natural. 3) O Devin cria um plano, abre navegador e terminal, escreve o código e roda os testes. 4) Revise o PR que ele abrir. **Melhor para:** equipes de engenharia automatizando tarefas rotineiras, refatoração de código legado e fundadores sozinhos travados no backend.",
    highlight: "Engenheiro de software com IA cuja empresa vale US$ 25 bilhões — abre PRs e corrige bugs de ponta a ponta, sozinho.",
    priceNote: "Plano Teams a partir de $500/mês · Enterprise sob consulta",
  },
  "amazon-q": {
    tagline: "O assistente de programação com IA da AWS, que conhece a fundo os serviços da AWS",
    description: "O Amazon Q Developer é o assistente de programação e nuvem com IA da AWS, presente no VS Code, nas IDEs da JetBrains, no Console da AWS e na linha de comando. Sugere código, responde perguntas sobre a sua arquitetura na AWS, explica logs do CloudWatch, gera testes unitários, faz varredura de segurança e migra sozinho bases de código de Java 8/11 para Java 17. Em 2026, faz alterações agênticas em vários arquivos e recomenda economias de custo no Console da AWS.\n\n**Passo a passo:** 1) Instale o Amazon Q Developer no VS Code (extensão AWS Toolkit). 2) Entre com um AWS Builder ID (grátis) ou pelo IAM Identity Center (pago). 3) Use '/dev' para tarefas de agente, '/explain' para explicar código, '/fix' para bugs e '/test' para testes unitários. **Melhor para:** desenvolvedores na AWS, equipes migrando para a nuvem, engenheiros de DevOps e quem usa CDK ou CloudFormation.",
    highlight: "Integração profunda com a AWS — explica os seus logs, corrige o seu CDK e migra código Java sozinho.",
    priceNote: "Plano gratuito disponível · Pro $19/usuário/mês",
  },
  "krea-ai": {
    tagline: "Geração e melhoria de imagens com IA em tempo real, editando ao vivo numa tela",
    description: "O Krea AI gera em tempo real: enquanto você pinta ou rabisca na tela, a IA produz uma imagem refinada na hora, com atraso de menos de um segundo. Também amplia imagens (Enhancer), faz geração guiada no estilo ControlNet, gera vídeo com IA e tem o modo \"Flux Real-time\" para sessões criativas ao vivo. É popular para arte conceitual, visualização de produtos e renderização arquitetônica.\n\n**Passo a passo:** 1) Abra krea.ai. 2) No modo \"Real-time\", rabisque formas simples. 3) Digite um estilo. 4) Veja a IA transformar o rabisco numa imagem caprichada em tempo real. 5) Use o Enhancer para ampliar até 4K. **Melhor para:** artistas conceituais, designers de produto, arquitetos e quem pensa visualmente e itera rápido.",
    highlight: "Geração em tempo real, em menos de um segundo — rabisque e veja a IA refinar ao vivo.",
    priceNote: "Plano gratuito · Pro $36/mês",
  },
  "runway-ml": {
    tagline: "Geração e edição de vídeo com IA em nível de Hollywood",
    description: "O modelo Gen-4 da Runway (2026) gera clipes cinematográficos de até 10 segundos a partir de texto, imagens ou vídeos de referência, com personagens que mantêm a mesma aparência entre planos — um avanço chamado \"Reference Mode\". Oferece controles de movimento de diretor: movimento de câmera, câmera lenta, transferência de estilo e composição de cenas. Já foi usado em várias produções de Hollywood e videoclipes. O recurso Act-One transforma a captura da atuação de um ator em personagens animados.\n\n**Passo a passo:** 1) Entre em runwayml.com. 2) Escolha o Gen-4 e envie uma imagem de referência ou digite um prompt. 3) Defina o estilo de movimento (cinematográfico, lento, zoom). 4) Gere. 5) Estenda ou edite os clipes no editor de linha do tempo. **Melhor para:** cineastas, diretores de videoclipe, agências de publicidade, estúdios de jogos e criadores independentes de conteúdo cinematográfico.",
    highlight: "O Reference Mode mantém os personagens consistentes entre cenas — usado em produções de Hollywood.",
    priceNote: "Gratuito (125 créditos) · Standard $15/mês · Pro $35/mês",
  },
  "pika-labs": {
    tagline: "Geração e edição de vídeo com IA, com alteração de cenas e Pikaffects",
    description: "O Pika 2.2 (2026) gera e edita vídeo a partir de texto ou imagens, com os efeitos únicos Pikaffects: \"Inflate\" deixa objetos planos em 3D, \"Explode\" estilhaça a cena de forma dramática e \"Squish\" achata objetos em formas de desenho animado. A ferramenta \"Modify Region\" permite editar só partes específicas de um vídeo existente com texto. Popular em redes sociais, curtas-metragens e experimentação criativa.\n\n**Passo a passo:** 1) Abra pika.art. 2) Envie uma imagem ou digite um prompt. 3) Escolha um Pikaffect (opcional). 4) Gere. 5) Use \"Extend\" para alongar os clipes. **Melhor para:** criadores de redes sociais, conteúdo para TikTok e Reels, cineastas experimentais e designers que querem motion graphics.",
    highlight: "Os Pikaffects (Inflate, Explode, Squish) criam efeitos surreais e compartilháveis que nenhuma outra ferramenta oferece.",
    priceNote: "Gratuito (150 créditos/mês) · Standard $8/mês · Pro $28/mês",
  },
  scite: {
    tagline: "Análise inteligente de citações — veja como os artigos são citados, em contexto",
    description: "O Scite mostra não só quantas vezes um artigo foi citado, mas COMO foi citado — se outros artigos confirmam, contradizem ou só mencionam o que ele afirma. O recurso Assistant responde perguntas de pesquisa com base na literatura revisada por pares, com citações no texto. O Scite já indexou 1,8 bilhão de citações de mais de 200 milhões de artigos.\n\n**Passo a passo:** 1) Acesse scite.ai. 2) Busque um artigo ou tema. 3) Veja os selos de citação (Supporting / Contrasting / Mentioning). 4) Use o Assistant: \"O que a literatura diz sobre X?\" 5) Compare lado a lado os artigos que confirmam e os que contradizem. **Melhor para:** acadêmicos escrevendo revisões de literatura, pesquisadores validando afirmações, checadores de fatos e profissionais de saúde avaliando evidências clínicas.",
    highlight: "1,8 bilhão de citações indexadas — veja se os artigos se confirmam ou se contradizem, não só quantas citações têm.",
    priceNote: "Gratuito (limitado) · Individual $20/mês · Preços para equipes disponíveis",
  },
  synthesia: {
    tagline: "Plataforma corporativa de vídeo com IA — vídeos profissionais de treinamento e comunicação em escala",
    description: "A Synthesia é o padrão corporativo de produção de vídeo com IA em escala — usada por mais de 55.000 empresas, incluindo Google, Heineken e Reuters. Crie vídeos profissionais de treinamento, demonstrações de produto e comunicação interna com mais de 230 avatares de IA e mais de 140 idiomas, sem câmeras nem estúdio. O recurso STUDIO permite que equipes de treinamento atualizem o vídeo editando o roteiro (o avatar é gerado de novo automaticamente). Em conformidade com o RGPD e com certificação SOC 2.\n\n**Passo a passo:** 1) Cadastre-se em synthesia.io. 2) Escolha um modelo ou comece do zero. 3) Escolha um avatar e o idioma. 4) Cole o roteiro. 5) Gere. 6) Compartilhe o link ou exporte em MP4. **Melhor para:** equipes de treinamento e desenvolvimento, integração de novos funcionários, educação de clientes, empresas globais que precisam de conteúdo em vários idiomas e setores regulados que precisam de trilha de auditoria.",
    highlight: "Mais de 55.000 empresas clientes — atualize o roteiro e o vídeo com avatar é refeito sozinho.",
    priceNote: "Starter $29/mês · Creator $89/mês · Enterprise sob consulta",
  },
  "unitree-g1": {
    tagline: "Robô humanoide comercial controlado por voz com um modelo de IA de código aberto",
    description: "O Unitree G1 é um robô humanoide bípede comercial, com SDK completo para desenvolvedores e 23 graus de liberdade (43 no modelo EDU). Em março de 2026, a Unitree abriu o código do UnifoLM-VLA-0, um modelo de visão, linguagem e ação que permite controlar o robô por voz em linguagem natural, em tempo real — sem programação prévia, o robô age a partir do que você fala. O G1 tem um conjunto de 4 microfones, câmeras de profundidade binoculares e LiDAR 3D.\n\n**Passo a passo (controle por voz):** 1) Tenha um Unitree G1 (US$ 16.000 no modelo básico). 2) Instale o UnifoLM-VLA-0 pelo GitHub/Hugging Face (aberto em março de 2026). 3) Conecte pelo SDK Python da Unitree (support.unitree.com). 4) Dê comandos falados em linguagem natural — o modelo processa áudio e imagem e gera os movimentos dos motores em tempo real. **Melhor para:** pesquisa em IA incorporada, automação de armazéns, interação humano-robô e pesquisa em modelos VLA.",
    highlight: "Um modelo VLA de código aberto transforma comandos falados em movimentos do robô em tempo real.",
    priceNote: "$16,000 o hardware · Modelo VLA de código aberto (UnifoLM-VLA-0 grátis)",
  },
};
