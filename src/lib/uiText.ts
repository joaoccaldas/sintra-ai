import { BUILD_LOCALE } from "./constants";

/**
 * Small interface strings shared by the prompt library and the tool directory.
 * The language is fixed per exported edition (BUILD_LOCALE), so these are plain
 * constants, not hooks. Longer per-item text lives in prompts-i18n / tools-i18n.
 */
const UI_ALL = {
  en: {
    categories: {
      all: "All", "quick-wins": "Quick Wins", productivity: "Productivity", writing: "Writing & Copy", research: "Research",
      finance: "Finance & FP&A", "data-analytics": "Data & Analytics", coding: "Code & Automation", "creative-ai": "Creative & Design",
      "game-advanced": "Game & Advanced", security: "Security & Risk",
    },
    essence: {
      "quick-wins": "5-min wins anyone can use today.", productivity: "Scheduling, notes, planning, automation.",
      writing: "Long-form, email, social, brand voice.", research: "Deep dives, synthesis, competitive intel.",
      finance: "Forecasting, modeling, variance, board decks.", "data-analytics": "BI dashboards, data pipelines, insight automation.",
      coding: "Apps, APIs, scripts, architecture.", "creative-ai": "Image gen, UI/UX, visual direction, branding.",
      "game-advanced": "Game dev, 3D, agents, LLM pipelines.",
    },
    difficulties: { all: "All", beginner: "Beginner", intermediate: "Intermediate", advanced: "Advanced", expert: "Expert" },
    pricing: { free: "Free", freemium: "Freemium", paid: "Paid", enterprise: "Enterprise" },
    tool: {
      beta: "Beta", waitlist: "Waitlist", open: "Open", about: "About", keyDifferentiator: "Key differentiator", close: "Close",
      compareMax: "You can compare up to four tools", compareRemove: "Remove from comparison", compareAdd: "Add to comparison",
      search: "Search tools, providers, or tasks…", clearSearch: "Clear tool search", pricingFilter: "Pricing filter",
      allPricing: "All pricing", categoryFilter: "Tool category", all: "All", noMatch: "No tools match these filters",
      clearFilters: "Clear filters", ptInterface: "", fxNote: "",
      allTools: "All tools", toolWord: "AI tool", relatedPrompts: (name: string) => `Prompts that work great with ${name}`, moreIn: (cat: string) => `More ${cat} tools`,
    },
    card: {
      related: "Related prompts", tryWith: "Try with:", suggestedModel: "Suggested model", prev: "Previous use case",
      next: "Next use case", copyLink: "Copy link to this prompt", unsave: "Remove from saved", save: "Save this prompt",
    },
    search: {
      dialog: "Search Praça IA", placeholder: "Search prompts, tools, concepts, news…", inputLabel: "Search prompts, tools, concepts and news",
      clear: "Clear search", results: "Search results", noResults: "No results for",
      intro: (n: number) => `Search across ${n} documents including prompts, tools, concepts, news, labs and models.`,
      hint: "Enter opens the selected result. Prompt results also include a separate copy action.",
      more: (n: number, kind: string) => `+${n} more matching ${kind}`, navigate: "navigate", open: "open", close: "close",
      copy: "Copy prompt", copyNamed: (title: string) => `Copy prompt: ${title}`,
      kinds: {
        knowledge: ["Knowledge", "Knowledge"], use_case: ["Use Case", "Use Cases"], tool: ["Tool", "Tools"], concept: ["Concept", "Concepts"],
        lab: ["AI Lab", "AI Labs"], news: ["News", "News"], path: ["Learning Path", "Learning Paths"], resource: ["Resource", "Resources"],
        topic: ["Topic Hub", "Topic Hubs"], model: ["AI Model", "AI Models"], automation: ["Automation", "Automation"],
      } as Record<string, [string, string]>,
    },
    runners: {
      perplexity: "Web-grounded answers · opens prefilled", duckduckgo: "Anonymous AI chat (GPT, Llama, Mistral)",
      lmarena: "Chat with frontier models free · paste the prompt", perchance: "No-login AI chat · paste the prompt",
    } as Record<string, string>,
  },
  pt: {
    categories: {
      all: "Todos", "quick-wins": "Ganhos rápidos", productivity: "Produtividade", writing: "Escrita e texto", research: "Pesquisa",
      finance: "Finanças e FP&A", "data-analytics": "Dados e análise", coding: "Código e automação", "creative-ai": "Criação e design",
      "game-advanced": "Jogos e avançado", security: "Segurança e risco",
    },
    essence: {
      "quick-wins": "Ganhos de 5 minutos que qualquer pessoa usa hoje.", productivity: "Agenda, notas, planejamento, automação.",
      writing: "Textos longos, e-mail, redes sociais, voz da marca.", research: "Pesquisa a fundo, síntese, inteligência competitiva.",
      finance: "Previsões, modelagem, variações, apresentações para a diretoria.", "data-analytics": "Painéis de BI, fluxos de dados, conclusões automáticas.",
      coding: "Apps, APIs, scripts, arquitetura.", "creative-ai": "Geração de imagens, UI/UX, direção visual, marca.",
      "game-advanced": "Desenvolvimento de jogos, 3D, agentes, fluxos com LLM.",
    },
    difficulties: { all: "Todos", beginner: "Iniciante", intermediate: "Intermediário", advanced: "Avançado", expert: "Especialista" },
    pricing: { free: "Gratuito", freemium: "Freemium", paid: "Pago", enterprise: "Corporativo" },
    tool: {
      beta: "Beta", waitlist: "Lista de espera", open: "Abrir", about: "Sobre", keyDifferentiator: "Principal diferencial", close: "Fechar",
      compareMax: "Você pode comparar até quatro ferramentas", compareRemove: "Tirar da comparação", compareAdd: "Adicionar à comparação",
      search: "Busque ferramentas, empresas ou tarefas…", clearSearch: "Limpar busca", pricingFilter: "Filtro de preço",
      allPricing: "Todos os preços", categoryFilter: "Categoria da ferramenta", all: "Todas", noMatch: "Nenhuma ferramenta com esses filtros",
      clearFilters: "Limpar filtros", ptInterface: "Interface em português",
      fxNote: "Valores em R$ aproximados, pela PTAX de venda do Banco Central de 16/12/2026 (R$ 5,7691). Impostos e IOF não incluídos.",
      allTools: "Todas as ferramentas", toolWord: "Ferramenta de IA", relatedPrompts: (name: string) => `Prompts que funcionam bem com ${name}`, moreIn: (cat: string) => `Mais ferramentas: ${cat}`,
    },
    card: {
      related: "Prompts relacionados", tryWith: "Experimente com:", suggestedModel: "Modelo sugerido", prev: "Caso anterior",
      next: "Próximo caso", copyLink: "Copiar o link deste prompt", unsave: "Tirar dos salvos", save: "Salvar este prompt",
    },
    search: {
      dialog: "Buscar na Praça IA", placeholder: "Busque prompts, ferramentas, conceitos, notícias…", inputLabel: "Buscar prompts, ferramentas, conceitos e notícias",
      clear: "Limpar busca", results: "Resultados da busca", noResults: "Nenhum resultado para",
      intro: (n: number) => `Busque em ${n} documentos: prompts, ferramentas, conceitos, notícias, laboratórios e modelos.`,
      hint: "Enter abre o resultado selecionado. Nos prompts também há um botão para copiar.",
      more: (n: number, kind: string) => `+${n} ${kind} encontrados`, navigate: "navegar", open: "abrir", close: "fechar",
      copy: "Copiar prompt", copyNamed: (title: string) => `Copiar prompt: ${title}`,
      kinds: {
        knowledge: ["Conhecimento", "Conhecimento"], use_case: ["Prompt", "Prompts"], tool: ["Ferramenta", "Ferramentas"], concept: ["Conceito", "Conceitos"],
        lab: ["Laboratório de IA", "Laboratórios de IA"], news: ["Notícia", "Notícias"], path: ["Trilha", "Trilhas"], resource: ["Recurso", "Recursos"],
        topic: ["Tema", "Temas"], model: ["Modelo de IA", "Modelos de IA"], automation: ["Automação", "Automações"],
      } as Record<string, [string, string]>,
    },
    runners: {
      perplexity: "Respostas com fontes da web · abre já preenchido", duckduckgo: "Chat de IA anônimo (GPT, Llama, Mistral)",
      lmarena: "Converse com modelos de ponta de graça · cole o prompt", perchance: "Chat de IA sem login · cole o prompt",
    } as Record<string, string>,
  },
  es: {
    categories: {
      all: "Todos", "quick-wins": "Victorias rápidas", productivity: "Productividad", writing: "Escritura y textos", research: "Investigación",
      finance: "Finanzas y FP&A", "data-analytics": "Datos y análisis", coding: "Código y automatización", "creative-ai": "Creatividad y diseño",
      "game-advanced": "Videojuegos y avanzado", security: "Seguridad y riesgo",
    },
    essence: {
      "quick-wins": "Victorias de 5 minutos que cualquiera puede usar hoy.", productivity: "Agenda, notas, planificación, automatización.",
      writing: "Textos largos, correo, redes sociales, voz de marca.", research: "Investigación a fondo, síntesis, inteligencia competitiva.",
      finance: "Previsiones, modelos, variaciones, presentaciones para la dirección.", "data-analytics": "Paneles de BI, flujos de datos, conclusiones automáticas.",
      coding: "Apps, API, scripts, arquitectura.", "creative-ai": "Generación de imágenes, UI/UX, dirección visual, marca.",
      "game-advanced": "Desarrollo de videojuegos, 3D, agentes, flujos con LLM.",
    },
    difficulties: { all: "Todos", beginner: "Principiante", intermediate: "Intermedio", advanced: "Avanzado", expert: "Experto" },
    pricing: { free: "Gratis", freemium: "Freemium", paid: "De pago", enterprise: "Empresas" },
    tool: {
      beta: "Beta", waitlist: "Lista de espera", open: "Abrir", about: "Acerca de", keyDifferentiator: "Principal diferencia", close: "Cerrar",
      compareMax: "Puedes comparar hasta cuatro herramientas", compareRemove: "Quitar de la comparación", compareAdd: "Añadir a la comparación",
      search: "Busca herramientas, empresas o tareas…", clearSearch: "Borrar búsqueda", pricingFilter: "Filtro de precio",
      allPricing: "Todos los precios", categoryFilter: "Categoría de herramienta", all: "Todas", noMatch: "Ninguna herramienta coincide con estos filtros",
      clearFilters: "Borrar filtros", ptInterface: "", fxNote: "",
      allTools: "Todas las herramientas", toolWord: "Herramienta de IA", relatedPrompts: (name: string) => `Prompts que funcionan bien con ${name}`, moreIn: (cat: string) => `Más herramientas: ${cat}`,
    },
    card: {
      related: "Prompts relacionados", tryWith: "Pruébalo con:", suggestedModel: "Modelo sugerido", prev: "Caso anterior",
      next: "Caso siguiente", copyLink: "Copiar el enlace de este prompt", unsave: "Quitar de guardados", save: "Guardar este prompt",
    } ,
    search: {
      dialog: "Buscar en Praça IA", placeholder: "Busca prompts, herramientas, conceptos, noticias…", inputLabel: "Buscar prompts, herramientas, conceptos y noticias",
      clear: "Borrar búsqueda", results: "Resultados de búsqueda", noResults: "Sin resultados para",
      intro: (n: number) => `Busca en ${n} documentos: prompts, herramientas, conceptos, noticias, laboratorios y modelos.`,
      hint: "Enter abre el resultado seleccionado. Los prompts también tienen un botón para copiar.",
      more: (n: number, kind: string) => `+${n} ${kind} más`, navigate: "navegar", open: "abrir", close: "cerrar",
      copy: "Copiar prompt", copyNamed: (title: string) => `Copiar prompt: ${title}`,
      kinds: {
        knowledge: ["Conocimiento", "Conocimiento"], use_case: ["Prompt", "Prompts"], tool: ["Herramienta", "Herramientas"], concept: ["Concepto", "Conceptos"],
        lab: ["Laboratorio de IA", "Laboratorios de IA"], news: ["Noticia", "Noticias"], path: ["Ruta", "Rutas"], resource: ["Recurso", "Recursos"],
        topic: ["Tema", "Temas"], model: ["Modelo de IA", "Modelos de IA"], automation: ["Automatización", "Automatizaciones"],
      } as Record<string, [string, string]>,
    },
    runners: {
      perplexity: "Respuestas con fuentes web · se abre ya rellenado", duckduckgo: "Chat de IA anónimo (GPT, Llama, Mistral)",
      lmarena: "Chatea gratis con modelos punteros · pega el prompt", perchance: "Chat de IA sin registro · pega el prompt",
    } as Record<string, string>,
  },
};

export const UI = UI_ALL[BUILD_LOCALE];
export { UI_ALL };
