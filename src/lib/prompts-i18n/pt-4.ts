import type { PromptText } from "../promptsI18n";

export const PT_4: Record<string, PromptText> = {
  "ai-powered-spreadsheet-analysis": {
    title: "Análise de planilhas com IA",
    desc: "Para analistas começando a usar IA no trabalho com planilhas",
    outcome: "Uma análise estruturada com tendências, anomalias, estatísticas-resumo, três conclusões e sugestões de gráficos — pronta para compartilhar.",
    est_time: "1 hora",
    inputs: ["descreva os dados", "contexto do setor/negócio", "Excel/Google Planilhas"],
    prompt: `"Tenho uma planilha com [descreva os dados]. Preciso analisá-la com IA.

Me ajude a:
1. Identificar tendências e padrões
2. Destacar anomalias ou valores fora da curva
3. Criar estatísticas-resumo
4. Gerar 3 conclusões principais
5. Sugerir visualizações

Contexto dos dados: [contexto do setor/negócio]
Formato: [Excel/Google Planilhas]

Entregue como uma análise estruturada que eu possa compartilhar."`,
    sample_output: `**Tendências**
- A receita da região Nordeste cresceu 18% no ano, 9 p.p. à frente das outras regiões
- O 4º trimestre ainda concentra 38% das vendas do ano (ante 34% três anos atrás)

**Anomalias**
- Dois itens (#A23, #A41) tiveram volume +200%, mas receita estável — problema de preço?
- Margem bruta negativa em três produtos-isca em março

**Estatísticas-resumo:** pedido médio de R$ 187, mediana de R$ 124, percentil 90 de R$ 412. Cauda longa dominada por clientes corporativos.

**Visualizações sugeridas:** cascata da receita anual por região; dispersão de volume × preço para o conjunto de itens.`,
  },
  "natural-language-excel-updates": {
    title: "Atualize o Excel com linguagem natural",
    desc: "Para analistas de FP&A que fazem atualizações trimestrais",
    outcome: "Os números realizados mais recentes na aba indicada, cabeçalhos trocados de E (estimado) para R (realizado), comentário de variação na própria planilha e um registro das fontes.",
    est_time: "5–10 min",
    inputs: ["NOME DA ABA", "tipo de dado", "fonte de dados", "nome", "aba específica"],
    prompt: `"Atualize a aba da planilha chamada @[NOME DA ABA] com os dados mais recentes de [tipo de dado] usando [fonte de dados].

Exemplo: 'Atualize a aba da planilha chamada @Balanço - Tri com o último resultado divulgado e os comentários da teleconferência usando a S&P Global'

Contexto:
- Pasta de trabalho: [nome]
- Aba: [aba específica]
- Fonte de dados: [S&P Global/Bloomberg/interna]
- Período: [1º tri/2º tri/etc.]

Por favor:
1. Traga os realizados mais recentes e substitua as estimativas
2. Atualize os cabeçalhos das colunas (E → R, de realizado)
3. Acrescente um comentário de variação
4. Confirme que as verificações = OK
5. Registre as fontes de dados"`,
    sample_output: `**Atualizações em @Balanço - 3º tri**
- Os realizados do 3º tri substituíram as estimativas nas colunas C:F (fonte: S&P Capital IQ, extraído em 12/05/2026 09:14 UTC)
- Cabeçalhos: "3T E" → "3T R"
- Nova linha: comentário de variação
- Todas as verificações OK ✓

**Comentário de variação inserido**
> Caixa US$ 28 mi acima da estimativa, puxado pela melhora do capital de giro (prazo médio de recebimento ↓ 4 dias). Dívida de longo prazo inalterada. Ágio recalculado pela aquisição de X.

**Registro de fontes:** acrescentado na aba \`_meta\`; inclui URL, horário da extração e campos alterados.`,
  },
  "build-any-power-bi-chart-with-a-natural-language-prompt": {
    title: "Crie qualquer gráfico no Power BI com um prompt em linguagem natural",
    desc: "Para usuários de Power BI que querem pular a configuração manual e usar o Copilot para gerar visuais na hora",
    outcome: "Um prompt pronto para colar no Copilot, o tipo de visual certo com justificativa, uma medida DAX inicial e duas dicas de formatação.",
    est_time: "15 min",
    inputs: ["tipo de gráfico, ex.: cascata / linha / dispersão / rosca", "nome da tabela fato e colunas relevantes", "nome da tabela de datas", "métrica principal, ex.: Receita, Unidades Vendidas", "dimensão de detalhamento, ex.: Região, Produto, Mês", "descreva a história que você quer mostrar"],
    prompt: `"Quero criar um gráfico de [tipo de gráfico, ex.: cascata / linha / dispersão / rosca] no Power BI.

Meus dados incluem:
- Tabela fato: [nome da tabela + colunas relevantes]
- Tabela de datas: [nome da tabela]
- Métrica principal: [ex.: Receita, Unidades Vendidas, Margem Bruta]
- Dimensão de detalhamento: [ex.: Região, Produto, Mês]

Quero mostrar: [descreva a história, ex.: 'como a receita mudou em relação ao ano anterior, mês a mês']

Me dê:
1. O prompt exato para colar no Copilot do Power BI e criar o gráfico
2. Qual tipo de visual escolher e por quê
3. Alguma medida DAX simples de que eu precise antes
4. Duas dicas de formatação para deixar pronto para apresentar"`,
    sample_output: `**Prompt para colar no Copilot:**
"Crie um gráfico de cascata mostrando a variação mensal da Receita em relação ao ano anterior. Use a tabela [Vendas] com [Receita] e [Data].[Mês]. Destaque os meses positivos em verde-azulado e os negativos em vermelho."

**Tipo de visual:** Cascata — o melhor para mostrar como a diferença de cada mês compõe a variação anual total.

**Medida DAX para criar antes:**
\`\`\`dax
Receita vs AA =
[Receita Total]
  - CALCULATE([Receita Total], SAMEPERIODLASTYEAR('Data'[Data]))
\`\`\`

**Dicas de formatação:**
- Ative os rótulos de dados para mostrar a diferença exata em cada barra
- Fixe o eixo Y no zero para que ganhos e perdas fiquem visualmente comparáveis`,
  },
  "quick-insights-from-spreadsheets": {
    title: "Conclusões rápidas a partir de planilhas",
    desc: "Para analistas iniciantes, conjuntos de dados pequenos e resumos rápidos",
    outcome: "Uma leitura em linguagem simples das três principais tendências, três especificações de gráfico para montar no Excel e duas perguntas de acompanhamento para o negócio.",
    est_time: "1 hora",
    inputs: ["descreva: ex.: vendas mensais de 12 meses", "cole ou descreva"],
    prompt: `"Tenho uma planilha com [descreva: ex.: vendas mensais de 12 meses].
Me ajude a:
1. Identificar as 3 principais tendências
2. Criar 3 gráficos simples para o meu gestor
3. Explicar em linguagem simples qualquer padrão incomum
4. Sugerir 2 perguntas que eu deveria investigar mais

Dados: [cole ou descreva]"`,
    sample_output: `**3 principais tendências**
1. A receita cresceu 14% no ano, acelerando no 3º trimestre (+22% contra +9% no 1º)
2. A região Sudeste superou a Sul pela primeira vez em 18 meses
3. Os meses de promoção (março, setembro) geraram 31% da receita do ano

**Gráficos a montar**
- Linha: receita mensal × ano anterior (12 + 12 pontos)
- Barras empilhadas: receita por região em cada trimestre
- Dispersão: gasto com promoção × receita incremental

**Padrão incomum:** a queda de 7% em agosto quebra o padrão sazonal. Vale perguntar à operação.

**Investigar**
- A queda de agosto foi falta de estoque ou demanda de verdade?
- A aceleração no Sudeste se mantém sem o efeito do câmbio?`,
  },
  "automated-commentary-writing": {
    title: "Redação automática de comentários financeiros",
    desc: "Para analistas de FP&A que passam horas escrevendo comentários",
    outcome: "Um bloco de resumo executivo, textos para cada linha da DRE, linguagem profissional, alertas destacados e sugestões de gráficos.",
    est_time: "1 hora",
    inputs: ["relatório/comitê"],
    prompt: `"Preciso escrever o comentário financeiro mensal para [relatório/comitê].

Dados disponíveis:
- Resumo da DRE
- Indicadores principais (receita, margem, despesas operacionais)
- Variação contra o orçamento e o ano anterior
- Destaques do negócio

Por favor:
1. Redija o resumo executivo (3 ou 4 tópicos)
2. Escreva o texto de cada seção
3. Use linguagem profissional, mas concisa
4. Destaque os sinais de alerta
5. Sugira gráficos/tabelas para incluir"`,
    sample_output: `**Resumo executivo**
- Receita de R$ 42,1 mi, +6,2% no ano, em linha com o orçamento
- Margem bruta de 68,1%, +120 p.b. sobre o ano anterior — os reajustes de preço estão se sustentando
- Despesas operacionais R$ 0,4 mi abaixo do previsto; atraso nas contratações de P&D
- Lucro operacional de R$ 12,6 mi; efeito cambial negativo de R$ 0,3 mi absorvido

**Texto sobre a receita**
> A receita de assinaturas cresceu 9% no ano, compensando a queda de 4% em serviços. A receita recorrente de novos clientes subiu 14%, mas a expansão da base desacelerou para 11% (ante 16% no trimestre anterior), em linha com a desaceleração observada nos concorrentes.

**Sinal de alerta:** as contratações abaixo do plano em P&D ameaçam o cronograma de produto do 1º trimestre.`,
  },
  "ai-assisted-variance-analysis": {
    title: "Análise de variações com IA",
    desc: "Para analistas de FP&A iniciantes e apoio ao fechamento do mês",
    outcome: "As cinco principais variações com explicação de um parágrafo, a classificação de cada uma entre \"exige ação\" ou \"ruído\" e um e-mail pronto para o gestor.",
    est_time: "1 hora",
    inputs: ["valor ou arquivo", "liste", "para comparação"],
    prompt: `"Acabei de fechar o mês e preciso explicar ao meu gestor as variações entre orçado e realizado.

Dados:
- Orçado: [valor ou arquivo]
- Realizado: [valor ou arquivo]
- Principais categorias: [liste]
- Mês anterior: [para comparação]

Me ajude a:
1. Identificar as 5 principais variações (positivas e negativas)
2. Escrever 2 ou 3 frases de explicação para cada uma
3. Apontar quais exigem ação e quais são ruído
4. Redigir o e-mail/atualização para o meu gestor
5. Sugerir perguntas de acompanhamento para as áreas"`,
    sample_output: `**5 principais variações (outubro × orçado)**
| Conta | Var. | Causa |
|---|---|---|
| Receita de assinaturas | +R$ 340 mil | Renovações antecipadas, tratar como diferença temporal |
| Infraestrutura de nuvem | +R$ 190 mil | Pico de uso por funcionalidade nova — investigar |
| Viagens | −R$ 60 mil | Verba de eventos não usada — sinalizar na reprevisão |
| Remuneração em ações | +R$ 110 mil | Novas contratações — já provisionado, ruído |
| Hospedagem | +R$ 45 mil | Excesso de tráfego de saída — revisar arquitetura |

**Ação × ruído:** as linhas 2 e 5 precisam de acompanhamento; o resto é ruído de calendário/provisão.

**E-mail ao gestor:** redigido, ~120 palavras, pronto para copiar.`,
  },
  "monthly-flash-report-builder": {
    title: "Montador de relatório flash mensal",
    desc: "Para controllers e equipes de FP&A que precisam dar um sinal rápido do mês antes do fechamento completo",
    outcome: "Um flash de uma página no 3º dia útil: DRE resumida, indicadores, variações contra o plano e tópicos de comentário.",
    est_time: "20 min",
    inputs: ["DRE preliminar × plano", "indicadores", "público"],
    prompt: `Você é especialista em relatórios de FP&A. Monte o meu relatório flash mensal.

Cole os números preliminares: [receita, margem bruta, despesas operacionais, EBITDA × plano/ano anterior]
Indicadores: [3 a 6 métricas operacionais]
Público: [CEO / diretoria]

Por favor:
1. Um layout de flash de uma página (seções + ordem) que se leia em 2 minutos
2. Tópicos de variação redigidos automaticamente: o quê, de quanto, por quê (a partir dos dados fornecidos)
3. Regras de semáforo (limites de verde/amarelo/vermelho)
4. O que deixar de fora antes do fechamento completo (e dizer isso no relatório)
5. Um checklist repetível do 3º dia útil para produzi-lo todo mês`,
    sample_output: "",
  },
  "audit-pbc-list-generator": {
    title: "Gerador de lista de documentos para auditoria (PBC)",
    desc: "Para controllers que coordenam o trabalho de campo da auditoria externa",
    outcome: "Uma lista completa de documentos a fornecer à auditoria, com responsáveis e prazos, e orientações sobre a qualidade das evidências.",
    est_time: "25 min",
    inputs: ["porte e sistemas", "escopo", "datas do trabalho de campo"],
    prompt: `Você é coordenador de preparação para auditoria. Monte a nossa lista PBC (documentos preparados pelo cliente).

Empresa: [porte e sistemas; primeira auditoria ou recorrente]
Escopo: [áreas das demonstrações financeiras, grupo/entidades]
Cronograma: [datas do trabalho de campo]

Por favor:
1. A lista PBC por área (caixa, contas a receber, contas a pagar, folha, receita, imobilizado, patrimônio líquido, tributos...)
2. Para cada item: formato esperado, cargo responsável e prazo calculado de trás para frente a partir do trabalho de campo
3. Notas sobre a qualidade das evidências (o que deixa um mapa "pronto para auditoria")
4. Os 10 itens que mais atrasam auditorias — sinalize os nossos
5. Uma tabela de controle para conduzir a coleta`,
    sample_output: "",
  },
  "page-layout-help": {
    title: "Ajuda com o layout de uma página",
    desc: "Para quem precisa desenhar uma tela, um formulário ou um painel sem ser designer",
    outcome: "Um layout sugerido, uma paleta de cores, a lista do que é essencial, os erros mais comuns a evitar e ferramentas gratuitas indicadas.",
    est_time: "1 hora",
    inputs: ["painel/formulário/página", "finalidade", "quem", "liste"],
    prompt: `"Preciso desenhar um(a) [painel/formulário/página] para [finalidade].

Usuários: [quem]
Ações principais: [liste]

Por favor:
1. Sugira um layout
2. Recomende uma paleta de cores
3. Liste os elementos essenciais
4. Aponte os erros comuns
5. Sugira ferramentas (gratuitas ou baratas)"`,
    sample_output: `**Layout (painel, pensado primeiro para desktop)**
- Topo: título da página + linha de filtros gerais (1 linha)
- Barra lateral esquerda: navegação (recolhível)
- Área principal: faixa de 3 indicadores → bloco de 2 gráficos → tabela → rodapé

**Paleta de cores**
- Fundo: quase preto (#0E1120)
- Superfícies: cinza-azulado escuro (#161A2C)
- Ação principal: violeta (#9F8CFF)
- Positivo / negativo / neutro: ciano / rosa / pergaminho

**Erros comuns:** cores demais, gráficos poluídos, nenhum espaço em branco, pouco contraste nos rótulos.

**Ferramentas (gratuitas):** Figma, Penpot, Excalidraw.`,
  },
  "social-media-post": {
    title: "Posts para redes sociais",
    desc: "Para quem precisa manter as redes sociais ativas sem passar o dia escrevendo",
    outcome: "Dez rascunhos de posts adaptados a cada rede, hashtags sugeridas, direção para as imagens e um calendário de publicação.",
    est_time: "1 hora",
    inputs: ["X", "tema", "LinkedIn/Instagram/X", "profissional/descontraído/engraçado", "descreva"],
    prompt: `"Preciso criar [X] posts para redes sociais sobre [tema].

Rede: [LinkedIn/Instagram/X]
Tom: [profissional/descontraído/engraçado]
Público: [descreva]

Por favor:
1. Redija [X] posts
2. Sugira hashtags
3. Recomende imagens/artes
4. Crie um calendário de publicação"`,
    sample_output: `**LinkedIn — Post 1 (educativo)**
> Três coisas que parei de fazer como [cargo] este ano:
> 1. Participar de reunião de status sem pauta
> 2. Responder "perguntinhas rápidas" no privado
> 3. Me oferecer para tarefas que não são minhas
> E você, parou de fazer o quê? ↓

**LinkedIn — Post 2 (opinião)** [...]

**Hashtags:** #GestaoDeProduto #Empreendedorismo (no máximo 3 a 5, nunca na primeira linha)

**Calendário:** terça 9h educativo, quinta 12h opinião, sábado 10h história. Reaproveite no X no mesmo dia e em carrossel no Instagram no fim de semana.`,
  },
};
