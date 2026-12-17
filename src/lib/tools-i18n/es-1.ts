import type { ToolText } from "../toolsI18n";

export const ES_1: Record<string, ToolText> = {
  claude: {
    tagline: "El asistente de IA de Anthropic para análisis, escritura y programación",
    description: "Claude es el principal asistente de IA de Anthropic, conocido por su razonamiento cuidadoso, el análisis de documentos largos y sus respuestas seguras y honestas. Claude.ai tiene un plan gratuito y una suscripción Pro con acceso a los modelos Claude más capaces, subida de archivos y Proyectos, que conservan el contexto entre conversaciones.",
    highlight: "Razonamiento de primer nivel sobre textos largos, con un fuerte enfoque en seguridad y honestidad.",
    priceNote: "Plan gratuito · $20/mes Pro · $25/mes Team",
  },
  chatgpt: {
    tagline: "El asistente de IA de OpenAI, usado por más de 200 millones de personas",
    description: "ChatGPT es el asistente de IA más usado del mundo. Funciona con GPT-5.5 Instant (predeterminado desde mayo de 2026), con GPT-5.5 y GPT-5.5 Thinking en los planes de pago. Admite texto, imagen, voz y archivos, y ofrece GPT personalizados, intérprete de código, navegación web y generación de imágenes, todo en una sola interfaz.",
    highlight: "El asistente de IA más usado, con el conjunto de funciones más amplio de los productos de consumo.",
    priceNote: "Plan gratuito · $20/mes Plus · $25/mes Team",
  },
  gemini: {
    tagline: "El asistente de IA de Google, con Búsqueda en tiempo real y contexto de hasta 2 millones de tokens",
    description: "Gemini es el asistente de IA de Google para el consumidor, impulsado por la familia de modelos Gemini 3.x. Se integra con Google Workspace (Docs, Hojas de cálculo, Gmail), admite archivos e imágenes y puede basar sus respuestas en resultados en directo de la Búsqueda. Gemini Advanced desbloquea Gemini 3.1 Pro, con una ventana de contexto de 2 millones de tokens.",
    highlight: "Integración profunda con la Búsqueda de Google y una ventana de contexto muy larga en el plan Advanced.",
    priceNote: "Plan gratuito · $19.99/mes Advanced (Google One AI Premium)",
  },
  copilot: {
    tagline: "El asistente de IA de Microsoft, con GPT-5.5 y búsqueda en directo en Bing",
    description: "Microsoft Copilot usa los modelos GPT-5.5 de OpenAI y el índice en tiempo real de Bing para dar respuestas actualizadas y con fuentes. Está integrado en Windows 11, Edge, Microsoft 365 y Teams, lo que lo convierte en la capa de IA predeterminada del ecosistema de Microsoft para cientos de millones de usuarios.",
    highlight: "Nativo en Windows y Microsoft 365, con respuestas apoyadas en Bing en tiempo real.",
    priceNote: "Gratis · $30/mes Copilot para Microsoft 365",
  },
  grok: {
    tagline: "El asistente de xAI, con datos en tiempo real de X/Twitter y generación de imágenes Aurora",
    description: "Grok es el asistente de IA de xAI integrado en la plataforma X (antes Twitter), con acceso único al flujo de datos en tiempo real de X. Grok 4.1 está disponible para todos; Grok 4.3 Beta (abr. 2026) añade comprensión de vídeo y un razonamiento mejorado. La app independiente genera imágenes con Aurora. Grok suele tener menos restricciones de contenido que otros grandes asistentes.",
    highlight: "Una visión única de lo que pasa ahora mismo, gracias al acceso en directo a los datos de X/Twitter.",
    priceNote: "Gratis en X (limitado) · $8/mes X Premium para acceso completo",
  },
  "meta-ai": {
    tagline: "El asistente gratuito de Meta, dentro de WhatsApp, Instagram y Facebook",
    description: "Meta AI funciona con Llama 4 y está integrado en WhatsApp, Instagram, Facebook y Messenger, con más de 3000 millones de usuarios activos al mes. La app web independiente genera imágenes con Imagine y busca en la web en tiempo real. Es uno de los pocos grandes asistentes totalmente gratuitos, sin suscripción.",
    highlight: "Asistente totalmente gratuito, presente en las redes de Meta, incluido el WhatsApp que ya usas.",
    priceNote: "Gratis",
  },
  "le-chat": {
    tagline: "El asistente europeo de Mistral AI: rápido y respetuoso con la privacidad",
    description: "Le Chat es la interfaz de chat de Mistral AI para personas y empresas, con los modelos punteros de Mistral, como Mistral Large 2 y el multimodal Pixtral. Diseñado con los estándares europeos de privacidad, busca en la web y tiene un plan gratuito generoso, por lo que es popular entre quienes cuidan su privacidad y entre empresas europeas.",
    highlight: "Asistente europeo rápido, conforme al RGPD y con buen soporte multilingüe.",
    priceNote: "Plan gratuito · €14.99/mes Pro",
  },
  jasper: {
    tagline: "Asistente de escritura con IA pensado para equipos de marketing y marca",
    description: "Jasper es una plataforma de escritura con IA creada para equipos de marketing, con entrenamiento de la voz de marca, flujos de campaña y plantillas para anuncios, artículos de blog, correos y redes sociales. La función Brand Voice aprende el tono de la empresa y lo aplica de forma coherente en todo el contenido generado.",
    highlight: "El entrenamiento de Brand Voice hace que todo el contenido suene a tu marca.",
    priceNote: "Desde $49/mes Creator · $69/mes Pro · Enterprise a consultar",
  },
  "copy-ai": {
    tagline: "Plataforma de IA para ventas y marketing que genera textos a escala",
    description: "Copy.ai empezó como herramienta de redacción publicitaria y se ha convertido en una plataforma de IA de go-to-market que automatiza la prospección comercial, los flujos de contenido y las operaciones de marketing a escala. Ofrece más de 90 plantillas de texto, un constructor de flujos de varios pasos e integraciones con CRM y plataformas de marketing.",
    highlight: "Ha ido más allá de la redacción hasta ser una plataforma completa de automatización comercial.",
    priceNote: "Plan gratuito · $49/mes Starter · $249/mes Advanced",
  },
  grammarly: {
    tagline: "Asistente de escritura con IA para gramática, claridad y tono (en inglés)",
    description: "Grammarly es el principal asistente de escritura con IA para la revisión gramatical en tiempo real, sugerencias de estilo y ajustes de tono. La capa generativa GrammarlyGO añade generación de texto, reescritura e ideas directamente en el navegador, Google Docs, Microsoft Word y el correo. Lo usan más de 30 millones de personas al día.",
    highlight: "Más de 30 millones de usuarios diarios confían en sus sugerencias de gramática y claridad en tiempo real.",
    priceNote: "Gratis · $12/mes Premium · $15/mes Business",
  },
  "notion-ai": {
    tagline: "Escritura y preguntas con IA dentro de tu espacio de Notion",
    description: "Notion AI añade IA generativa al espacio de trabajo de Notion: redactar, editar, resumir y hacer preguntas sobre páginas y bases de datos. La función de preguntas y respuestas busca en todo el espacio conectado y encuentra al instante respuestas en actas de reuniones, documentos y wikis.",
    highlight: "Preguntas y respuestas en todo el espacio de trabajo, con respuestas de cualquier página al instante.",
    priceNote: "Plan gratuito de Notion · $10/mes por miembro con el complemento de IA",
  },
  writesonic: {
    tagline: "Plataforma de contenido con IA para artículos SEO, anuncios y landing pages",
    description: "Writesonic es una plataforma de contenido con IA que combina un asistente de escritura con un redactor de artículos optimizado para SEO. Chatsonic añade búsqueda web en tiempo real a la conversación. Cubre artículos de blog, anuncios, descripciones de producto y landing pages, con integración con Surfer SEO para mejorar el posicionamiento.",
    highlight: "La integración con Surfer SEO optimiza los artículos para los buscadores.",
    priceNote: "Plan gratuito · Desde $20/mes Individual · $99/mes Teams",
  },
  quillbot: {
    tagline: "Herramienta de IA para parafrasear, resumir y revisar la gramática",
    description: "QuillBot está especializado en la paráfrasis con IA, con varios modos de escritura (Estándar, Fluidez, Formal, Creativo, Académico), además de un resumidor de documentos, un corrector gramatical y un generador de citas. Lo usan mucho estudiantes, investigadores y creadores de contenido para reescribir y condensar textos.",
    highlight: "Varios modos de paráfrasis dan un control fino del tono y la formalidad.",
    priceNote: "Plan gratuito · $9.95/mes Premium",
  },
  wordtune: {
    tagline: "Compañero de escritura con IA que reescribe, resume y enriquece textos",
    description: "Wordtune es un compañero de escritura con IA que sugiere reescrituras en tiempo real para mejorar la claridad, el tono y la concisión. A diferencia de los correctores gramaticales, reescribe frases completas para hacerlas más convincentes. La función Spices genera datos, analogías y ejemplos para enriquecer cualquier borrador.",
    highlight: "La función Spices añade datos y analogías para enriquecer cualquier borrador.",
    priceNote: "Gratis 10 reescrituras/día · $13.99/mes Advanced · $19.99/mes Unlimited",
  },
  cursor: {
    tagline: "Editor de código con la IA en el centro, basado en VS Code y con contexto profundo del proyecto",
    description: "Cursor es un fork de VS Code que pone la IA en el centro de la programación. Composer hace ediciones en varios archivos a partir de un único prompt, y el panel de chat responde preguntas sobre todo el código mediante embeddings. Integra modelos de Anthropic, OpenAI y Google y se ha convertido en el IDE con IA que más crece.",
    highlight: "Composer hace ediciones con IA en varios archivos del proyecto a la vez.",
    priceNote: "Plan gratuito · $20/mes Pro · $40/mes Business",
  },
  "github-copilot": {
    tagline: "Asistente de programación con IA integrado en GitHub y en los principales IDE",
    description: "GitHub Copilot es el asistente de programación con IA más extendido, integrado en VS Code, Visual Studio, los IDE de JetBrains y el editor web de GitHub. Ofrece sugerencias en el propio código, chat lateral, resúmenes de pull requests y Copilot Workspace para tareas de programación autónomas de varios pasos. Usa GPT-5.5 de OpenAI y Claude Sonnet 4.6.",
    highlight: "El asistente de programación con IA más extendido, con integración nativa en los IDE.",
    priceNote: "Gratis para estudiantes y mantenedores de código abierto verificados · $10/mes Individual · $19/mes Business",
  },
  windsurf: {
    tagline: "IDE de programación con IA agéntica y Cascade, que completa tareas por sí solo",
    description: "Windsurf (de Codeium) es un IDE con la IA en el centro, con Cascade, un sistema agéntico que planifica y ejecuta por sí solo tareas de programación de varios pasos. A diferencia de las herramientas de autocompletado, Cascade lee la salida del terminal, ejecuta comandos e itera hasta terminar la tarea: uno de los entornos de programación más autónomos que existen.",
    highlight: "El ciclo agéntico de Cascade lee el terminal e itera hasta que la tarea está hecha.",
    priceNote: "Plan gratuito · $15/mes Pro · $60/mes Teams",
  },
  replit: {
    tagline: "IDE en el navegador con agentes de IA que crean y publican apps completas",
    description: "Replit es un entorno de programación en la nube para escribir, ejecutar y publicar código desde el navegador. Replit Agent recibe una petición en lenguaje sencillo y monta por sí solo una app completa: instala dependencias, configura bases de datos y la publica en una dirección en vivo, sin instalar nada en el ordenador.",
    highlight: "Crea y publica apps completas a partir de una petición en lenguaje sencillo, todo en el navegador.",
    priceNote: "Plan gratuito · $25/mes Core · $40/mes Teams",
  },
  tabnine: {
    tagline: "Autocompletado de código con IA centrado en la privacidad, en local o en la nube",
    description: "Tabnine es una herramienta de autocompletado de código con IA que prioriza la privacidad del desarrollador, con modelos que funcionan totalmente en el dispositivo además de modelos en la nube. Funciona con los principales IDE y más de 80 lenguajes. El plan empresarial permite entrenar un modelo personalizado con el código privado de la empresa.",
    highlight: "La opción de modelo en el dispositivo mantiene tu código totalmente privado, sin pasar por la nube.",
    priceNote: "Plan gratuito · $12/mes Pro · Enterprise a consultar",
  },
};
