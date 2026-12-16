import type { GuideText } from "../guidesI18n";

export const PART4: Record<string, GuideText> = {
  "legal-ai-playbook": {
    title: "Playbook de IA para a área jurídica",
    tagline: "Revisão de contratos, pesquisa jurídica e compliance, com as ressalvas que advogados precisam conhecer.",
    sections: [
      {
        heading: "Onde a IA realmente ajuda no jurídico",
        body: "A IA gera valor real no jurídico em: primeira leitura de contratos (identificar cláusulas incomuns, apontar desvios das posições-padrão), resumo de pesquisa jurídica (resumir jurisprudência, identificar precedentes relevantes num conjunto de documentos que você fornece), redação de documentos-padrão (acordos de confidencialidade, contratos de trabalho, termos de serviço — com revisão) e extração de dados estruturados de grandes volumes de documentos (due diligence, produção de provas). A IA não substitui o julgamento jurídico, não pode dar orientação jurídica verificada e não é confiável quanto às particularidades de cada jurisdição sem se apoiar em fontes oficiais e atualizadas.",
        tip: "O enquadramento mais seguro: a IA cuida da leitura, da sinalização e do primeiro rascunho. Um advogado habilitado cuida do julgamento, da orientação e da aprovação final.",
      },
      {
        heading: "Fluxo de revisão de contratos",
        body: "Uma boa revisão de contratos com IA segue quatro passos: (1) Cole o contrato inteiro e peça um resumo executivo dos termos principais — partes, lei aplicável, pagamento, prazo, direitos de rescisão. (2) Peça um alerta de risco cláusula a cláusula: \"Identifique as cláusulas que fogem da prática de mercado ou que favorecem muito a outra parte\". (3) Compare com as suas posições-padrão: cole as posições do seu playbook e pergunte \"Para cada uma destas posições, o contrato está de acordo, diverge ou é omisso?\". (4) Use a IA para redigir as alterações propostas para a negociação. Sempre peça a um advogado habilitado que revise o resultado antes de enviá-lo à outra parte.",
      },
      {
        heading: "Pesquisa jurídica com RAG",
        body: "A IA sozinha — sem recuperação de documentos — não é confiável para pesquisa jurídica, porque pode inventar citações de julgados e distorcer o que foi decidido. A arquitetura correta: monte um pipeline de RAG sobre as suas fontes oficiais (PDFs de jurisprudência, normas e orientações de órgãos reguladores, precedentes do escritório) e faça as consultas sobre esses documentos. Assim o modelo cita documentos reais, em vez de gerar citações plausíveis, porém fictícias. Ferramentas como Harvey, CoCounsel e Lexis+ AI seguem essa arquitetura. Para uso interno, dá para reproduzi-la: gere embeddings dos precedentes e das orientações regulatórias relevantes do seu escritório e faça perguntas específicas.",
      },
      {
        heading: "Compliance e monitoramento regulatório",
        body: "A IA é especialmente forte no monitoramento de mudanças regulatórias: monte um pipeline que colete atualizações (normas da CVM, do Banco Central, orientações da ANPD, novas leis) por RSS ou raspagem de sites, gere embeddings delas e emita alertas quando algo novo tocar as áreas de risco que você definiu. Para preencher questionários de compliance: cole o questionário junto com as suas políticas e peça à IA que redija as respostas citando as políticas. Na preparação para auditorias: a IA consegue revisar grandes volumes de e-mails, contratos ou registros e apontar o que atende a critérios definidos — reduzindo a revisão manual de semanas para horas.",
      },
      {
        heading: "As ressalvas essenciais",
        body: "Exercício ilegal da profissão: na maioria das jurisdições, dar orientação jurídica específica é privativo de advogados habilitados (no Brasil, inscritos na OAB). O resultado da IA não é parecer jurídico e nunca deve ser apresentado assim a clientes ou terceiros sem revisão de um advogado. Sigilo: os grandes fornecedores de IA têm termos corporativos que impedem o treino com os dados enviados, mas confirme isso para a sua jurisdição e o seu apetite de risco antes de inserir detalhes confidenciais de clientes (no Brasil, observe também a LGPD). Alucinações no contexto jurídico são especialmente perigosas: uma citação inventada numa petição pode gerar sanções. Verifique sempre as citações de forma independente. Jurisdição: as leis variam enormemente entre países; uma cláusula comum num país pode ser inexequível em outro.",
        tip: "Antes de usar IA em trabalho jurídico voltado a clientes, obtenha um parecer formal do responsável por ética e responsabilidade profissional do seu escritório.",
      },
    ],
    relatedLabels: ["Conceitos: RAG", "Conceitos: alucinação", "Conceitos: ancoragem (grounding)", "Playbook para reduzir custos com IA"],
  },

  "healthcare-ai-playbook": {
    title: "Playbook de IA para a saúde",
    tagline: "Documentação clínica, pesquisa mais rápida e comunicação com pacientes, com as salvaguardas necessárias.",
    sections: [
      {
        heading: "Aplicações de IA de alto valor na saúde",
        body: "As aplicações de IA na saúde com maior retorno e menor risco são as administrativas e de documentação: gerar notas clínicas a partir de voz ou transcrição, redigir resumos de alta, escrever pedidos de autorização prévia a operadoras, comunicar-se com pacientes (lembretes de consulta, orientações de alta) e resumir literatura científica. São tarefas com muita linguagem, que tomam muito tempo dos profissionais e envolvem menos risco do que decisões de diagnóstico ou tratamento. A IA administrativa na saúde reduz de forma consistente de 30% a 60% do tempo de documentação, o que se converte diretamente em mais tempo com o paciente.",
        tip: "A documentação ambiente — IA que escuta a consulta e gera um rascunho da nota clínica — é hoje a aplicação clínica de IA com maior retorno.",
      },
      {
        heading: "Documentação clínica com IA",
        body: "Para gerar notas no formato SOAP: grave ou transcreva a consulta e use o prompt: \"Você é especialista em documentação clínica. Com base nesta transcrição, gere uma nota SOAP. Use terminologia clínica padrão. Marque com [INFERIDO] qualquer informação que você deduzir (que não foi dita explicitamente)\". A marcação [INFERIDO] é essencial: ela mostra ao profissional revisor onde conferir. Para resumos de alta: forneça os fatos clínicos principais e peça um resumo estruturado com queixa principal, evolução na internação, diagnóstico de alta, medicações na alta e orientações de acompanhamento. O médico responsável deve sempre revisar e assinar antes que o texto entre no prontuário.",
      },
      {
        heading: "Literatura médica e pesquisa",
        body: "A IA é excelente para resumir literatura médica quando se apoia nos artigos que você fornece. Um fluxo eficaz: baixe os PDFs relevantes, insira-os no contexto (ou monte um pipeline de RAG para uso contínuo) e faça perguntas específicas: \"O que a evidência diz sobre a eficácia de X para Y em pacientes com a comorbidade Z? Resuma os principais estudos e suas limitações\". Sem se apoiar nos artigos reais, a IA produz resumos plausíveis, mas possivelmente imprecisos — perigoso para decisões clínicas. Em revisões sistemáticas, a IA acelera muito a triagem de resumos e a extração de dados, mas não deve substituir o processo estruturado de revisão PRISMA.",
      },
      {
        heading: "Comunicação com pacientes",
        body: "A IA é muito eficaz para traduzir a linguagem clínica em comunicação simples para o paciente. Fluxo: escreva o resumo clínico em termos médicos padrão e peça à IA que o reescreva para um paciente com leitura de nível fundamental, sem jargão, explicando os termos médicos inevitáveis. Para comunicação em outros idiomas: os modelos de fronteira atuais (Claude, GPT, Gemini) traduzem e adaptam culturalmente comunicações a pacientes em mais de 30 idiomas — valide com revisão de um falante nativo quando o assunto for sensível. Materiais de educação em saúde (explicações sobre doenças, preparo para procedimentos, cuidados após a alta) são um uso de alto volume e alto valor, em que a qualidade da IA costuma igualar ou superar os materiais institucionais comuns.",
      },
      {
        heading: "Exigências regulatórias, de privacidade e de segurança",
        body: "LGPD (Brasil) / HIPAA (EUA) / GDPR (UE): a maioria dos grandes fornecedores de IA oferece contratos de tratamento de dados (DPAs) e, nos EUA, acordos BAA. Confirme a conformidade do seu fornecedor para a área da saúde antes de inserir qualquer dado que identifique pacientes — na LGPD, dados de saúde são dados sensíveis. A IA nunca deve ter a palavra final em decisões clínicas: ela é uma ferramenta de apoio à decisão. A ANVISA (Brasil), a FDA (EUA) e a marcação CE (UE) têm exigências específicas para IA usada em apoio à decisão clínica; aplicações não administrativas normalmente exigem aprovação regulatória. Limite absoluto: não use produtos de IA para consumidor (ChatGPT gratuito, Claude.ai gratuito) com dados de pacientes — use APIs corporativas com os contratos adequados.",
        tip: "Para qualquer IA que toque dados de pacientes: consulte o encarregado de dados (DPO) e o jurídico da sua instituição antes de colocá-la em uso, e não depois.",
      },
    ],
    relatedLabels: ["Conceitos: ancoragem (grounding)", "Conceitos: alucinação", "Conceitos: RAG", "Fine-tuning ou prompt?"],
  },
};
