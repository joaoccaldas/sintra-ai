import type { GuideText } from "../guidesI18n";

export const PART2: Record<string, GuideText> = {
  "choosing-the-right-model": {
    title: "Como escolher o modelo de IA certo",
    tagline: "Um método prático para casar modelos e tarefas, com base em custo, capacidade e velocidade.",
    sections: [
      {
        heading: "O triângulo capacidade–custo–velocidade",
        body: "Todo modelo fica dentro de um triângulo de três restrições: capacidade (quão bem lida com tarefas complexas), custo (US$ por milhão de tokens) e velocidade (tokens por segundo). Raramente dá para otimizar as três ao mesmo tempo. Os modelos de fronteira (no fim de 2026: Claude Opus 5.5 e Fable 5.1, GPT-5.5, Gemini 3.1 Pro) são os mais capazes, mas caros e às vezes mais lentos. Os intermediários (Claude Sonnet 5.5, Gemini 3.5 Flash) oferecem o melhor equilíbrio para a maioria das tarefas em produção. Os pequenos (Claude Haiku 5.5 e outros modelos da faixa eficiente) são os mais baratos e rápidos, ideais para tarefas simples em grande volume. Os nomes mudam a cada poucos meses; as faixas, não.",
        tip: "Comece com um modelo intermediário. Desça para um pequeno se a qualidade se mantiver; suba para um de fronteira só se não se mantiver.",
      },
      {
        heading: "Qual modelo para qual tarefa",
        body: "Raciocínio complexo, documentos longos (mais de 100 mil tokens), programação, agentes de várias etapas → modelos de fronteira. Conversa geral, resumos, classificação, programação comum → intermediários. Classificação de textos curtos, extração, perguntas e respostas simples, processamento em lote de alto volume → pequenos. Para entender imagens: qualquer modelo atual do Claude, GPT ou Gemini; o Gemini é o mais forte em vídeo. Para chat com streaming em tempo real: uma faixa rápida, como Claude Haiku 5.5 ou Gemini 3.5 Flash. Para privacidade rigorosa (sem nuvem): um modelo de pesos abertos, como Llama 4, DeepSeek V4 ou Mistral Medium 3.5, rodando no seu próprio hardware.",
      },
      {
        heading: "Janela de contexto: quanto texto o modelo enxerga?",
        body: "A janela de contexto é quantos tokens o modelo processa numa chamada, somando seu prompt, os documentos recuperados, o histórico da conversa e a resposta. Os modelos Claude atuais aceitam até 1 milhão de tokens, e o GPT-5.5 e o Gemini 3.1 Pro estão na mesma faixa. Para analisar documentos, uma janela maior vale muito. Para chat, 32 mil bastam. Cuidado: contextos longos custam mais e podem piorar a qualidade (os modelos têm dificuldade com informações no meio de contextos muito longos).",
      },
      {
        heading: "Benchmarks: em que confiar",
        body: "MMLU (conhecimento geral), HumanEval/SWE-bench (programação), GPQA (raciocínio de nível de doutorado) e MATH são os mais citados. Trate os benchmarks como sinais aproximados, não como verdade absoluta: eles medem capacidades específicas em condições específicas. Um modelo com nota 5% maior no MMLU pode não produzir textos de marketing mensuravelmente melhores para você. O único benchmark que importa é testar na sua tarefa real, com os seus prompts reais. Rode de 20 a 50 exemplos representativos e avalie as respostas manualmente.",
      },
      {
        heading: "Estimando custos na prática",
        body: "Custo = (tokens de entrada + tokens de saída) × preço por milhão de tokens. Uma mensagem típica de chat tem de 50 a 200 tokens de entrada; uma resposta, de 100 a 500 tokens de saída. Num modelo intermediário a, digamos, US$ 1/milhão de entrada + US$ 3/milhão de saída (preço ilustrativo — confira a página de Modelos), isso dá cerca de US$ 0,001 por troca de mensagens — praticamente de graça em volume baixo. Mas escala: 100 mil trocas por dia × US$ 0,001 = US$ 100 por dia. No processamento de documentos em lote (entradas longas, saídas curtas), o custo de entrada domina: use um modelo com preço de entrada baixo.",
        tip: "Use a página de Modelos para comparar os preços atuais entre fornecedores — eles mudam com frequência.",
      },
    ],
    relatedLabels: ["Tabela comparativa de modelos", "Panorama dos laboratórios de IA", "Conceitos: LLMs"],
  },

  "fine-tuning-vs-prompting": {
    title: "Fine-tuning ou prompt?",
    tagline: "Quando um prompt bem feito basta, e quando você realmente precisa de um modelo treinado sob medida.",
    sections: [
      {
        heading: "Comece pelo prompt",
        body: "Quase todo caso de uso deve começar com um prompt bem construído. Os modelos de fronteira atuais já viram enormes quantidades de conhecimento especializado: com o prompt de sistema certo, exemplos (few-shot) e instruções de formato, eles resolvem a maioria das tarefas melhor do que um modelo menor ajustado de dois anos atrás. O fine-tuning é um investimento alto: exige dados rotulados, poder computacional, estrutura de avaliação e manutenção contínua a cada nova versão dos modelos. Garanta que o prompt realmente falhou antes de seguir adiante.",
        tip: "Se um bom prompt entrega 90% ou mais da qualidade de que você precisa, essa é quase sempre a melhor escolha.",
      },
      {
        heading: "Quando fazer fine-tuning",
        body: "O fine-tuning faz sentido quando: (1) você precisa de um estilo, tom ou formato de saída muito específico que o prompt não garante de forma confiável; (2) a tarefa é estreita e repetitiva, e a consistência importa mais do que a capacidade geral (por exemplo, extrair dados de um tipo específico de documento); (3) o custo da janela de contexto é proibitivo, porque você teria de inserir longas instruções em toda chamada; (4) a latência importa e você precisa usar um modelo-base menor. O fine-tuning não é solução mágica para melhorar a capacidade geral: ele deixa o modelo melhor em uma coisa específica.",
      },
      {
        heading: "LoRA ou fine-tuning completo",
        body: "O fine-tuning completo atualiza todos os pesos do modelo: é o mais flexível, mas exige muita memória de GPU e tempo. Para a maioria das pessoas, o LoRA (Low-Rank Adaptation) é o caminho certo: ele congela o modelo-base e treina só uma pequena camada adaptadora (cerca de 1% dos parâmetros). Isso reduz o custo de treino de 10 a 100 vezes e gera modelos quase tão capazes quanto um ajuste completo na maioria das tarefas. O QLoRA acrescenta quantização de 4 bits e reduz ainda mais a memória necessária: dá para ajustar um modelo de 7B numa única GPU de uso doméstico.",
      },
      {
        heading: "De quantos dados você precisa",
        body: "Para fine-tuning com LoRA, de 500 a 2.000 exemplos de alta qualidade costumam bastar para uma tarefa bem definida. Qualidade vale mais que quantidade: 200 exemplos variados e bem feitos superam 5.000 exemplos ruidosos. Seus dados precisam de pares entrada–saída que representem exatamente a tarefa que você quer do modelo. Se você não consegue definir a tarefa com precisão suficiente para criar 200 exemplos consistentes, talvez ela seja vaga demais para fine-tuning. Erro comum: usar exemplos gerados por um modelo para ajustar a mesma família de modelos — isso amplifica os vieses existentes em vez de corrigi-los.",
      },
      {
        heading: "Fornecedores e custos",
        body: "Para fine-tuning com APIs gerenciadas: a OpenAI e o Google (Vertex AI) oferecem ajuste de modelos selecionados — quais mudam com frequência, então confira a documentação; modelos de fronteira em geral não podem ser ajustados. Para modelos de pesos abertos (Llama, Mistral, Qwen, Gemma), use Together AI, Replicate ou Hugging Face AutoTrain para treino gerenciado, ou rode localmente com Axolotl ou LLaMA-Factory. Uma rodada típica de LoRA num modelo de 7B custa de US$ 5 a US$ 50, conforme o tamanho do conjunto de dados e o fornecedor. Usar o modelo ajustado costuma custar o mesmo que o modelo-base.",
      },
    ],
    relatedLabels: ["Conceitos: fine-tuning", "Conceitos: engenharia de prompt", "Recursos: ferramentas de treino de modelos"],
  },

  "cost-optimization": {
    title: "Playbook para reduzir custos com IA",
    tagline: "Corte de 60% a 90% dos gastos com APIs de IA sem perder qualidade, com técnicas que funcionam de verdade.",
    sections: [
      {
        heading: "De onde vêm os custos de verdade",
        body: "Custo da API = (tokens de entrada + tokens de saída) × preço por milhão. Na maioria das aplicações, os tokens de entrada dominam: prompts de sistema, histórico da conversa e documentos recuperados se repetem em toda chamada. Um prompt de sistema de 2.000 tokens chamado 1 milhão de vezes por mês custa mais do que toda a infraestrutura de muitas startups. Meça a divisão entre entrada e saída antes de otimizar: é ela que define quais técnicas terão mais impacto.",
        tip: "Registre os tokens desde o primeiro dia. Não dá para otimizar o que você não mede.",
      },
      {
        heading: "Cache de prompt (a maior alavanca)",
        body: "A Anthropic, a OpenAI e o Google oferecem cache de prompt: se o início do seu prompt é idêntico entre chamadas (prompt de sistema, documentos fixos, exemplos), a parte em cache é cobrada a uma fração do preço normal de entrada nas chamadas seguintes (na Anthropic, a leitura do cache custa 10% do preço-base de entrada). Para um prompt de sistema de 2.000 tokens repetido 1 milhão de vezes por mês: sem cache = US$ 2 por milhão de tokens de entrada × 2.000 tokens × 1 milhão de chamadas = US$ 4.000 por mês. Com cache = US$ 0,40 por mês para a parte do prompt de sistema. É a otimização de maior impacto para sistemas em produção.",
      },
      {
        heading: "Roteamento entre modelos",
        body: "Nem toda solicitação precisa do seu modelo mais capaz. Classifique as solicitações por complexidade: perguntas factuais simples, tarefas de classificação e conversões de formato podem ir para um modelo pequeno (Claude Haiku 5.5 ou outro da faixa eficiente), de 10 a 20 vezes mais barato. Raciocínio complexo, síntese e tarefas criativas vão para o modelo de fronteira. Uma divisão de 70/30 entre modelos pequenos e de fronteira pode cortar o custo total em 60% com perda mínima de qualidade. Implemente o roteamento como uma chamada rápida e barata de classificação antes da chamada principal: o custo extra é ínfimo.",
      },
      {
        heading: "Higiene da janela de contexto",
        body: "O histórico da conversa cresce a cada troca: na décima mensagem, você pode estar enviando 8.000 tokens de histórico para reconstruir um contexto que o modelo resumiria em 200. Implemente resumos da conversa: de tempos em tempos, peça ao modelo que comprima as mensagens antigas num resumo que substitui o histórico bruto. Em pipelines de RAG, recupere menos trechos com mais precisão, em vez de encher o contexto com passagens pouco relevantes. Tire o texto repetitivo dos prompts: cada instrução redundante custa dinheiro.",
      },
      {
        heading: "API de lote e processamento assíncrono",
        body: "Para tarefas que não exigem resposta em tempo real (processamento de documentos, análises noturnas, enriquecimento offline), use as APIs de lote. A Message Batches API da Anthropic e a Batch API da OpenAI cobram 50% do preço normal por trabalhos assíncronos concluídos em até 24 horas. Isso corta pela metade o custo de toda carga offline. Junto com cache e roteamento entre modelos, dá para rodar o mesmo lote por 20% a 30% do custo ingênuo em tempo real.",
        tip: "Processamento em lote + cache de prompt + modelo pequeno = a trinca da redução de custos.",
      },
    ],
    relatedLabels: ["Comparação de preços de modelos", "Conceitos: cache de prompt", "Recursos: APIs e SDKs"],
  },
};
