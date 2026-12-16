import type { GuideText } from "../guidesI18n";

export const PART1: Record<string, GuideText> = {
  "build-your-first-agent": {
    title: "Construa seu primeiro agente de IA",
    tagline: "De uma única chamada ao modelo até um agente autônomo de várias etapas: o caminho prático.",
    sections: [
      {
        heading: "O que faz de algo um agente?",
        body: "Um agente de IA não é só um LLM. É um LLM dentro de um ciclo: observa o ambiente, raciocina sobre o próximo passo, age (chama uma ferramenta, grava um arquivo, pesquisa na web) e observa de novo. A diferença em relação a um prompt único é que quem decide quando o trabalho terminou é o modelo, não você.",
        tip: "O agente mais simples é um laço while: enquanto a tarefa não estiver concluída, deixe o modelo chamar a próxima ferramenta.",
      },
      {
        heading: "Os três elementos de que você precisa",
        body: "Todo agente precisa de três coisas: (1) um prompt de sistema que define o papel e os limites do agente; (2) um conjunto de ferramentas que o modelo pode chamar, ou seja, funções que o seu código expõe com esquemas JSON; (3) um ciclo que roda até o modelo dar a resposta final ou até uma condição de parada ser atingida. Só isso. Comece por aí antes de acrescentar memória, planejamento ou orquestração de vários agentes.",
      },
      {
        heading: "Escolhendo o framework",
        body: "Na maioria dos casos, o SDK do Claude da Anthropic (Python ou TypeScript) é o melhor ponto de partida: o uso de ferramentas já vem pronto, o streaming funciona e você fala direto com o modelo, sem camada de abstração. Para sistemas mais complexos com vários agentes, considere o LangGraph (com estado, baseado em grafos) ou o CrewAI (equipes com papéis definidos). n8n e Make são ótimos para agentes sem código sobre APIs. Não adote um framework antes de construir um agente sem ele: o framework fará mais sentido quando você entender o que ele abstrai.",
        tip: "Construa o primeiro agente com chamadas diretas ao SDK. Frameworks fazem sentido quando você sente o atrito que eles removem.",
      },
      {
        heading: "Projetar ferramentas: a habilidade mais importante",
        body: "Seu agente é tão capaz quanto as ferramentas dele, e projetá-las é a parte mais difícil. Boas ferramentas: (1) fazem exatamente uma coisa; (2) têm esquemas JSON precisos, com descrições que o modelo entende; (3) devolvem saída estruturada, legível por máquina. Ferramentas ruins são vagas, fazem várias coisas ao mesmo tempo ou devolvem HTML cru que o modelo precisa interpretar. Projete cada ferramenta como se estivesse escrevendo uma API: o modelo é quem a chama.",
      },
      {
        heading: "Checklist para produção",
        body: "Antes de colocar no ar: defina um limite máximo de passos (max_steps) para evitar ciclos sem fim. Registre cada chamada de ferramenta e cada resposta do modelo para depuração. Defina um orçamento de tokens e interrompa o ciclo se ele for ultrapassado. Inclua pontos de aprovação humana antes de ações irreversíveis (enviar e-mails, gravar em bancos de dados, chamar APIs pagas). Teste o caminho de falha: o que acontece quando uma ferramenta devolve erro? O modelo deve se recuperar sem quebrar.",
      },
    ],
    relatedLabels: ["Conceitos: agentes de IA", "Conceitos: uso de ferramentas", "Conceitos: MCP", "Construir com IA — trilha de aprendizado"],
  },

  "rag-architecture": {
    title: "Arquitetura RAG: ancore a IA nos seus dados",
    tagline: "Monte pipelines de geração aumentada por recuperação que dão aos modelos acesso aos seus documentos.",
    sections: [
      {
        heading: "Por que o RAG existe",
        body: "Os LLMs ficam congelados na data de corte do treinamento. Eles não conhecem seus documentos internos, os acontecimentos recentes nem os seus dados proprietários. O RAG (Retrieval-Augmented Generation, ou geração aumentada por recuperação) resolve isso buscando os documentos relevantes no momento da pergunta e inserindo-os no contexto do modelo. O modelo passa a responder com base no conteúdo recuperado, e não na memória do treinamento, o que dá respostas precisas, com fonte e atualizadas.",
      },
      {
        heading: "O pipeline em cinco etapas",
        body: "Todo pipeline de RAG tem cinco etapas: (1) Ingestão: carregue os documentos. (2) Fragmentação (chunking): divida-os em trechos de 200 a 800 tokens. (3) Embedding: converta cada trecho em um vetor denso com um modelo de embeddings. (4) Recuperação: quando chega uma pergunta, gere o embedding dela e encontre os trechos mais próximos por similaridade de cosseno. (5) Geração: insira os k melhores trechos no contexto do modelo e deixe-o responder.",
        tip: "O tamanho do trecho é o parâmetro de maior impacto. Pequeno demais, o trecho perde contexto; grande demais, a recuperação fica imprecisa. De 400 a 600 tokens é um bom ponto de partida.",
      },
      {
        heading: "Escolhendo um banco de dados vetorial",
        body: "Para protótipos: Chroma (local, sem configuração) ou Pinecone (gerenciado, com plano gratuito generoso). Para produção: Weaviate, Qdrant ou pgvector (se você já usa PostgreSQL). Em escala corporativa: Pinecone, Zilliz (Milvus gerenciado) ou Vertex AI Vector Search. Se você está na Azure ou na AWS, os serviços vetoriais nativos delas (AI Search, OpenSearch) reduzem o trabalho de operação. Não complique demais: um índice FAISS local dá conta de milhões de vetores na maioria das aplicações.",
      },
      {
        heading: "Escolhendo um modelo de embeddings",
        body: "As APIs de embeddings hospedadas (OpenAI, Voyage AI, Cohere, Google) dão boa qualidade sem infraestrutura e cobram por token. Modelos abertos como BGE-M3, nomic-embed e multilingual-e5 rodam localmente de graça. Para conteúdo em português, espanhol ou em vários idiomas, escolha um modelo feito para muitas línguas (BGE-M3, multilingual-e5 ou o endpoint multilíngue de um fornecedor): modelos pensados para o inglês perdem bastante em outros idiomas. Consulte o ranking MTEB para ver os líderes atuais, que mudam a cada poucos meses. Use sempre o mesmo modelo para as perguntas e para os documentos: misturar modelos quebra as pontuações de similaridade.",
        tip: "Faça testes com os seus próprios dados. As notas do MTEB são um bom indicativo, mas o seu domínio pode se comportar de outro jeito.",
      },
      {
        heading: "Melhorando a qualidade da recuperação",
        body: "A recuperação básica por similaridade de cosseno piora em perguntas complexas. Para melhorá-la: (1) Busca híbrida: combine vetores densos com busca por palavras-chave (BM25) e reordene os resultados. (2) Expansão da consulta: use o modelo para reescrever a pergunta do usuário antes de gerar o embedding. (3) Fragmentação pai-filho: recupere trechos pequenos pela precisão e devolva o parágrafo de origem pelo contexto. (4) Filtros de metadados: guarde data, autor e seção do documento como metadados e filtre antes da busca vetorial. Cada técnica acrescenta complexidade; adote-as só quando puder medir a melhora.",
      },
    ],
    relatedLabels: ["Conceitos: RAG", "Conceitos: embeddings", "Recursos: APIs e frameworks"],
  },
};
