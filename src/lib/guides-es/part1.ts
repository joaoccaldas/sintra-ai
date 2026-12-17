import type { GuideText } from "../guidesI18n";

export const PART1: Record<string, GuideText> = {
  "build-your-first-agent": {
    title: "Construye tu primer agente de IA",
    tagline: "De una sola llamada al modelo a un agente autónomo de varios pasos: el camino práctico.",
    sections: [
      {
        heading: "¿Qué convierte algo en un agente?",
        body: "Un agente de IA no es solo un LLM. Es un LLM dentro de un ciclo: observa el entorno, razona sobre el siguiente paso, actúa (llama a una herramienta, escribe un archivo, busca en la web) y vuelve a observar. La diferencia con un prompt único es que quien decide cuándo terminó el trabajo es el modelo, no tú.",
        tip: "El agente más simple es un bucle while: mientras la tarea no esté terminada, deja que el modelo llame a la siguiente herramienta.",
      },
      {
        heading: "Los tres elementos que necesitas",
        body: "Todo agente necesita tres cosas: (1) un prompt de sistema que define el rol y los límites del agente; (2) un conjunto de herramientas que el modelo puede llamar, es decir, funciones que tu código expone con esquemas JSON; (3) un ciclo que se ejecuta hasta que el modelo da la respuesta final o se cumple una condición de parada. Eso es todo. Empieza por ahí antes de añadir memoria, planificación u orquestación de varios agentes.",
      },
      {
        heading: "Elegir el framework",
        body: "En la mayoría de los casos, el SDK de Claude de Anthropic (Python o TypeScript) es el mejor punto de partida: el uso de herramientas viene incluido, el streaming funciona y hablas directamente con el modelo, sin capa de abstracción. Para sistemas más complejos con varios agentes, considera LangGraph (con estado, basado en grafos) o CrewAI (equipos con roles definidos). n8n y Make son excelentes para agentes sin código sobre APIs. No adoptes un framework antes de construir un agente sin él: tendrá más sentido cuando entiendas lo que abstrae.",
        tip: "Construye el primer agente con llamadas directas al SDK. Los frameworks tienen sentido cuando sientes la fricción que eliminan.",
      },
      {
        heading: "Diseñar herramientas: la habilidad más importante",
        body: "Tu agente es tan capaz como sus herramientas, y diseñarlas es la parte más difícil. Las buenas herramientas: (1) hacen exactamente una cosa; (2) tienen esquemas JSON precisos, con descripciones que el modelo entiende; (3) devuelven una salida estructurada y legible por máquina. Las malas son vagas, hacen varias cosas a la vez o devuelven HTML crudo que el modelo tiene que interpretar. Diseña cada herramienta como si escribieras una API: quien la llama es el modelo.",
      },
      {
        heading: "Lista de control para producción",
        body: "Antes de publicar: fija un límite máximo de pasos (max_steps) para evitar ciclos infinitos. Registra cada llamada a herramienta y cada respuesta del modelo para depurar. Define un presupuesto de tokens y corta el ciclo si se supera. Incluye puntos de aprobación humana antes de acciones irreversibles (enviar correos, escribir en bases de datos, llamar a APIs de pago). Prueba el camino de fallo: ¿qué pasa cuando una herramienta devuelve un error? El modelo debe recuperarse sin romperse.",
      },
    ],
    relatedLabels: ["Conceptos: agentes de IA", "Conceptos: uso de herramientas", "Conceptos: MCP", "Construir con IA — ruta de aprendizaje"],
  },

  "rag-architecture": {
    title: "Arquitectura RAG: ancla la IA en tus datos",
    tagline: "Monta pipelines de generación aumentada por recuperación que dan a los modelos acceso a tus documentos.",
    sections: [
      {
        heading: "Por qué existe el RAG",
        body: "Los LLM quedan congelados en la fecha de corte de su entrenamiento. No conocen tus documentos internos, los hechos recientes ni tus datos propios. El RAG (Retrieval-Augmented Generation, generación aumentada por recuperación) lo resuelve buscando los documentos relevantes en el momento de la pregunta e insertándolos en el contexto del modelo. Así el modelo responde a partir del contenido recuperado y no de la memoria del entrenamiento, lo que da respuestas precisas, con fuente y actualizadas.",
      },
      {
        heading: "El pipeline en cinco etapas",
        body: "Todo pipeline de RAG tiene cinco etapas: (1) Ingesta: carga los documentos. (2) Fragmentación (chunking): divídelos en trozos de 200 a 800 tokens. (3) Embedding: convierte cada trozo en un vector denso con un modelo de embeddings. (4) Recuperación: cuando llega una pregunta, genera su embedding y encuentra los trozos más cercanos por similitud de coseno. (5) Generación: inserta los k mejores trozos en el contexto del modelo y deja que responda.",
        tip: "El tamaño del trozo es el parámetro de mayor impacto. Demasiado pequeño, pierde contexto; demasiado grande, la recuperación se vuelve imprecisa. Entre 400 y 600 tokens es un buen punto de partida.",
      },
      {
        heading: "Elegir una base de datos vectorial",
        body: "Para prototipos: Chroma (local, sin configuración) o Pinecone (gestionado, con un plan gratuito generoso). Para producción: Weaviate, Qdrant o pgvector (si ya usas PostgreSQL). A escala corporativa: Pinecone, Zilliz (Milvus gestionado) o Vertex AI Vector Search. Si estás en Azure o AWS, sus servicios vectoriales nativos (AI Search, OpenSearch) reducen el trabajo de operación. No lo compliques: un índice FAISS local maneja millones de vectores en la mayoría de las aplicaciones.",
      },
      {
        heading: "Elegir un modelo de embeddings",
        body: "Las APIs de embeddings alojadas (OpenAI, Voyage AI, Cohere, Google) ofrecen buena calidad sin infraestructura y cobran por token. Los modelos abiertos como BGE-M3, nomic-embed y multilingual-e5 se ejecutan localmente gratis. Para contenido en español, portugués o en varios idiomas, elige un modelo hecho para muchas lenguas (BGE-M3, multilingual-e5 o el endpoint multilingüe de un proveedor): los modelos pensados para el inglés pierden bastante en otros idiomas. Consulta la tabla MTEB para ver los líderes actuales, que cambian cada pocos meses. Usa siempre el mismo modelo para las preguntas y para los documentos: mezclar modelos rompe las puntuaciones de similitud.",
        tip: "Haz pruebas con tus propios datos. Las notas de MTEB son una buena referencia, pero tu dominio puede comportarse de otra forma.",
      },
      {
        heading: "Mejorar la calidad de la recuperación",
        body: "La recuperación básica por similitud de coseno empeora con preguntas complejas. Para mejorarla: (1) Búsqueda híbrida: combina vectores densos con búsqueda por palabras clave (BM25) y reordena los resultados. (2) Expansión de la consulta: usa el modelo para reescribir la pregunta del usuario antes de generar el embedding. (3) Fragmentación padre-hijo: recupera trozos pequeños por precisión y devuelve el párrafo de origen por contexto. (4) Filtros de metadatos: guarda fecha, autor y sección del documento como metadatos y filtra antes de la búsqueda vectorial. Cada técnica añade complejidad; adóptalas solo cuando puedas medir la mejora.",
      },
    ],
    relatedLabels: ["Conceptos: RAG", "Conceptos: embeddings", "Recursos: APIs y frameworks"],
  },
};
