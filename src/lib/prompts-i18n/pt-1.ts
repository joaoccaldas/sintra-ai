import type { PromptText } from "../promptsI18n";

export const PT_1: Record<string, PromptText> = {
  "explain-anything-in-plain-english": {
    title: "Explique qualquer coisa em linguagem simples",
    desc: "Para quem quer entender algo rápido",
    outcome: "Uma explicação sem jargão, com uma analogia e as três coisas que realmente importam.",
    inputs: ["conceito ou assunto"],
    prompt: "Explique [conceito ou assunto] para mim como se eu não tivesse nenhum conhecimento prévio. Use uma analogia, me diga as 3 coisas principais que preciso saber e o que posso ignorar por enquanto.",
    sample_output: `**O conceito:** Kubernetes

**Analogia:** Pense nos seus aplicativos como contêineres de carga. O Kubernetes é o porto: decide quais navios (servidores) levam quais contêineres, muda a rota automaticamente se um navio tiver problema e aumenta a capacidade quando a demanda sobe.

**3 coisas que você precisa saber:**
1. Ele se recupera sozinho: se o seu aplicativo cair, o Kubernetes o reinicia
2. Ele escala: chegou mais tráfego, ele cria mais instâncias automaticamente
3. Ele abstrai a infraestrutura: você descreve *o que* quer, não *onde* vai rodar

**Pode ignorar por enquanto:** etcd, detalhes internos do plano de controle, plugins CNI — isso é assunto de operação, a menos que você mesmo administre o cluster.`,
  },
  "one-line-tldr-for-any-article": {
    title: "Resumo em uma linha de qualquer artigo",
    desc: "Para quem precisa triar conteúdos longos rapidamente",
    outcome: "Um resumo de uma linha, três pontos principais e uma pergunta sem resposta — em menos de 30 segundos.",
    est_time: "1 min",
    inputs: ["cole o artigo ou texto"],
    prompt: `Leia este texto e me dê:
1. Um resumo em uma frase (menos de 20 palavras)
2. Três pontos principais em tópicos
3. Uma pergunta que o artigo deixa sem resposta

Texto:
[cole o artigo ou texto]`,
    sample_output: `**Resumo:** O resultado de 2026 do Google superou as expectativas, com a receita da API Gemini triplicando em um ano.

**Pontos principais:**
- A API Gemini já gera US$ 4,2 bi de receita anualizada, ante US$ 1,4 bi em 2025
- A margem operacional da divisão de nuvem subiu para 32%, alta de 5 p.p.
- A receita de anúncios na busca caiu 3%, já que as respostas com IA reduzem os cliques

**Pergunta em aberto:** Quanto do crescimento da API Gemini é uso interno (produtos do Google) e quanto é uso de desenvolvedores externos?`,
  },
  "summarise-any-document-or-article": {
    title: "Resuma qualquer documento ou artigo",
    desc: "Para quem lê muito e precisa dos pontos principais rápido",
    outcome: "Resumo em 5 tópicos com a principal conclusão, riscos sinalizados e uma ação concreta.",
    inputs: ["tipo de documento", "cole o conteúdo"],
    prompt: `Resuma o [tipo de documento] a seguir em 5 tópicos. Destaque a conclusão mais importante, aponte riscos ou questões em aberto e indique uma ação que eu possa tomar hoje.

[cole o conteúdo]`,
    sample_output: `**Resumo: atualização para investidores do 3º trimestre**

- A receita recorrente anual chegou a US$ 4,2 mi (+18% no trimestre), puxada pela expansão em clientes grandes, não por clientes novos
- O churn subiu para 3,2% — duas contas grandes saíram alegando "falta de integrações"
- O plano é contratar 6 engenheiros até o fim do ano; há 2 propostas em aberto
- O caixa dura 22 meses no ritmo atual; a meta da Série B é o 1º trimestre do ano que vem
- Roadmap: a API v2 é a prioridade número um do 4º trimestre

**Conclusão mais importante:** O crescimento é saudável, mas o sinal de churn por integrações exige resposta imediata do produto.

**Risco:** Se as duas propostas não fecharem, o plano de engenharia atrasa e a API v2 fica em risco.

**Ação para hoje:** Marque uma conversa de 30 minutos com as duas contas que saíram para validar a lacuna de integração antes de fechar o roadmap.`,
  },
  "rewrite-this-more-clearly": {
    title: "Reescreva este texto com mais clareza",
    desc: "Para quem quer se comunicar com mais clareza",
    outcome: "Uma versão revisada e em linguagem simples, mais uma frase explicando a principal mudança.",
    inputs: ["cole o texto"],
    prompt: `Reescreva o texto a seguir para que fique mais claro e direto. Tire o jargão, encurte as frases e mantenha o sentido principal. Depois, me dê uma frase explicando a principal mudança que você fez.

[cole o texto]`,
    sample_output: `**Original:** "Com o intuito de viabilizar a otimização das nossas iniciativas de sinergia multifuncional, passaremos a alavancar um novo paradigma de frameworks colaborativos daqui em diante."

**Reescrito:** "Vamos adotar um novo jeito de as equipes trabalharem juntas."

**Principal mudança:** Tirei todo o jargão corporativo e reduzi de 24 para 10 palavras sem perder o sentido.`,
  },
  "draft-a-quick-reply-email": {
    title: "Escreva uma resposta rápida de e-mail",
    desc: "Para quem tem a caixa de entrada cheia e quer responder mais rápido",
    outcome: "Uma resposta curta e profissional, com menos de 80 palavras e um próximo passo claro.",
    inputs: ["cole o e-mail que você recebeu"],
    prompt: `Escreva uma resposta curta para a mensagem a seguir. Use menos de 80 palavras, seja simpático mas profissional, responda diretamente à pergunta principal e termine com um próximo passo claro.

[cole o e-mail que você recebeu]`,
    sample_output: `Oi, Mariana,

Obrigado pelo contato — sim, podemos passar a reunião de quinta para as 15h em vez das 14h. Fica perfeito.

Já envio o convite atualizado. Até lá, para revisarmos juntos o plano do 4º trimestre.

Abraço,
Rafael`,
  },
  "write-a-linkedin-post-from-a-rough-idea": {
    title: "Transforme uma ideia solta em post para o LinkedIn",
    desc: "Para profissionais que querem ter presença, mas odeiam escrever do zero",
    outcome: "Um post de 200 palavras para o LinkedIn, com abertura que prende e uma lição clara.",
    inputs: ["sua ideia ou tópicos soltos"],
    prompt: "Transforme esta ideia solta em um post para o LinkedIn: [sua ideia ou tópicos soltos]. Deixe o texto envolvente, mas sem exagero. Abra com uma frase que prenda a atenção, conte um aprendizado ou uma história e termine com uma pergunta ou lição. Use menos de 200 palavras.",
    sample_output: `Quase lançamos o produto errado.

Três meses atrás, tínhamos certeza de que os usuários queriam um painel. Fizemos protótipos, escrevemos especificações e deixamos a engenharia pronta para começar.

Aí fizemos 8 conversas com clientes.

Ninguém ligava para o painel. Eles queriam uma coisa só: tirar os dados de lá mais rápido. O painel era só o jeito que eles imaginavam para isso.

Matamos o painel. Fizemos uma exportação com um clique. Lançamos em 2 semanas. O NPS subiu 18 pontos.

A lição: usuários descrevem soluções, não problemas. Seu trabalho é perguntar uma camada mais fundo — *por que* você quer isso?

Qual foi a última certeza que uma conversa com cliente derrubou para você?`,
  },
  "turn-meeting-notes-into-action-items": {
    title: "Transforme anotações de reunião em tarefas",
    desc: "Para quem anota reuniões e precisa distribuir as anotações rápido",
    outcome: "Tabela estruturada de tarefas + um resumo de 2 frases pronto para o Slack ou WhatsApp.",
    inputs: ["cole as anotações da reunião"],
    prompt: `Tenho anotações soltas de uma reunião. Extraia todas as tarefas numa tabela limpa com: Responsável, Ação, Prazo (se mencionado). Depois escreva um resumo da reunião em 2 frases que eu possa colar no Slack.

Anotações: [cole as anotações da reunião]`,
    sample_output: `**Tarefas**

| Responsável | Ação | Prazo |
|---|---|---|
| Priya | Enviar a apresentação de preços revisada às contas corporativas | Sexta, fim do dia |
| Marcos | Reservar o local do kickoff do 4º trimestre | Próxima quarta |
| Equipe | Revisar os OKRs atualizados antes da próxima reunião | Quinta de manhã |

**Resumo para o Slack:**
Alinhamos as prioridades do 4º trimestre — a atualização de preços e a reserva do local são os dois pontos travados. A lista completa de tarefas está no Notion.`,
  },
  "generate-a-pro-con-list": {
    title: "Monte uma lista de prós e contras",
    desc: "Para quem precisa tomar uma decisão e quer uma visão organizada rápido",
    outcome: "Uma tabela de prós e contras com pesos para as duas opções, mais uma recomendação clara.",
    inputs: ["opção A", "opção B", "sua situação"],
    prompt: "Preciso decidir entre [opção A] e [opção B] no contexto de [sua situação]. Monte uma tabela de prós e contras para cada uma, dê peso aos fatores mais importantes e me dê sua recomendação com uma justificativa de uma frase.",
    sample_output: `**Opção A: contratar um designer CLT**

| Prós | Contras |
|---|---|
| Consistência profunda com a marca | 3 meses até render bem |
| Integrado ao time | Custo alto (salário + encargos) |
| Ativo de longo prazo | Risco se a demanda cair |

**Opção B: contratar uma agência de design**

| Prós | Contras |
|---|---|
| Começa rápido (1–2 semanas) | Menos domínio da marca |
| Escopo flexível | Custo por hora maior |
| Sem risco de contratação | Mais esforço de comunicação |

**Recomendação:** Comece com a agência. O roadmap do produto ainda está mudando — fechar uma contratação fixa antes de definir a direção de design é prematuro.`,
  },
  "create-a-template-from-a-one-off-doc": {
    title: "Transforme um documento avulso em modelo",
    desc: "Para quem escreve sempre o mesmo tipo de documento",
    outcome: "Um modelo limpo e identificado, com instruções nos campos, pronto para reutilizar.",
    inputs: ["cole o documento"],
    prompt: `Transforme o documento avulso a seguir em um modelo reutilizável. Troque nomes, datas e números específicos por marcadores claros como [MARCADOR]. Acrescente um comentário curto acima de cada marcador explicando o que preencher.

[cole o documento]`,
    sample_output: `**BRIEFING DE KICKOFF DE PROJETO**

<!-- Nome do projeto: ex. "Novo site — 1º tri" -->
**Projeto:** [NOME DO PROJETO]

<!-- Uma frase descrevendo o objetivo -->
**Objetivo:** [OBJETIVO DO PROJETO]

<!-- Formato: DD de mês de AAAA -->
**Data de lançamento:** [DATA PREVISTA DE LANÇAMENTO]

<!-- Liste 2 a 4 pessoas e o papel de cada uma -->
**Equipe:**
- [NOME] — [PAPEL]
- [NOME] — [PAPEL]

<!-- Como é o sucesso? Liste 2 ou 3 resultados mensuráveis -->
**Métricas de sucesso:**
1. [MÉTRICA 1]
2. [MÉTRICA 2]`,
  },
  "meeting-notes-to-action-items": {
    title: "De anotações de reunião a lista de tarefas",
    desc: "Para quem participa de reuniões e precisa tirar os próximos passos rápido",
    outcome: "Uma lista de tarefas limpa e fácil de ler, extraída das anotações brutas em menos de um minuto.",
    est_time: "2 min",
    inputs: ["cole suas anotações da reunião"],
    prompt: `Converta estas anotações de reunião numa lista de tarefas limpa.

Anotações da reunião:
[cole suas anotações da reunião]

Resultado:
- Lista de tarefas em tópicos
- Responsável por cada item (se mencionado)
- Prazo (se mencionado)
- Questões em aberto que precisam de acompanhamento`,
    sample_output: `**Tarefas — reunião de produto, 24 de maio**

- [ ] **Ana** — Compartilhar a apresentação do roadmap atualizado até sexta
- [ ] **Carlos** — Corrigir o bug de login antes do lançamento de quinta
- [ ] **Equipe** — Revisar os OKRs do 3º trimestre antes da reunião geral de segunda
- [ ] **Marketing** — Escrever o texto de lançamento da Funcionalidade X até o fim da semana

**Questões em aberto:**
- Quem é o responsável pelo redesenho do painel?
- Qual é o prazo de aprovação do orçamento da nova ferramenta?`,
  },
};
