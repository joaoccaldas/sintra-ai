import type { GuideText } from "../guidesI18n";

export const PART2: Record<string, GuideText> = {
  "choosing-the-right-model": {
    title: "Cómo elegir el modelo de IA adecuado",
    tagline: "Un método práctico para emparejar modelos y tareas según coste, capacidad y velocidad.",
    sections: [
      {
        heading: "El triángulo capacidad–coste–velocidad",
        body: "Todo modelo se sitúa dentro de un triángulo de tres restricciones: capacidad (qué tan bien resuelve tareas complejas), coste (US$ por millón de tokens) y velocidad (tokens por segundo). Rara vez se pueden optimizar las tres a la vez. Los modelos de frontera (a finales de 2026: Claude Opus 5.5 y Fable 5.1, GPT-5.5, Gemini 3.1 Pro) son los más capaces, pero caros y a veces más lentos. Los intermedios (Claude Sonnet 5.5, Gemini 3.5 Flash) ofrecen el mejor equilibrio para la mayoría de las tareas en producción. Los pequeños (Claude Haiku 5.5 y otros modelos de la gama eficiente) son los más baratos y rápidos, ideales para tareas simples de gran volumen. Los nombres cambian cada pocos meses; las gamas, no.",
        tip: "Empieza con un modelo intermedio. Baja a uno pequeño si la calidad se mantiene; sube a uno de frontera solo si no se mantiene.",
      },
      {
        heading: "Qué modelo para qué tarea",
        body: "Razonamiento complejo, documentos largos (más de 100 000 tokens), programación, agentes de varios pasos → modelos de frontera. Conversación general, resúmenes, clasificación, programación habitual → intermedios. Clasificación de textos cortos, extracción, preguntas y respuestas simples, procesamiento por lotes de alto volumen → pequeños. Para entender imágenes: cualquier modelo actual de Claude, GPT o Gemini; Gemini es el más fuerte en vídeo. Para chat con streaming en tiempo real: una gama rápida, como Claude Haiku 5.5 o Gemini 3.5 Flash. Para privacidad estricta (sin nube): un modelo de pesos abiertos, como Llama 4, DeepSeek V4 o Mistral Medium 3.5, en tu propio hardware.",
      },
      {
        heading: "Ventana de contexto: ¿cuánto texto ve el modelo?",
        body: "La ventana de contexto es cuántos tokens procesa el modelo en una llamada, sumando tu prompt, los documentos recuperados, el historial de la conversación y la respuesta. Los modelos actuales de Claude aceptan hasta 1 millón de tokens, y GPT-5.5 y Gemini 3.1 Pro están en el mismo rango. Para analizar documentos, una ventana más grande vale mucho. Para chat, 32 000 bastan. Cuidado: los contextos largos cuestan más y pueden empeorar la calidad (a los modelos les cuesta la información situada en medio de contextos muy largos).",
      },
      {
        heading: "Benchmarks: en qué confiar",
        body: "MMLU (conocimiento general), HumanEval/SWE-bench (programación), GPQA (razonamiento de nivel doctoral) y MATH son los más citados. Trata los benchmarks como señales aproximadas, no como verdad absoluta: miden capacidades concretas en condiciones concretas. Un modelo con un 5% más en MMLU puede no producir textos de marketing mediblemente mejores para ti. El único benchmark que importa es probar con tu tarea real y tus prompts reales. Ejecuta de 20 a 50 ejemplos representativos y evalúa las respuestas a mano.",
      },
      {
        heading: "Estimar costes en la práctica",
        body: "Coste = (tokens de entrada + tokens de salida) × precio por millón de tokens. Un mensaje típico de chat tiene de 50 a 200 tokens de entrada; una respuesta, de 100 a 500 tokens de salida. Con un modelo intermedio a, digamos, US$ 1/millón de entrada + US$ 3/millón de salida (precio ilustrativo — consulta la página de Modelos), eso da unos US$ 0,001 por intercambio: prácticamente gratis con poco volumen. Pero escala: 100 000 intercambios al día × US$ 0,001 = US$ 100 al día. En el procesamiento de documentos por lotes (entradas largas, salidas cortas), domina el coste de entrada: usa un modelo con precio de entrada bajo.",
        tip: "Usa la página de Modelos para comparar los precios actuales entre proveedores: cambian a menudo.",
      },
    ],
    relatedLabels: ["Tabla comparativa de modelos", "Panorama de los laboratorios de IA", "Conceptos: LLM"],
  },

  "fine-tuning-vs-prompting": {
    title: "¿Fine-tuning o prompt?",
    tagline: "Cuándo basta con un buen prompt y cuándo de verdad necesitas un modelo entrenado a medida.",
    sections: [
      {
        heading: "Empieza por el prompt",
        body: "Casi todo caso de uso debería empezar con un prompt bien construido. Los modelos de frontera actuales ya han visto enormes cantidades de conocimiento especializado: con el prompt de sistema adecuado, ejemplos (few-shot) e instrucciones de formato, resuelven la mayoría de las tareas mejor que un modelo pequeño ajustado de hace dos años. El fine-tuning es una inversión alta: exige datos etiquetados, capacidad de cómputo, un sistema de evaluación y mantenimiento continuo con cada nueva versión de los modelos. Asegúrate de que el prompt ha fallado de verdad antes de seguir.",
        tip: "Si un buen prompt te da el 90% o más de la calidad que necesitas, casi siempre es la mejor opción.",
      },
      {
        heading: "Cuándo hacer fine-tuning",
        body: "El fine-tuning tiene sentido cuando: (1) necesitas un estilo, tono o formato de salida muy específico que el prompt no garantiza de forma fiable; (2) la tarea es estrecha y repetitiva, y la consistencia importa más que la capacidad general (por ejemplo, extraer datos de un tipo concreto de documento); (3) el coste de la ventana de contexto es prohibitivo, porque tendrías que meter instrucciones largas en cada llamada; (4) la latencia importa y necesitas usar un modelo base más pequeño. El fine-tuning no es una solución mágica para mejorar la capacidad general: hace que el modelo sea mejor en una cosa concreta.",
      },
      {
        heading: "LoRA o fine-tuning completo",
        body: "El fine-tuning completo actualiza todos los pesos del modelo: es el más flexible, pero exige mucha memoria de GPU y tiempo. Para la mayoría, LoRA (Low-Rank Adaptation) es el camino correcto: congela el modelo base y entrena solo una pequeña capa adaptadora (en torno al 1% de los parámetros). Eso reduce el coste de entrenamiento entre 10 y 100 veces y produce modelos casi tan capaces como un ajuste completo en la mayoría de las tareas. QLoRA añade cuantización de 4 bits y reduce aún más la memoria necesaria: se puede ajustar un modelo de 7B en una sola GPU doméstica.",
      },
      {
        heading: "Cuántos datos necesitas",
        body: "Para fine-tuning con LoRA, de 500 a 2000 ejemplos de alta calidad suelen bastar para una tarea bien definida. La calidad vale más que la cantidad: 200 ejemplos variados y bien hechos superan a 5000 ejemplos ruidosos. Tus datos necesitan pares entrada–salida que representen exactamente la tarea que quieres del modelo. Si no puedes definir la tarea con la precisión suficiente para crear 200 ejemplos coherentes, quizá sea demasiado vaga para el fine-tuning. Error habitual: usar ejemplos generados por un modelo para ajustar la misma familia de modelos; eso amplifica los sesgos existentes en lugar de corregirlos.",
      },
      {
        heading: "Proveedores y costes",
        body: "Para fine-tuning con APIs gestionadas: OpenAI y Google (Vertex AI) ofrecen ajuste de modelos seleccionados — cuáles cambia a menudo, así que revisa su documentación; los modelos de frontera en general no se pueden ajustar. Para modelos de pesos abiertos (Llama, Mistral, Qwen, Gemma), usa Together AI, Replicate o Hugging Face AutoTrain para entrenamiento gestionado, o ejecútalo localmente con Axolotl o LLaMA-Factory. Una ronda típica de LoRA en un modelo de 7B cuesta entre US$ 5 y US$ 50, según el tamaño del conjunto de datos y el proveedor. Usar el modelo ajustado suele costar lo mismo que el modelo base.",
      },
    ],
    relatedLabels: ["Conceptos: fine-tuning", "Conceptos: ingeniería de prompts", "Recursos: herramientas de entrenamiento de modelos"],
  },

  "cost-optimization": {
    title: "Manual para reducir costes de IA",
    tagline: "Recorta entre un 60% y un 90% del gasto en APIs de IA sin perder calidad, con técnicas que funcionan de verdad.",
    sections: [
      {
        heading: "De dónde vienen los costes de verdad",
        body: "Coste de la API = (tokens de entrada + tokens de salida) × precio por millón. En la mayoría de las aplicaciones dominan los tokens de entrada: prompts de sistema, historial de la conversación y documentos recuperados se repiten en cada llamada. Un prompt de sistema de 2000 tokens llamado 1 millón de veces al mes cuesta más que toda la infraestructura de muchas startups. Mide el reparto entre entrada y salida antes de optimizar: es lo que define qué técnicas tendrán más impacto.",
        tip: "Registra los tokens desde el primer día. No puedes optimizar lo que no mides.",
      },
      {
        heading: "Caché de prompts (la mayor palanca)",
        body: "Anthropic, OpenAI y Google ofrecen caché de prompts: si el inicio de tu prompt es idéntico entre llamadas (prompt de sistema, documentos fijos, ejemplos), la parte en caché se cobra a una fracción del precio normal de entrada en las llamadas siguientes (en Anthropic, la lectura de caché cuesta el 10% del precio base de entrada). Para un prompt de sistema de 2000 tokens repetido 1 millón de veces al mes: sin caché = US$ 2 por millón de tokens de entrada × 2000 tokens × 1 millón de llamadas = US$ 4000 al mes. Con caché = US$ 0,40 al mes por la parte del prompt de sistema. Es la optimización de mayor impacto para sistemas en producción.",
      },
      {
        heading: "Enrutamiento entre modelos",
        body: "No toda solicitud necesita tu modelo más capaz. Clasifica las solicitudes por complejidad: preguntas factuales simples, tareas de clasificación y conversiones de formato pueden ir a un modelo pequeño (Claude Haiku 5.5 u otro de la gama eficiente), entre 10 y 20 veces más barato. Razonamiento complejo, síntesis y tareas creativas van al modelo de frontera. Un reparto 70/30 entre modelos pequeños y de frontera puede recortar el coste total un 60% con una pérdida mínima de calidad. Implementa el enrutamiento como una llamada rápida y barata de clasificación antes de la llamada principal: el coste extra es ínfimo.",
      },
      {
        heading: "Higiene de la ventana de contexto",
        body: "El historial de la conversación crece con cada intercambio: en el décimo mensaje puedes estar enviando 8000 tokens de historial para reconstruir un contexto que el modelo resumiría en 200. Implementa resúmenes de la conversación: cada cierto tiempo, pide al modelo que comprima los mensajes antiguos en un resumen que sustituya al historial bruto. En pipelines de RAG, recupera menos trozos con más precisión, en lugar de llenar el contexto con pasajes poco relevantes. Quita el texto repetitivo de los prompts: cada instrucción redundante cuesta dinero.",
      },
      {
        heading: "API por lotes y procesamiento asíncrono",
        body: "Para tareas que no exigen respuesta en tiempo real (procesamiento de documentos, análisis nocturnos, enriquecimiento offline), usa las APIs por lotes. La Message Batches API de Anthropic y la Batch API de OpenAI cobran el 50% del precio normal por trabajos asíncronos completados en un máximo de 24 horas. Eso reduce a la mitad el coste de cualquier carga offline. Junto con la caché y el enrutamiento entre modelos, puedes ejecutar el mismo lote por un 20% a 30% del coste ingenuo en tiempo real.",
        tip: "Procesamiento por lotes + caché de prompts + modelo pequeño = el trío del ahorro.",
      },
    ],
    relatedLabels: ["Comparación de precios de modelos", "Conceptos: caché de prompts", "Recursos: APIs y SDK"],
  },
};
