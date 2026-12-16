import type { PromptText } from "../promptsI18n";

export const PT_2: Record<string, PromptText> = {
  "rewrite-this-email-to-sound-more-professional": {
    title: "Deixe este e-mail mais profissional",
    desc: "Para quem quer que seus e-mails causem uma primeira impressão melhor",
    outcome: "Uma versão revisada e profissional do seu e-mail, mais limpa e mais eficaz.",
    est_time: "3 min",
    inputs: ["cole o rascunho do e-mail", "formal / cordial e profissional / direto", "para quem você está escrevendo"],
    prompt: `Reescreva este e-mail para que soe mais profissional e claro, sem perder o sentido original. Seja conciso.

E-mail original:
[cole o rascunho do e-mail]

Tom: [formal / cordial e profissional / direto]
Contexto: [para quem você está escrevendo — ex.: um cliente, seu gestor, um contato novo]`,
    sample_output: `**Original:** oi marcos so passando pra saber da proposta, consegue me mandar qdo der? valeu

**Reescrito (cordial e profissional):**

Olá, Marcos,

Gostaria de saber como está a proposta — você consegue me enviar quando tiver um momento? Fico à disposição para tirar qualquer dúvida.

Obrigado,
[Seu nome]`,
  },
  "write-a-compelling-blog-introduction": {
    title: "Escreva uma introdução de blog que prende",
    desc: "Para criadores de conteúdo e profissionais de marketing que querem uma abertura forte",
    outcome: "Três introduções de blog prontas para usar, cada uma com um tipo diferente de gancho.",
    est_time: "5 min",
    inputs: ["o tema do seu post", "quem vai ler", "do que trata o post"],
    prompt: `Escreva 3 introduções alternativas (só o primeiro parágrafo) para um post de blog.

Tema: [o tema do seu post]
Público-alvo: [quem vai ler]
Argumento ou lição principal: [do que trata o post]

Use um tipo de gancho diferente em cada introdução:
1. Afirmação ousada, contra o senso comum
2. Estatística ou fato específico e surpreendente
3. Pequena história ou cenário concreto`,
    sample_output: `**Tema:** Por que a maioria dos OKRs de equipe fracassa

**1. Contra o senso comum:**
OKRs não fracassam porque as equipes definem metas ruins. Fracassam porque o ritual inteiro foi desenhado para parecer produtivo, não para ser produtivo.

**2. Estatística:**
Só uma pequena parte dos profissionais diz que os OKRs ajudaram a priorizar o trabalho do dia a dia [confira e cite uma pesquisa real]. O resto escreve OKRs para o chefe.

**3. História:**
No último trimestre, a equipe da Sofia bateu todos os OKRs. E não entregou nada que os clientes valorizassem. Veja o que isso ensinou a eles sobre definir metas.`,
  },
  "write-a-resume-bullet-that-shows-impact": {
    title: "Escreva um item de currículo que mostre impacto",
    desc: "Para quem busca emprego e quer itens de currículo que passem pelos filtros automáticos (ATS) e impressionem recrutadores",
    outcome: "Um item de currículo revisado, com o resultado em primeiro lugar, e dicas caso você não tenha números exatos.",
    est_time: "3 min",
    inputs: ["cole o item atual do seu currículo", "qual era o cargo e em qual equipe/empresa"],
    prompt: `Reescreva este item do meu currículo para mostrar impacto mensurável, no formato: [verbo de ação] + [o que você fez] + [resultado / número].

Item original:
[cole o item atual do seu currículo]

Contexto: [qual era o cargo e em qual equipe/empresa]

Se eu não tiver números exatos, sugira 2 ou 3 formas de estimar ou descrever o impacto sem inventar dados.`,
    sample_output: `**Original:** Trabalhei na melhoria do processo de onboarding de clientes

**Opções reescritas:**

1. Redesenhei o fluxo de onboarding de clientes, reduzindo o tempo até o primeiro valor de 14 para 4 dias e aumentando a ativação em 30 dias em 22%
2. Liderei um projeto multifuncional de onboarding que reduziu em cerca de 35% os chamados de suporte nos primeiros 30 dias (comparação antes/depois)
3. Reformulei a documentação de onboarding e as orientações dentro do app para mais de 2.000 novos clientes por mês

**Se você não tem métricas:**
- Pergunte ao seu gestor ou consulte os painéis da equipe
- Use linguagem relativa: "reduziu em ~X%" ou "eliminou"
- Descreva a escala: "atendendo 10 mil usuários" ou "em 5 linhas de produto"`,
  },
  "simplify-a-legal-or-technical-clause": {
    title: "Simplifique uma cláusula jurídica ou técnica",
    desc: "Para quem precisa entender um contrato, termos de uso ou uma cláusula de política",
    outcome: "Uma explicação simples da cláusula: o que significa, o que exige e quais são as armadilhas.",
    est_time: "2 min",
    inputs: ["cole a cláusula ou o parágrafo"],
    prompt: `Simplifique esta cláusula jurídica ou técnica em linguagem simples, que alguém de fora da área consiga entender.

Cláusula:
[cole a cláusula ou o parágrafo]

Me diga:
1. O que ela significa, em 1 ou 2 frases simples
2. Com o que estou concordando ou o que ela exige de mim
3. Qualquer risco ou pegadinha que eu deva conhecer

Não me dê orientação jurídica — só me ajude a entender a linguagem.`,
    sample_output: `**Cláusula:** "O licenciante reserva-se o direito de modificar, suspender ou encerrar o serviço, no todo ou em parte, a qualquer tempo e sem aviso prévio, não sendo responsável por quaisquer perdas ou danos daí decorrentes."

**O que significa:** A empresa pode mudar, pausar ou desligar o serviço quando quiser, sem precisar avisar você antes.

**O que exige de você:** Nada — a cláusula é unilateral. Ela só limita o que você pode reclamar contra a empresa.

**Possível pegadinha:** Se o seu negócio depende desse serviço, você não tem proteção contratual caso ele acabe ou mude muito. Veja se existe um SLA ou contrato empresarial com garantia de disponibilidade. (No Brasil, o Código de Defesa do Consumidor pode limitar cláusulas assim em relações de consumo — confirme com um advogado se for o seu caso.)`,
  },
  "email-templates": {
    title: "Modelos de e-mail",
    desc: "Para quem manda os mesmos tipos de e-mail toda semana",
    outcome: "Cinco modelos reutilizáveis — primeiro contato, cobrança, pedido de reunião, agradecimento, atualização de status — curtos e práticos.",
    est_time: "30 min",
    inputs: ["situação", "profissional/cordial/urgente"],
    prompt: `"Preciso de modelos de e-mail para [situação].

Crie:
1. Primeiro contato
2. Cobrança depois de ficar sem resposta
3. Pedido de reunião
4. Agradecimento após a reunião
5. Atualização de status

Tom: [profissional/cordial/urgente]
Deixe os modelos curtos e práticos."`,
    sample_output: `**Primeiro contato**
> Assunto: [empresa deles] × [sua empresa] — uma ideia rápida
> Olá, [nome], vi [sinal específico]. Ajudamos [pessoas como eles] a [resultado específico]. Topa uma conversa de 15 minutos na semana que vem?

**Cobrança (sem resposta)**
> Assunto: retomando este assunto
> Olá, [nome], voltando por aqui. Se esta semana estiver corrida, é só me avisar que eu volto a falar em [mês].

**Pedido de reunião**
> Assunto: 20 min sobre [tema]?
> Objetivo: decidir [X]. Terça às 10h ou quinta às 14h — qual fica melhor?

**Agradecimento**
> Obrigado pelo tempo. Três coisas que fiquei de enviar: [...]. Falamos em [data].

**Atualização de status**
> [Projeto] · [cor] · [manchete de 1 linha]. Avanços: [...]. Riscos: [...]. Pedidos: [...].`,
  },
  "process-documentation": {
    title: "Documentação de processos",
    desc: "Para quem precisa tirar um processo da cabeça das pessoas e colocá-lo no papel",
    outcome: "Um passo a passo com pontos de verificação, seção de solução de problemas, formato fácil de consultar e uma sugestão de onde guardar.",
    est_time: "1 hora",
    inputs: ["tarefa/processo", "novos funcionários/equipe/clientes", "informal/está na cabeça das pessoas"],
    prompt: `"Preciso documentar como [tarefa/processo].

Público: [novos funcionários/equipe/clientes]
Conhecimento atual: [informal/está na cabeça das pessoas]

Me ajude a:
1. Criar um passo a passo
2. Incluir capturas de tela/pontos de verificação
3. Incluir uma seção de solução de problemas
4. Deixar fácil de consultar (tópicos)
5. Sugerir onde guardar"`,
    sample_output: `**Estrutura do documento**
1. Para quem é (1 linha)
2. Pré-requisitos (3 a 5 tópicos)
3. Passos (numerados, uma captura de tela a cada 3)
4. Checklist de verificação
5. Solução de problemas (os 5 mais comuns)
6. Glossário
7. Última atualização + responsável

**Tom:** imperativo, falando com o leitor — "Abra o arquivo", e não "O usuário abre o arquivo".

**Onde guardar:** se for sobre o produto → site de documentação (Mintlify); se for interno → Notion (uma página por processo, com link num índice de processos).`,
  },
  "slide-content": {
    title: "Conteúdo de apresentação",
    desc: "Para quem precisa montar uma apresentação com uma mensagem clara",
    outcome: "Um título + roteiro de 3 a 5 seções, notas para o apresentador, sugestões de imagens/gráficos, número recomendado de slides e frases de abertura e fechamento.",
    est_time: "1 hora",
    inputs: ["tema", "público", "X minutos", "uma frase", "o que você tem"],
    prompt: `"Preciso criar uma apresentação sobre [tema] para [público].

Duração: [X minutos]
Mensagem principal: [uma frase]
Dados: [o que você tem]

Por favor:
1. Crie um roteiro (título + 3 a 5 seções)
2. Escreva as notas do apresentador
3. Sugira imagens/gráficos
4. Recomende o número de slides
5. Proponha frases de abertura e de fechamento"`,
    sample_output: `**Roteiro (15 min)**
- Título — "Por que devemos apostar em X"
- Seção 1 — A mudança (3 slides, 4 min)
- Seção 2 — Nossa posição (2 slides, 3 min)
- Seção 3 — A porta de entrada (3 slides, 5 min)
- Seção 4 — O pedido (1 slide, 2 min)
- Perguntas (1 min)

**Abertura:** "Vou pedir uma decisão hoje, e chego nela em 12 minutos."

**Fechamento:** "Se aprovarmos, isto é o que fazemos na semana que vem. Se não aprovarmos, isto é do que vamos nos arrepender."

**Recomendação:** 10 slides. Menos é mais.`,
  },
  "product-changelog": {
    title: "Notas de versão do produto",
    desc: "Para gerentes de produto e redatores técnicos que transformam notas internas de versão em novidades para o cliente",
    outcome: "Um changelog revisado para o usuário, agrupado por tipo de mudança, com linguagem focada no benefício e um resumo dos destaques.",
    est_time: "5 min",
    inputs: ["número da versão ou data de lançamento", "cole as notas brutas dos desenvolvedores, mensagens de commit ou tickets", "público-alvo (usuários finais, clientes técnicos ou ambos)", "nome do produto"],
    prompt: `Reescreva as notas brutas de versão dos desenvolvedores num changelog de produto revisado e fácil de entender.

Versão: [número da versão ou data de lançamento]
Notas brutas:
[cole as notas brutas dos desenvolvedores, mensagens de commit ou tickets]

Público-alvo: [usuários finais / clientes técnicos / ambos]
Nome do produto: [nome do produto ou da área da funcionalidade]

Reescreva seguindo estas regras:
1. Comece pelo benefício para o usuário, não pela implementação técnica ("Agora você pode exportar para PDF", e não "Adicionado serializador de PDF")
2. Agrupe as mudanças em: Novidades, Melhorias, Correções e (se houver) Descontinuações
3. Escreva cada item como uma frase na voz ativa, com no máximo 25 palavras
4. Nas novidades, acrescente em itálico uma frase de "Por que isso importa"
5. Tire jargão interno, números de ticket e nomes de engenheiros
6. Destaque as 1 ou 2 principais mudanças num parágrafo curto no topo ("O que há de novo na [versão]")
7. Termine com uma linha de "Como atualizar", se fizer sentido

Tom: claro, simpático, confiante. Escreva para o usuário que não acompanha os seus commits no GitHub.`,
    sample_output: "",
  },
  "internal-announcement": {
    title: "Comunicado interno",
    desc: "Para gestores, chefes de gabinete e líderes de comunicação que redigem comunicados sensíveis ou para toda a empresa",
    outcome: "Um comunicado interno completo, com a notícia clara, contexto, impacto para os funcionários, perguntas frequentes e próximos passos.",
    est_time: "10 min",
    inputs: ["tipo de comunicado", "a notícia em termos simples", "data de vigência", "quem é afetado", "as 3 a 5 principais perguntas dos funcionários", "o que NÃO muda", "nome e cargo de quem envia", "canal de divulgação"],
    prompt: `Escreva um comunicado interno claro e bem estruturado sobre a notícia a seguir.

Tipo de comunicado: [ex.: mudança de liderança, reestruturação, nova política, marco do produto, mudança no escritório, demissões, aquisição]
A notícia em termos simples: [descreva o que está acontecendo]
Data de vigência: [quando isso passa a valer]
Quem é afetado: [a empresa toda / equipes específicas / cargos específicos]
Principais perguntas dos funcionários: [liste as 3 a 5 principais perguntas do tipo "e eu, como fico?"]
O que NÃO muda: [qualquer ponto importante para tranquilizar as pessoas]
Quem envia: [nome e cargo de quem envia]
Canal: [Slack / e-mail / reunião geral / blog interno]

Escreva o comunicado com:
1. Linha de assunto (e-mail) ou frase de abertura (Slack/post interno) — no máximo 10 palavras
2. Parágrafo de abertura: a notícia dita com clareza em 2 frases (sem esconder o principal)
3. Contexto: por que isso está acontecendo (com honestidade e franqueza)
4. Impacto: o que muda para os funcionários, separado por público se necessário
5. Perguntas frequentes: responda às 3 a 5 perguntas listadas acima
6. Próximos passos: o que os funcionários devem fazer e quando
7. Fechamento: onde tirar dúvidas (canal no Slack, e-mail, horários abertos de conversa)

Tom: transparente, empático, direto. Evite eufemismos corporativos.`,
    sample_output: "",
  },
  "meeting-prep": {
    title: "Preparação para reunião",
    desc: "Para quem quer chegar preparado a uma reunião importante",
    outcome: "Uma pauta, cinco perguntas certeiras, um modelo de e-mail de acompanhamento e um controle de tarefas — tudo em 5 minutos.",
    est_time: "15 min",
    inputs: ["tema", "com quem"],
    prompt: `"Tenho uma reunião sobre [tema] com [com quem].

Me ajude a:
1. Criar uma pauta
2. Sugerir 5 perguntas-chave
3. Redigir um modelo de e-mail de acompanhamento
4. Criar um controle de tarefas"`,
    sample_output: `**Pauta (30 min)**
1. Recapitulação do contexto (3 min)
2. Decisões necessárias (10 min) — liste 2 aqui
3. Riscos em aberto (8 min)
4. Próximos passos + responsáveis (5 min)
5. Estacionamento de assuntos (4 min)

**Perguntas a fazer**
1. Qual é o critério de sucesso disto em 30 dias?
2. Qual é o bloqueio que não estamos nomeando?
3. Quem é o único responsável final?
4. Que sinal vai nos dizer para corrigir o rumo?
5. Qual é a única coisa que estamos otimizando?

**Modelo de acompanhamento:** Decisões / Responsáveis / Riscos / Próxima conversa — uma linha cada.`,
  },
};
