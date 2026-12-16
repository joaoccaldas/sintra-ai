import type { PromptText } from "../promptsI18n";

export const PT_3: Record<string, PromptText> = {
  "30-day-learning-plan": {
    title: "Plano de estudos de 30 dias",
    desc: "Para quem quer aprender uma habilidade nova do zero, com pouco tempo por semana",
    outcome: "Um plano de estudos de 30 dias, recursos gratuitos ou baratos, projetos práticos para iniciantes, um controle de progresso e marcos para comemorar.",
    est_time: "No seu ritmo",
    inputs: ["habilidade", "X horas"],
    prompt: `"Quero aprender [habilidade]. Sou iniciante e tenho [X horas] por semana.

Crie:
1. Um plano de estudos de 30 dias
2. Recursos gratuitos ou baratos
3. Projetos práticos simples
4. Um modelo para acompanhar o progresso
5. Marcos para comemorar"`,
    sample_output: `**Semana 1 — Fundamentos**
- 4 aulas de 1 hora (ex.: curso introdutório gratuito, de preferência em português)
- Ler 3 textos curtos e anotar suas impressões
- Miniprojeto: refazer um exemplo básico do começo ao fim

**Semana 2 — Aplicar**
- Escolher um pequeno conjunto de dados ou problema do seu próprio trabalho
- Entregar uma versão 0 até sexta

**Semana 3 — Ir além**
- Entrar numa comunidade (Discord, fórum, grupo) e fazer uma pergunta
- Ler 1 artigo mais aprofundado ou um capítulo de livro

**Semana 4 — Consolidar**
- Escrever uma nota de 600 palavras sobre "o que aprendi"
- Compartilhar e pedir uma crítica

**Marcos:** dia 7 (primeira entrega), dia 14 (comunidade), dia 30 (algo público).`,
  },
  "response-templates": {
    title: "Modelos de resposta para atendimento",
    desc: "Para quem trabalha com atendimento ao cliente e responde às mesmas perguntas todo dia",
    outcome: "Cinco modelos de resposta reutilizáveis, um fluxograma de solução para o problema mais comum, um checklist de informações a coletar e um FAQ para a equipe.",
    est_time: "1 hora",
    inputs: ["assunto", "problema"],
    prompt: `"Trabalho com atendimento ao cliente. Recebo muitas perguntas sobre [assunto].

Me ajude a:
1. Redigir 5 respostas-padrão
2. Criar um fluxograma de solução para [problema]
3. Sugerir as informações a coletar do cliente
4. Escrever um FAQ para a equipe"`,
    sample_output: `**Modelos**
1. **Confirmação** — "Recebido, [nome]. Já estou verificando — retorno em até 2 horas."
2. **Pedido de informação** — "Para eu conseguir avançar: você pode me enviar [X, Y]?"
3. **Problema conhecido** — "Sim, já conhecemos esse problema — a correção sai em [data]. Enquanto isso: [...]"
4. **Escalonamento** — "Estou envolvendo a equipe de [área]. O responsável é [nome]. As atualizações virão nesta conversa."
5. **Solução** — "[Correção] já está no ar. Posso ajudar em mais alguma coisa neste atendimento?"

**Fluxograma** (problema de login): Redefinir senha? → Sim: enviar link / Não: tem verificação em duas etapas? → Sim: o código funciona? → escalonar.`,
  },
  "overwhelm-recovery": {
    title: "Saindo da sobrecarga",
    desc: "Para quem está sobrecarregado e não sabe por onde começar",
    outcome: "Um método de priorização, um modelo de agenda diária e semanal, três hábitos de foco e ferramentas indicadas para o seu aparelho.",
    est_time: "1 hora",
    inputs: ["cargo", "problema específico", "Mac/Windows/celular"],
    prompt: `"Estou sobrecarregado. Sou [cargo] e tenho dificuldade com [problema específico].

Me ajude a:
1. Priorizar as tarefas com um método simples
2. Criar um modelo de agenda diária/semanal
3. Sugerir 3 hábitos de foco
4. Indicar ferramentas para [Mac/Windows/celular]"`,
    sample_output: `**Priorização (Eisenhower + energia)**
1. Urgente + importante → na primeira hora, quando a energia está alta
2. Importante e não urgente → agendar em blocos de trabalho focado
3. Urgente e não importante → juntar num horário de 30 min
4. Nenhum dos dois → apagar, não adiar

**Modelo de dia**
- 09:00–10:30 — Bloco de foco 1 (notificações desligadas, celular longe)
- 10:30–11:00 — Triagem de e-mail / WhatsApp / Slack
- 11:00–12:30 — Bloco de foco 2
- Tarde: reuniões + tarefas mais leves

**Hábitos:** (1) caixa de entrada zerada até as 17h, (2) uma revisão semanal, (3) 50 min de foco, 10 min de pausa.

**Ferramentas para Mac:** Things 3, Cron, Raycast.`,
  },
  "standard-operating-procedure-sop-writer": {
    title: "Redator de procedimento operacional padrão (POP)",
    desc: "Para gerentes de operações, líderes de equipe e quem precisa documentar um processo que se repete",
    outcome: "Um POP claro, passo a passo, com papéis, pré-requisitos e verificações que um funcionário novo consiga seguir sozinho.",
    est_time: "20 min",
    inputs: ["nome do processo", "quem executa", "passos aproximados", "sistemas/ferramentas", "frequência e risco"],
    prompt: `Você é especialista em documentação de operações. Transforme o meu processo, ainda bagunçado, num Procedimento Operacional Padrão (POP) limpo.

Nome do processo: [ex.: cadastro de um novo fornecedor]
Quem executa: [cargo(s)]
Como funciona hoje (passos aproximados, mesmo bagunçados): [descreva / cole]
Sistemas/ferramentas envolvidos: [liste]
Frequência e criticidade: [com que frequência, e o risco se for feito errado]

Produza um POP com:
1. Objetivo, escopo e quando este procedimento se aplica
2. Papéis e responsabilidades, e os pré-requisitos/insumos necessários antes de começar
3. Instruções numeradas, passo a passo, em linguagem simples, indicando o sistema/tela de cada passo
4. Pontos de decisão e tratamento de exceções ("se X, então...")
5. Verificações de qualidade / critério de conclusão, e uma tabela curta de histórico de revisões
Deixe conciso o bastante para que um funcionário novo consiga seguir sem precisar perguntar nada.`,
    sample_output: "",
  },
  "weekly-review": {
    title: "Revisão semanal",
    desc: "Para profissionais e gestores que querem um ritual de fim de semana para fechar pendências e planejar com intenção",
    outcome: "Um resumo da semana, 3 aprendizados, uma lista de tarefas da próxima semana distribuída por dia e uma coisa para largar.",
    est_time: "10 min",
    inputs: ["destaques e conquistas da semana", "dificuldades e pendências da semana", "principais prioridades da próxima semana (até 5)", "prazos ou eventos próximos", "nível de energia na semana (baixo/médio/alto)", "uma coisa para fazer diferente na próxima semana"],
    prompt: `Me conduza por uma revisão semanal estruturada e pelo planejamento da próxima semana.

Destaques da semana (conquistas, entregas): [liste o que você terminou ou o que deu certo]
Dificuldades da semana (o que não saiu, o que foi difícil): [liste pendências e pontos de atrito]
Principais prioridades da próxima semana: [liste até 5 coisas que precisam acontecer]
Prazos ou eventos próximos: [reuniões, lançamentos, entregas nos próximos 7 a 14 dias]
Nível de energia nesta semana: [baixo / médio / alto]
Uma coisa que quero fazer diferente na próxima semana: [qualquer mudança de hábito, rotina ou abordagem]

Com base nisso, produza:
1. Um breve "Resumo da semana" (3 a 5 frases) que conte a história da semana com justiça
2. Três aprendizados da semana (incluindo um que venha das dificuldades)
3. Uma lista de tarefas priorizada para a próxima semana, em blocos de segunda a sexta, com estimativas realistas de tempo
4. Uma coisa para largar, adiar ou delegar da lista da próxima semana, para proteger o tempo de trabalho focado
5. Uma frase de "conquista da semana" para começar a segunda com embalo
6. Uma pergunta para refletir no fim de semana que deixe a próxima semana mais intencional`,
    sample_output: "",
  },
  "meeting-agenda": {
    title: "Pauta de reunião",
    desc: "Para quem organiza reuniões e quer que cada uma termine com decisões claras, sem perda de tempo",
    outcome: "Um pacote completo de reunião: checklist prévio, pauta com tempo definido, perguntas-chave e modelo de acompanhamento.",
    est_time: "5 min",
    inputs: ["objetivo da reunião em uma frase (o que precisa ser decidido ou resolvido)", "tipo de reunião (decisão, brainstorm, status etc.)", "participantes e seus papéis", "duração da reunião", "contexto ou histórico", "tensões ou temas polêmicos conhecidos"],
    prompt: `Crie uma pauta de reunião focada e com tempo definido a partir das informações a seguir.

Objetivo da reunião: [uma frase — o que precisa estar decidido, alinhado ou resolvido no fim?]
Tipo de reunião: [ex.: reunião de decisão, brainstorm, atualização de status, retrospectiva, kickoff, 1:1]
Participantes e papéis: [liste nomes/papéis — quem decide?]
Duração: [30 min / 45 min / 60 min / 90 min]
Contexto: [o contexto que os participantes precisam, ou cole o material de leitura prévia]
Tensões ou divergências conhecidas: [algum tema polêmico que exija facilitação cuidadosa?]

Produza:
1. Um checklist prévio (o que enviar aos participantes 24 horas antes)
2. Uma pauta com o tempo exato de cada parte e o papel de quem conduz em cada uma
3. Uma abertura — a frase de 2 linhas "por que estamos aqui e como é o sucesso"
4. Três pontos de decisão ou perguntas para discussão, do mais crítico ao menos crítico
5. Uma regra de "estacionamento" — como lidar com temas que surgem mas estão fora do escopo
6. Um ritual de fechamento — como terminar com responsáveis, ações e prazos claros
7. Um modelo de acompanhamento pós-reunião (resumo com decisões e tabela de tarefas)`,
    sample_output: "",
  },
  "quick-market-scan": {
    title: "Panorama rápido de mercado",
    desc: "Para quem precisa entender um mercado novo em uma hora",
    outcome: "Os cinco principais players, tamanho e crescimento do mercado, tendências principais, notícias recentes e três fontes para se aprofundar.",
    est_time: "1 hora",
    inputs: ["mercado/setor"],
    prompt: `"Preciso de um panorama rápido de [mercado/setor].

Por favor:
1. Liste os 5 principais players
2. Descreva o tamanho e o crescimento do mercado
3. Identifique as principais tendências
4. Aponte notícias e movimentos recentes
5. Sugira 3 fontes para eu me aprofundar"`,
    sample_output: `**Principais players** (só um exemplo do formato, não são dados reais)
1. Player A — líder tradicional, ~38% de participação, produto evolui devagar
2. Player B — líder em preço, crescendo entre pequenas e médias empresas
3. Player C — desafiante focado em design, captou US$ 80 mi na última rodada
4. Player D — aposta em código aberto, comunidade forte de desenvolvedores
5. Player E — especialista vertical (saúde)

**Mercado:** ~US$ 8,4 bi, crescimento anual composto de 14%, fragmentando-se em nichos verticais.

**Tendências:** consolidação no núcleo, corrida por nichos verticais, poder de preço vindo de recursos de IA.

**Para se aprofundar:** [relatório de consultoria de mercado] · [tese de um fundo de investimento] · [análise recente de imprensa especializada]. Peça sempre a fonte e confira os números antes de usar.`,
  },
  "customer-feedback-summary": {
    title: "Resumo de feedback de clientes",
    desc: "Para quem precisa transformar comentários soltos de clientes em prioridades",
    outcome: "Cinco temas agrupados, as cinco principais reclamações com a frequência, três ganhos rápidos e um modelo de acompanhamento — tirados dos comentários originais.",
    est_time: "30 min",
    inputs: ["pesquisas/avaliações/ligações", "cole de 5 a 10 exemplos"],
    prompt: `"Preciso analisar o feedback de clientes vindo de [pesquisas/avaliações/ligações].

Me ajude a:
1. Resumir os principais temas em linguagem simples
2. Identificar as 5 principais reclamações
3. Sugerir 3 ganhos rápidos
4. Criar um modelo simples de acompanhamento

Exemplos de feedback: [cole de 5 a 10 exemplos]"`,
    sample_output: `**Temas** (n=87 comentários)
- Dificuldade no início de uso (34%)
- Demora no suporte (22%)
- Falta de integrações (18%)
- Preço pouco claro (15%)
- Lentidão (11%)

**Principais reclamações**
1. "Não achei por onde começar" — 28 menções
2. "Esperei mais de 3 dias por uma resposta" — 19 menções
3. "Não conecta com o Slack" — 14 menções

**Ganhos rápidos**
- Incluir um checklist guiado no primeiro acesso (resolve o nº 1)
- Confirmar o recebimento dos chamados em até 5 min, automaticamente (ameniza o nº 2)
- Construir a integração com o Slack (resolve o nº 3)`,
  },
  "ai-adoption-gap-analysis-for-my-business": {
    title: "Onde minha empresa está atrasada na adoção de IA",
    desc: "Para donos de pequenas e médias empresas, gerentes de operações, equipes não técnicas e executivos avaliando o retorno da IA",
    outcome: "Um roteiro de adoção de IA sob medida, com 5 casos de uso em ordem de prioridade, ferramentas, prazos e um ganho rápido para hoje.",
    est_time: "30 min",
    inputs: ["setor, porte, atividade principal", "liste ou nenhuma", "descreva de 3 a 5", "descreva", "descreva", "faixa mensal"],
    prompt: `Me ajude a identificar onde minha empresa está atrasada na adoção de IA em relação aos líderes do setor.

Minha empresa: [setor, porte, atividade principal]
Ferramentas de IA que usamos hoje: [liste ou nenhuma]
Processos que mais tomam tempo: [descreva de 3 a 5]
Principais dores: [descreva]
Tamanho da equipe e capacidade técnica: [descreva]
Orçamento para ferramentas de IA: [faixa mensal]

Por favor:
1. Dê uma nota de 1 a 5 para a nossa adoção atual de IA e explique
2. Liste os 5 casos de uso de IA com maior retorno para uma empresa como a minha
3. Para cada um: ferramenta recomendada, tempo de implantação, economia de tempo esperada
4. Roteiro: o que fazer na semana 1, no mês 1 e no mês 3
5. Aponte um ganho rápido que leve menos de 2 horas para implantar hoje`,
    sample_output: "",
  },
  "process-improvement-ideas": {
    title: "Ideias para melhorar um processo",
    desc: "Para quem quer melhorar um processo operacional e convencer o gestor",
    outcome: "Três ideias concretas de melhoria, uma comparação antes/depois, um rascunho de e-mail com a proposta e as métricas que valem a pena acompanhar.",
    est_time: "30 min",
    inputs: ["estoque/atendimento/produção", "descreva rapidamente", "liste 2 ou 3"],
    prompt: `"Quero melhorar nosso processo de [estoque/atendimento/produção].

Processo atual: [descreva rapidamente]
Principais problemas: [liste 2 ou 3]

Por favor:
1. Sugira 3 ideias de melhoria
2. Crie uma comparação antes/depois
3. Redija um e-mail propondo isso
4. Liste quais dados acompanhar"`,
    sample_output: `**Três ideias**
1. **Juntar a contagem diária** numa única conferência no fim do turno (economiza ~40 min/dia).
2. **Etiquetar com QR code os 50 itens mais movimentados**, para o recebimento escanear em vez de digitar.
3. **Reposição automática** no nível mínimo, por uma planilha compartilhada (fim das rupturas de estoque).

**Antes → Depois**
- Contagem manual, 5 vezes ao dia → 1 leitura, no fim do turno
- Tempo médio de recebimento: 12 min → 4 min
- Rupturas por mês: 7 → no máximo 1

**Rascunho de e-mail**
> Olá, [gestor], mapeei três mudanças no recebimento que podem economizar ~15 horas por semana sem nenhuma ferramenta nova. Podemos ver isso rapidinho na sexta às 14h?`,
  },
};
