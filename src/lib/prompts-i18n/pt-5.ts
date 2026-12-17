import type { PromptText } from "../promptsI18n";

export const PT_5: Record<string, PromptText> = {
  "ai-feasibility-check": {
    title: "A IA serve para isto? Teste de viabilidade",
    desc: "Para quem quer saber se vale a pena usar IA numa tarefa antes de investir tempo",
    outcome: "Uma avaliação honesta de se a IA se encaixa, o caminho mais simples, os dados necessários, ferramentas sem código ou com pouco código e uma estimativa de esforço e precisão.",
    est_time: "1 hora",
    inputs: ["tarefa específica", "Descrição dos dados", "Descrição do problema", "Processo atual"],
    prompt: `"Quero usar IA para me ajudar com [tarefa específica].

O que eu tenho:
- [Descrição dos dados]
- [Descrição do problema]
- [Processo atual]

Por favor:
1. Explique se a IA é adequada
2. Sugira o caminho mais simples
3. Liste de quais dados eu preciso
4. Recomende ferramentas (sem código ou com pouco código)
5. Estime o esforço e a precisão"`,
    sample_output: `**Encaixe:** SIM — mas use regras + LLM, não machine learning do zero. O formato dos seus dados (texto + categorias) é ideal para classificação com LLM usando alguns exemplos.

**Caminho mais simples**
1. De 20 a 50 exemplos rotulados à mão
2. Prompt com os exemplos + formato de saída
3. Rodar em lote (Make.com / Zapier agendado)

**Esforço:** ~2 horas de configuração, ~US$ 5–20/mês de custo com o LLM.

**Precisão esperada:** 88–94% nos casos óbvios; desenhe um plano B para os 6–12% em que ele errar.`,
  },
  "technical-documentation": {
    title: "Documentação técnica",
    desc: "Para equipes técnicas que precisam documentar um sistema ou funcionalidade do zero",
    outcome: "Um conjunto completo de documentação técnica: visão geral + arquitetura, instalação, referência da API, exemplos, solução de problemas, FAQ e modelo de changelog — pronto em Markdown.",
    est_time: "Meio dia",
    inputs: ["sistema/funcionalidade", "desenvolvedores/usuários/administradores", "sem documentação/desatualizada/fragmentada", "Markdown/Confluence/Notion"],
    prompt: `"Preciso de documentação técnica para [sistema/funcionalidade].

Público: [desenvolvedores/usuários/administradores]
Situação atual: [sem documentação/desatualizada/fragmentada]

Crie:
1. Visão geral e arquitetura
2. Guia de configuração/instalação
3. Referência da API (se houver)
4. Exemplos de uso
5. Guia de solução de problemas
6. FAQ
7. Modelo de changelog

Formato: [Markdown/Confluence/Notion]"`,
    sample_output: `**Esqueleto**
\`\`\`
docs/
  README.md          # visão geral + diagrama
  install.md         # plataformas, pré-requisitos
  api/
    endpoints.md     # gerado a partir do OpenAPI
    auth.md
  examples/
    quickstart.md
    advanced.md
  troubleshooting.md
  faq.md
  changelog.md
\`\`\`

**Referência da API (exemplo de entrada)**
\`\`\`
### POST /v1/jobs
Cria um novo job. Idempotente pelo cabeçalho \`Idempotency-Key\`.

**Corpo:** { kind: string, payload: object }
**Retorna:** 201 + { id, status_url }
**Erros:** 400 (kind inválido), 409 (chave duplicada)
\`\`\``,
  },
  "presentation-design": {
    title: "Desenho de uma apresentação persuasiva",
    desc: "Para quem precisa convencer uma plateia, não só informar",
    outcome: "Um arco narrativo, um storyboard, recomendações de visualização, notas do apresentador com tempo, perguntas previstas e um material de apoio.",
    est_time: "Meio dia",
    inputs: ["finalidade", "descreva", "o que importa para eles", "X minutos", "presencial/remoto"],
    prompt: `"Desenhe uma apresentação convincente para [finalidade].

Contexto:
- Público: [descreva]
- O que está em jogo para eles: [o que importa para eles]
- Tempo: [X minutos]
- Formato: [presencial/remoto]

Crie:
1. Arco narrativo (início, meio, fim)
2. Storyboard slide a slide
3. Recomendações de visualização de dados
4. Notas do apresentador com tempo
5. Preparação para perguntas (preveja 5 perguntas)
6. Desenho do material de apoio

Faça algo persuasivo, não só informativo."`,
    sample_output: `**Arco**
1. Situação — o mundo que eles conhecem
2. Ruptura — o que mudou
3. Resolução — o que fazemos a respeito
4. Pedido — a decisão

**Notas do apresentador (slide 4)**
> "Três números contam esta história. O primeiro é [X] — esse é o nosso ponto de partida. O segundo é [Y] — essa é a nova realidade. O terceiro é [Z] — essa é a distância que precisamos fechar."

**Pergunta prevista 1:** "Por que agora, e não no ano que vem?" — R: resposta em 2 frases + slide de apoio pronto.

**Material de apoio:** 2 páginas, resumo executivo na frente, FAQ no verso.`,
  },
  "communication-strategy": {
    title: "Estratégia de comunicação de uma mudança",
    desc: "Para líderes que precisam comunicar uma mudança ou decisão difícil",
    outcome: "Uma mensagem central, um FAQ de 10 perguntas, um cronograma de comunicação, textos por canal, um plano para resistências e um ciclo de feedback.",
    est_time: "Meio dia",
    inputs: ["mudança/decisão/atualização", "público", "descreva", "motivo", "quem é afetado e como"],
    prompt: `"Preciso comunicar [mudança/decisão/atualização] para [público].

Contexto:
- O que está mudando: [descreva]
- Por quê: [motivo]
- Impacto: [quem é afetado e como]
- Prazo: [quando]
- Preocupações: [com o que as pessoas vão se preocupar]

Me ajude a:
1. Formular a mensagem central
2. Criar um FAQ (10 perguntas)
3. Desenhar um cronograma de comunicação
4. Escrever para canais diferentes (e-mail, reunião, documento)
5. Planejar como lidar com feedback e resistência
6. Criar um ciclo de feedback"`,
    sample_output: `**Mensagem central** (1 frase)
> "Vamos migrar [processo] para [nova ferramenta] nas próximas 8 semanas para [resultado] — e vamos manter [o que importa para eles] exatamente como está."

**FAQ (3 de 10, como exemplo)**
- P: Por que agora? R: [motivo específico + sinal]
- P: O que muda para mim? R: [impacto no 1º dia, na 1ª semana]
- P: E se eu discordar? R: [caminho exato + quando]

**Cronograma**
- Semana 0: conversa prévia com as lideranças
- Semana 1: anúncio na reunião geral + documento de FAQ
- Semana 2: conversas individuais sobre as principais preocupações
- Semana 4: pesquisa rápida de meio do caminho
- Semana 8: retrospectiva

**Ciclo de feedback:** formulário anônimo + horários abertos de conversa a cada duas semanas; implemente uma mudança visível em resposta.`,
  },
  "product-launch-announcement": {
    title: "Anúncio de lançamento de produto",
    desc: "Para equipes de produto e marketing que anunciam funcionalidades ou produtos novos",
    outcome: "Um anúncio de lançamento no formato escolhido, que começa pelos benefícios, não pelas funcionalidades.",
    est_time: "20 min",
    inputs: ["produto/funcionalidade lançada", "data de lançamento", "3 principais benefícios para o usuário", "prova ou credibilidade", "chamada para ação e canal"],
    prompt: `Escreva um anúncio de lançamento de produto para [canal: comunicado à imprensa / e-mail para usuários / sequência de posts em rede social].

Produto/funcionalidade: [o que você está lançando]
Data de lançamento: [data ou "hoje"]
3 principais benefícios para os usuários: [não funcionalidades — o que os usuários podem fazer agora que não podiam antes]
Prova ou credibilidade: [resultados de usuários do beta, prêmios, parcerias]
Chamada para ação: [o que você quer que façam: testar, se cadastrar, saber mais]

Formato: [escolha um dos canais acima]
Tom: [animado mas com os pés no chão / formal / conversado]`,
    sample_output: `**E-mail para usuários — lançamento do assistente de agenda com IA**

Assunto: Você pediu menos conflitos na agenda. Aqui está a resposta.

A partir de hoje, sua agenda se organiza sozinha.

Sempre que você marca uma reunião como "importante", o assistente aprende seus padrões e protege o tempo ao redor dela — e os blocos de trabalho focado param de ser engolidos por pedidos de última hora.

No beta, 1.200 usuários recuperaram em média 6 horas por semana.

**O que há de novo:**
✓ Intervalos inteligentes — blocos de 15 minutos para respirar, adicionados automaticamente depois de reuniões seguidas
✓ Detecção do modo foco — seu status se atualiza sozinho
✓ Nota de saúde da agenda — veja como vai ser a sua semana antes que ela aconteça

[Ative em Configurações → Sincronizar agenda]`,
  },
  "customer-case-study-from-raw-interview-notes": {
    title: "Estudo de caso a partir de anotações de entrevista com cliente",
    desc: "Para equipes de marketing e sucesso do cliente que transformam vitórias em material de vendas",
    outcome: "Um estudo de caso revisado e crível, com título que começa pelo resultado e um quadro com as principais métricas.",
    est_time: "30 min",
    inputs: ["nome do cliente, setor, porte", "o desafio que tinham antes", "solução usada", "resultados e métricas específicas", "frase do cliente"],
    prompt: `Transforme estas anotações de entrevista com um cliente num estudo de caso bem acabado.

Cliente: [nome da empresa, setor, porte]
Desafio (antes): [que problema eles tinham]
Solução: [o que usaram / fizeram]
Resultados: [métricas e resultados específicos]
Frase do cliente: [citação direta ou paráfrase]

Formato:
- Título começando pelo resultado (ex.: "Como a [Empresa] reduziu X em Y%")
- 3 seções: Desafio / Solução / Resultados
- Citação em destaque no meio
- 300 a 400 palavras
- Quadro lateral: 3 métricas principais em negrito

Tom: crível e específico — sem exagero de marketing. Use apenas números que estejam nas anotações.`,
    sample_output: `**Como a Rede Horizonte Saúde reduziu as faltas de pacientes em 43%**

**O desafio**
A rede de 12 clínicas da Horizonte Saúde perdia R$ 2,1 milhões por ano com faltas em consultas. O sistema de lembretes — um único SMS enviado 24 horas antes — não funcionava para pacientes com rotinas complicadas ou pouca familiaridade com mensagens de texto.

**A solução**
A Horizonte adotou um sistema de lembretes com IA que envia mensagens personalizadas por vários canais (incluindo WhatsApp), no horário em que cada perfil de paciente costuma responder melhor.

**Os resultados**
Em 90 dias, a taxa de faltas caiu de 22% para 12,5% — redução de 43%. Os horários recuperados geraram R$ 890 mil em receita adicional só no primeiro trimestre. As horas da equipe gastas ligando para lembrar pacientes caíram 70%.

"Tentamos de tudo — ligação, SMS, até cartão-postal", diz a diretora de operações, Priya Nair. "A diferença foi a personalização em escala. Os pacientes vieram porque o lembrete parecia feito para eles."

| Métrica | Resultado |
|---|---|
| Redução de faltas | 43% |
| Receita adicional no 1º tri | R$ 890 mil |
| Tempo da equipe economizado | 70% |

*Exemplo ilustrativo: empresa e números fictícios.*`,
  },
  "meeting-effectiveness": {
    title: "Reuniões mais produtivas",
    desc: "Para quem passa a semana em reuniões que não levam a nada",
    outcome: "Um checklist de qualidade de reunião, modelos de pauta por tipo, um método de anotação, um registro de decisões e um plano de acompanhamento automatizado.",
    est_time: "Meio dia",
    inputs: ["X"],
    prompt: `"Participo de [X] reuniões por semana e sinto que são improdutivas.

Me ajude a criar:
1. Um checklist de critérios para reuniões
2. Modelos de pauta por tipo de reunião
3. Um método de anotação
4. Um modelo de registro de decisões
5. Um acompanhamento automatizado

Foco em reduzir o tempo e melhorar os resultados."`,
    sample_output: `**Checklist de qualidade (antes de enviar o convite)**
- [ ] Existe uma única decisão ou entrega? Se não, não marque.
- [ ] As pessoas certas estão na sala? No máximo 6.
- [ ] O material prévio está anexado e foi lido?

**Tipos de pauta**
- Decisão (30 min) — contexto, opções, decisão, responsável
- Sessão de trabalho (60 min) — objetivo, trabalho, encerramento
- Status (15 min) — primeiro por escrito; só reúna se houver bloqueio

**Colunas do registro de decisões:** Data · Decisão · Responsável · Justificativa · Custo de voltar atrás.`,
  },
  "competitor-profile": {
    title: "Perfil de um concorrente",
    desc: "Para quem precisa entender a fundo um concorrente específico",
    outcome: "Um dossiê completo: visão geral da empresa, portfólio, preços, posicionamento, forças e fraquezas, movimentos recentes, finanças e nível de ameaça.",
    est_time: "Meio dia",
    inputs: ["empresa concorrente"],
    prompt: `"Crie um perfil detalhado da [empresa concorrente].

Inclua:
1. Visão geral da empresa (porte, história, controle acionário)
2. Portfólio de produtos/serviços
3. Estratégia de preços
4. Posição no mercado
5. Forças e fraquezas
6. Movimentos estratégicos recentes
7. Saúde financeira (se for de capital aberto)
8. Nível de ameaça para nós

Formate como um dossiê de inteligência. Indique a fonte de cada informação e marque o que não conseguir confirmar."`,
    sample_output: `**Visão geral** — Fundada em 2017. ~620 funcionários. Investida por private equity (Série D, última avaliação em 2024). Sede em Austin, engenharia em Cracóvia.

**Portfólio:** um produto principal e três produtos adjacentes (análise de dados, auditoria, compliance).

**Preços:** US$ 99 / US$ 249 / Enterprise (sob consulta). Teste de 14 dias, sem cartão.

**Forças:** variedade de integrações, canal de parceiros.
**Fraquezas:** ritmo de produto (~6 versões por ano), pouca força em ciência de dados.

**Movimentos recentes:** comprou uma equipe de ML de 12 pessoas (2º tri), lançou um plano gratuito (3º tri).

**Nível de ameaça:** ALTO entre pequenas e médias empresas, BAIXO no segmento corporativo.`,
  },
  "competitive-analysis": {
    title: "Análise competitiva",
    desc: "Para quem precisa apresentar à diretoria a posição da empresa frente aos concorrentes",
    outcome: "Uma SWOT, uma comparação de preços, um método para estimar participação de mercado e três cenários estratégicos com prós e contras — no formato de memorando para a diretoria.",
    est_time: "Meio dia",
    inputs: ["mercado", "categoria de produto", "descreva", "liste", "se houver"],
    prompt: `"Preciso analisar nossa posição competitiva em [mercado] para [categoria de produto].

Dados disponíveis:
- Nossos dados de vendas: [descreva]
- Informações públicas dos concorrentes: [liste]
- Relatórios de mercado: [se houver]

Crie:
1. Uma estrutura de análise SWOT
2. Uma comparação de preços com os concorrentes
3. Um método para estimar a participação de mercado
4. 3 cenários estratégicos com prós e contras

Entregue como uma análise estruturada para a diretoria."`,
    sample_output: `**SWOT (vocês × os 3 principais)**
| | Forças | Fraquezas |
|---|---|---|
| Vocês | Profundidade do produto, NPS 62 | Entrada no mercado lenta, sem preço para pequenas empresas |
| Concorrente A | Marca, canal | Experiência de uso inchada |
| Concorrente B | Preço, velocidade | Poucos recursos para grandes empresas |

**Faixa de preço:** R$ 49–199/mês. Vocês estão em R$ 129 — intermediário premium.

**Cenários**
1. Manter a posição e reforçar o corporativo — defensável, crescimento lento.
2. Lançar plano para pequenas empresas a R$ 39 — triplica o mercado endereçável, com risco de canibalização.
3. Comprar o Concorrente B — canal imediato, alto custo, ~6 meses para concluir.`,
  },
  "deep-dive-report": {
    title: "Relatório aprofundado de mercado",
    desc: "Para quem precisa de uma análise de mercado completa para decidir um investimento ou uma entrada",
    outcome: "Uma análise de mercado completa: resumo executivo, estrutura, perfis dos 5 principais concorrentes, tendências, oportunidades, riscos e recomendações.",
    est_time: "Meio dia a 1 dia",
    inputs: ["setor", "finalidade"],
    prompt: `"Preciso de uma análise de mercado abrangente de [setor] para [finalidade].

Áreas de foco:
- Tamanho e projeção do mercado
- Cenário competitivo
- Segmentos de clientes
- Tendências tecnológicas
- Ambiente regulatório
- Barreiras de entrada

Crie:
1. Resumo executivo
2. Análise da estrutura do mercado
3. Perfis dos concorrentes (os 5 principais)
4. Análise de tendências
5. Avaliação de oportunidades
6. Fatores de risco
7. Recomendações

Entregue como um relatório profissional, indicando a fonte e a data de cada número."`,
    sample_output: `**Resumo executivo**
- Mercado: US$ 12,4 bi, crescendo 11% ao ano
- Os 3 maiores controlam 54%; cauda longa de mais de 200 empresas
- A mudança decisiva é do software horizontal para a IA vertical; o orçamento vai seguir o processo de trabalho, não a ferramenta

**Perfis de concorrentes** (exemplo de um)
> **Player A** — Fundado em 2014, ~US$ 320 mi de receita recorrente anual. Forças: marca + canal. Fraquezas: modelo de dados antigo, lento em IA. Movimentos: contratou um diretor comercial vindo da Snowflake, abriu escritório em Londres. Ameaça para nós: média — estão 18 meses atrás em IA, mas têm a base de clientes.

**Recomendação:** concentrar a estratégia comercial corporativa em três setores verticais onde a diferença de maturidade em IA é maior.`,
  },
};
