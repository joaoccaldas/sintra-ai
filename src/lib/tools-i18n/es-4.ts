import type { ToolText } from "../toolsI18n";

export const ES_4: Record<string, ToolText> = {
  l2p: {
    tagline: "Generador de imágenes de Tencent en el espacio de píxeles: sin artefactos de VAE y con calidad nativa 1K",
    description: "L2P (Latent-to-Pixel), de Tencent YouTu Research, evita el cuello de botella de compresión del VAE de los modelos de difusión habituales y genera las imágenes directamente en el espacio de píxeles. Congelando una base de difusión latente de 6000 millones de parámetros y entrenando solo capas adaptadoras poco profundas, transfiere todo lo aprendido a la generación nativa en 1024×1024, sin desvío de color ni desenfoque del espacio latente. Pesos en Hugging Face; hay nodos para ComfyUI listos para usar.\n\n**Paso a paso:** 1) `git clone https://github.com/TencentYoutuResearch/T2I-L2P`. 2) Descarga los pesos: `huggingface.co/zhen-nan/L2P`. 3) `pip install -r requirements.txt`. 4) Ejecuta el script de inferencia con un prompt y la resolución deseada. 5) O instala los nodos para ComfyUI (rebels-l2p o gjnave/ggf-ltp-zimage). **VRAM:** 8 GB (512px) · 24 GB recomendados para 1K nativo.",
    highlight: "Generar en el espacio de píxeles elimina el desvío de color y el desenfoque del VAE de los modelos latentes.",
    priceNote: "Gratis (código abierto, instalado por ti) · modelo de ~20 GB en disco",
  },
  lito: {
    tagline: "De Apple: de una sola foto a un modelo 3D con iluminación y reflejos que cambian con el ángulo",
    description: "LiTo (Surface Light Field Tokenization) es un modelo de Apple ML Research (ICLR 2026) que reconstruye un objeto 3D completo, con un aspecto que cambia según el ángulo —reflejos especulares, efecto Fresnel—, a partir de una sola foto. Codifica el campo de luz de la superficie en vectores latentes compactos que guardan la geometría y la iluminación. A diferencia de las reconstrucciones 3D estáticas, el resultado se ve correctamente mientras giras alrededor del objeto.\n\n**Paso a paso:** 1) `git clone https://github.com/apple/ml-lito`. 2) Descarga el checkpoint `lito_new.ckpt` desde las releases del repositorio. 3) `pip install -r requirements.txt`. 4) Ejecuta el script de inferencia con una sola imagen. 5) Exporta la representación 3D para motores de juego, apps de realidad aumentada o efectos visuales. Demostraciones en apple.github.io/ml-lito.",
    highlight: "Extrae de una foto un modelo 3D con reflejos e iluminación correctos desde cualquier ángulo.",
    priceNote: "Gratis (código + checkpoint en GitHub, licencia de Apple ML Research)",
  },
  panoworld: {
    tagline: "De un plano de planta a un recorrido 3D navegable por toda la casa, con cambio de estilo",
    description: "PanoWorld (arXiv, mayo de 2026) genera recorridos virtuales 3D navegables y coherentes por varias habitaciones a partir de un plano de planta 2D. Usa generación panorámica autorregresiva con una memoria espacial en 3D Gaussian Splatting, que evita que una habitación \"se filtre\" visualmente en otra, y permite cambiar el estilo con texto (por ejemplo, de moderno a rústico). El resultado sigue el formato de recorridos de RV por puntos que usan los portales inmobiliarios.\n\n**Estado:** solo el artículo de investigación, aún sin código ni pesos públicos. Merece seguirlo para: recorridos virtuales de viviendas, generación de niveles de videojuegos y previsualización de interiorismo. Artículo: arxiv.org/abs/2605.17916.",
    highlight: "Convierte un plano de planta en un recorrido 3D navegable por varias habitaciones, con estilos de decoración intercambiables.",
    priceNote: "Vista previa de investigación: pesos aún no publicados",
  },
  "marlin-2b": {
    tagline: "Modelo de vídeo de 2B: subtítulos detallados y búsqueda de momentos en lenguaje sencillo",
    description: "Marlin-2B es un modelo de visión y lenguaje para vídeo, con 2000 millones de parámetros, ajustado a partir de Qwen3.5-2B y pensado para dos tareas que los desarrolladores necesitan de verdad: subtítulos detallados (qué pasó y cuándo, con marcas de tiempo precisas al segundo) y localización de momentos en lenguaje natural (pregunta en texto sencillo y recibe el inicio y el final exactos). Con ~4–5 GB, cabe en una tarjeta gráfica doméstica de 6 GB, supera a Qwen2.5-VL-7B en +6,4 mIoU en TimeLens-Bench e iguala a Gemini-2.0-Flash en localización temporal.\n\n**Paso a paso:** 1) `pip install transformers`. 2) `from transformers import AutoModelForCausalLM, AutoProcessor`. 3) Carga: `AutoModelForCausalLM.from_pretrained('NemoStation/Marlin-2B', trust_remote_code=True)`. 4) Llama a `.caption(video_path)` para las marcas detalladas o a `.find(video_path, 'tu pregunta')` para la búsqueda en lenguaje natural. **Ideal para:** indexación de vídeos, detección de eventos y seguridad, búsqueda en grabaciones de reuniones, mejores momentos deportivos.",
    highlight: "Pregunta a cualquier vídeo en lenguaje sencillo y recibe el inicio y el final exactos del fragmento.",
    priceNote: "Gratis (código abierto en Hugging Face) · ~4–5 GB de VRAM",
  },
  "mega-asr": {
    tagline: "Modelo de reconocimiento de voz pensado para el audio del mundo real, donde Whisper falla",
    description: "Mega-ASR es un modelo de reconocimiento de voz de código abierto pensado para el audio del mundo real —ruido, voz lejana, eco, reverberación, defectos de grabación, distorsión electrónica y cortes de transmisión—, que cubre 54 escenarios acústicos combinados en un solo modelo. Construido sobre Whisper con enrutamiento LoRA, reduce hasta un 30% la tasa de error de palabras respecto al estado del arte en condiciones difíciles. Publicado el 19 de mayo de 2026, con pesos Apache 2.0 en Hugging Face.\n\n**Paso a paso:** 1) `git clone https://github.com/xzf-thu/Mega-ASR`. 2) `pip install -r requirements.txt`. 3) Descarga los pesos de Hugging Face (enlace en el repositorio). 4) Ejecuta el script de inferencia con tu archivo de audio. 5) O instálalo con Pinokio, como app de escritorio con un clic. **Ideal para:** audio de centros de llamadas, grabaciones de campo, pódcasts con micrófonos malos, videovigilancia y cualquier flujo en el que Whisper pierda calidad.",
    highlight: "Hasta un 30% menos de errores de palabras que Whisper en grabaciones con ruido, eco o voz lejana.",
    priceNote: "Gratis (Apache 2.0, instalado por ti) · menos de 5 GB en una tarjeta gráfica doméstica",
  },
  "stable-audio-3": {
    tagline: "El generador de música con pesos abiertos de Stability AI: pistas completas de hasta 6 minutos",
    description: "Stable Audio 3.0 (20 de mayo de 2026) es una familia de cuatro modelos de difusión de texto a audio, entrenados solo con datos con licencia. El modelo Medium genera composiciones musicales de hasta 6 minutos y 20 segundos a partir de un texto. Tres modelos (Small SFX, Small, Medium) tienen pesos abiertos en Hugging Face; Large solo está disponible por API, para plataformas de música.\n\n**Paso a paso:** 1) `pip install diffusers transformers torch`. 2) Carga `stabilityai/stable-audio-3-medium` desde Hugging Face (o `-optimized`, para menos VRAM). 3) Pasa el prompt y la duración deseada. 4) Resultado: archivo WAV estéreo. **Tamaños:** Small SFX (~2 GB, solo efectos de sonido) · Small (~3 GB, ~90 s) · Medium (~6,5 GB, 6:20 min) · Large (solo API). **Ideal para:** música de fondo para vídeos, audio de videojuegos, sintonías de pódcast y prototipos musicales rápidos.",
    highlight: "Tres modelos con pesos abiertos generan pistas de hasta 6:20 min, todos entrenados con datos con licencia.",
    priceNote: "Small/Medium con pesos abiertos (gratis) · Large mediante la API de Stability AI",
  },
  "lerobot-humanoid": {
    tagline: "El robot bípedo de código abierto e impreso en 3D de Hugging Face, para investigación en aprendizaje de IA",
    description: "LeRobot Humanoid (21 de mayo de 2026) es una plataforma de robot humanoide bípedo totalmente abierta, que se puede construir por unos US$ 2500 con piezas impresas en 3D y electrónica comercial. Llega como un paquete completo: manuales de montaje, código de control, scripts de identificación del sistema y entornos de simulación en MuJoCo/Isaac, lo que permite el ciclo completo de investigación: imprimir → simular → recoger datos → entrenar → desplegar. Forma parte del ecosistema LeRobot (Apache 2.0), junto con los brazos SO-ARM100 y OpenArm.\n\n**Paso a paso:** 1) `git clone https://github.com/huggingface/lerobot`. 2) Sigue la guía de montaje en huggingface.co/blog/lerobot-humanoid. 3) Imprime en 3D todas las piezas a partir de los archivos STL del repositorio. 4) Compra la electrónica según la lista de materiales (motores, controladores, IMU). 5) Graba el firmware y ejecuta la identificación del sistema. 6) Entrena las políticas en la simulación de MuJoCo antes de usarlas en el mundo real. **Ideal para:** investigación en robótica, transferencia de políticas de la simulación al mundo real, laboratorios académicos y comunidad maker.",
    highlight: "Construye un robot humanoide bípedo de verdad por US$ 2500 con un paquete completo y abierto de entrenamiento de IA.",
    priceNote: "Gratis (software Apache 2.0) · ~$2,500 en componentes",
  },
  lovable: {
    tagline: "Creador de apps completas con IA: descríbela y publícala",
    description: "Lovable permite a cualquiera crear apps web completas describiéndolas en lenguaje sencillo. Monta un proyecto React + Supabase, escribe el código, lo publica y lo ajusta según tus comentarios, sin IDE. En febrero de 2026 superó los US$ 400 millones de ingresos recurrentes anuales, una de las herramientas para desarrolladores que más rápido ha crecido. La función \"Skills\", de junio de 2026, permite guardar flujos de IA reutilizables (sistemas de diseño, comprobaciones de accesibilidad, reglas de SEO) como comandos de barra.\n\n**Paso a paso:** 1) Entra en lovable.dev. 2) Describe la idea de tu app en lenguaje natural. 3) Lovable genera una app React completa, con backend. 4) Ajústala por chat. 5) Publícala con un clic en un dominio propio. **Ideal para:** fundadores que crean MVP, profesionales de marketing que hacen landing pages, equipos de producto que prototipan funciones y cualquiera que piense más rápido de lo que programa.",
    highlight: "US$ 400 millones de ingresos recurrentes anuales en feb. 2026: de cero código a una app completa en minutos.",
    priceNote: "Plan gratuito (5 mensajes/día) · Pro $25/mes · Teams desde $49/mes",
  },
  "bolt-new": {
    tagline: "Entorno de desarrollo completo con IA en el navegador, de StackBlitz",
    description: "Bolt.new ejecuta un entorno Node.js completo dentro del navegador y permite crear, ejecutar, editar y publicar apps completas con ayuda de la IA. Ejecuta paquetes npm, se encarga de las herramientas de compilación y publica en una dirección pública, todo sin salir de la pestaña. Funciona con cualquier framework (React, Vue, SvelteKit, Astro, Next.js) y usa Claude Sonnet para generar el código.\n\n**Paso a paso:** 1) Abre bolt.new. 2) Describe lo que quieres crear. 3) Bolt monta y ejecuta la app en el navegador en ~30 segundos. 4) Ajústala por chat. 5) Haz clic en \"Deploy\" para obtener un enlace compartible. **Ideal para:** prototipos rápidos, hackathons, docencia y probar frameworks nuevos sin configuración.",
    highlight: "Ejecuta un Node.js completo en el navegador: crea, ejecuta y publica sin salir de la pestaña.",
    priceNote: "Gratis (tokens limitados) · Pro $20/mes",
  },
  v0: {
    tagline: "El generador de componentes de interfaz con IA de Vercel: describe y copia React + Tailwind",
    description: "v0, de Vercel, genera componentes de interfaz en React a partir de peticiones en lenguaje natural, con código limpio en Tailwind CSS + shadcn/ui para pegar directamente en tu proyecto. Permite ajustar en varias rondas (\"hazlo más oscuro\", \"añade un menú para móvil\") y genera páginas completas, paneles y formularios. Está muy integrado con Next.js y publica en Vercel con un clic.\n\n**Paso a paso:** 1) Entra en v0.dev. 2) Describe el componente (\"una barra lateral oscura de panel SaaS, con navegación plegable\"). 3) Copia el código React/Tailwind generado. 4) Pégalo en tu proyecto. 5) Ajústalo por chat. **Ideal para:** desarrolladores front-end que arrancan una interfaz, diseñadores que quieren código, equipos que usan shadcn/ui y proyectos en Next.js.",
    highlight: "Genera componentes React con shadcn/ui + Tailwind, listos para producción, a partir de una descripción.",
    priceNote: "Gratis (200 créditos/mes) · Pro $20/mes (ilimitado)",
  },
  devin: {
    tagline: "El ingeniero de software autónomo de Cognition: planifica, programa y depura de principio a fin",
    description: "Devin es el ingeniero de software con IA de Cognition, que se encarga solo de tareas completas de ingeniería: lee los requisitos, planifica el enfoque, escribe el código, ejecuta las pruebas, corrige errores y abre pull requests, sin una persona en medio del proceso. En junio de 2026, Cognition renombró Windsurf como Devin Desktop, un IDE neutral respecto a los agentes, con el protocolo abierto Agent Client Protocol (ACP) para orquestar varios agentes. La empresa se valoró en US$ 25 000 millones tras captar US$ 1000 millones en mayo de 2026.\n\n**Paso a paso:** 1) Abre devin.ai o instala Devin Desktop. 2) Asigna una issue de GitHub o una tarea en lenguaje natural. 3) Devin crea un plan, abre un navegador y un terminal, escribe el código y ejecuta las pruebas. 4) Revisa el PR que abra. **Ideal para:** equipos de ingeniería que automatizan tareas rutinarias, refactorización de código heredado y fundadores en solitario atascados en el backend.",
    highlight: "Ingeniero de software con IA de una empresa valorada en US$ 25 000 millones: abre PR y corrige errores de principio a fin, solo.",
    priceNote: "Plan Teams desde $500/mes · Enterprise a consultar",
  },
  "amazon-q": {
    tagline: "El asistente de programación con IA de AWS, que conoce a fondo los servicios de AWS",
    description: "Amazon Q Developer es el asistente de programación y nube con IA de AWS, integrado en VS Code, los IDE de JetBrains, la consola de AWS y la línea de comandos. Sugiere código, responde preguntas sobre tu arquitectura en AWS, explica los registros de CloudWatch, genera pruebas unitarias, hace análisis de seguridad y migra por sí solo bases de código de Java 8/11 a Java 17. En 2026 hace cambios agénticos en varios archivos y recomienda ahorros de costes en la consola de AWS.\n\n**Paso a paso:** 1) Instala Amazon Q Developer en VS Code (extensión AWS Toolkit). 2) Inicia sesión con un AWS Builder ID (gratis) o con IAM Identity Center (de pago). 3) Usa '/dev' para tareas de agente, '/explain' para explicar código, '/fix' para errores y '/test' para pruebas unitarias. **Ideal para:** desarrolladores en AWS, equipos que migran a la nube, ingenieros de DevOps y quien use CDK o CloudFormation.",
    highlight: "Integración profunda con AWS: explica tus registros, corrige tu CDK y migra código Java por sí solo.",
    priceNote: "Plan gratuito disponible · Pro $19/usuario/mes",
  },
  "krea-ai": {
    tagline: "Generación y mejora de imágenes con IA en tiempo real, editando en directo sobre un lienzo",
    description: "Krea AI genera en tiempo real: mientras pintas o bocetas en el lienzo, la IA produce al momento una imagen refinada, con menos de un segundo de retraso. También amplía imágenes (Enhancer), hace generación guiada al estilo ControlNet, genera vídeo con IA y tiene el modo \"Flux Real-time\" para sesiones creativas en directo. Es popular para arte conceptual, visualización de productos y renderizado arquitectónico.\n\n**Paso a paso:** 1) Abre krea.ai. 2) En el modo \"Real-time\", boceta formas sencillas. 3) Escribe un estilo. 4) Mira cómo la IA convierte el boceto en una imagen cuidada en tiempo real. 5) Usa Enhancer para ampliarla hasta 4K. **Ideal para:** artistas conceptuales, diseñadores de producto, arquitectos y quien piensa visualmente e itera rápido.",
    highlight: "Generación en tiempo real, en menos de un segundo: boceta y mira cómo la IA lo refina en directo.",
    priceNote: "Plan gratuito · Pro $36/mes",
  },
  "runway-ml": {
    tagline: "Generación y edición de vídeo con IA a nivel de Hollywood",
    description: "El modelo Gen-4 de Runway (2026) genera clips cinematográficos de hasta 10 segundos a partir de texto, imágenes o vídeos de referencia, con personajes que mantienen el mismo aspecto entre planos, un avance llamado \"Reference Mode\". Ofrece controles de movimiento de director: movimiento de cámara, cámara lenta, transferencia de estilo y composición de escenas. Se ha usado en varias producciones de Hollywood y videoclips. La función Act-One convierte la captura de la interpretación de un actor en personajes animados.\n\n**Paso a paso:** 1) Inicia sesión en runwayml.com. 2) Elige Gen-4 y sube una imagen de referencia o escribe un prompt. 3) Define el estilo de movimiento (cinematográfico, lento, zoom). 4) Genera. 5) Alarga o edita los clips en el editor de línea de tiempo. **Ideal para:** cineastas, directores de videoclips, agencias de publicidad, estudios de videojuegos y creadores independientes de contenido cinematográfico.",
    highlight: "Reference Mode mantiene la coherencia de los personajes entre escenas: usado en producciones de Hollywood.",
    priceNote: "Gratis (125 créditos) · Standard $15/mes · Pro $35/mes",
  },
  "pika-labs": {
    tagline: "Generación y edición de vídeo con IA, con modificación de escenas y Pikaffects",
    description: "Pika 2.2 (2026) genera y edita vídeo a partir de texto o imágenes, con los efectos únicos Pikaffects: \"Inflate\" convierte objetos planos en 3D, \"Explode\" hace añicos la escena de forma espectacular y \"Squish\" aplasta objetos en formas de dibujos animados. La herramienta \"Modify Region\" permite editar con texto solo zonas concretas de un vídeo existente. Popular en redes sociales, cortometrajes y experimentación creativa.\n\n**Paso a paso:** 1) Abre pika.art. 2) Sube una imagen o escribe un prompt. 3) Elige un Pikaffect (opcional). 4) Genera. 5) Usa \"Extend\" para alargar los clips. **Ideal para:** creadores de redes sociales, contenido para TikTok y Reels, cineastas experimentales y diseñadores que quieren motion graphics.",
    highlight: "Los Pikaffects (Inflate, Explode, Squish) crean efectos surrealistas y compartibles que ninguna otra herramienta ofrece.",
    priceNote: "Gratis (150 créditos/mes) · Standard $8/mes · Pro $28/mes",
  },
  scite: {
    tagline: "Análisis inteligente de citas: mira cómo se citan los artículos, en contexto",
    description: "Scite muestra no solo cuántas veces se ha citado un artículo, sino CÓMO se ha citado: si otros artículos confirman, contradicen o solo mencionan lo que afirma. La función Assistant responde preguntas de investigación a partir de la literatura revisada por pares, con citas en el texto. Scite ha indexado 1800 millones de citas de más de 200 millones de artículos.\n\n**Paso a paso:** 1) Entra en scite.ai. 2) Busca un artículo o un tema. 3) Mira las etiquetas de cita (Supporting / Contrasting / Mentioning). 4) Usa Assistant: \"¿Qué dice la literatura sobre X?\" 5) Compara lado a lado los artículos que confirman y los que contradicen. **Ideal para:** académicos que escriben revisiones de la literatura, investigadores que validan afirmaciones, verificadores de datos y profesionales sanitarios que evalúan evidencia clínica.",
    highlight: "1800 millones de citas indexadas: mira si los artículos se confirman o se contradicen, no solo cuántas citas tienen.",
    priceNote: "Gratis (limitado) · Individual $20/mes · Precios para equipos disponibles",
  },
  synthesia: {
    tagline: "Plataforma empresarial de vídeo con IA: vídeos profesionales de formación y comunicación a escala",
    description: "Synthesia es el estándar empresarial de producción de vídeo con IA a escala, usado por más de 55 000 empresas, entre ellas Google, Heineken y Reuters. Crea vídeos profesionales de formación, demostraciones de producto y comunicación interna con más de 230 avatares de IA y más de 140 idiomas, sin cámaras ni estudio. La función STUDIO permite a los equipos de formación actualizar el vídeo editando el guion (el avatar se vuelve a generar automáticamente). Conforme al RGPD y con certificación SOC 2.\n\n**Paso a paso:** 1) Regístrate en synthesia.io. 2) Elige una plantilla o empieza desde cero. 3) Elige un avatar y el idioma. 4) Pega el guion. 5) Genera. 6) Comparte el enlace o exporta en MP4. **Ideal para:** equipos de formación y desarrollo, incorporación de empleados, formación de clientes, empresas globales que necesitan contenido en varios idiomas y sectores regulados que necesitan trazabilidad.",
    highlight: "Más de 55 000 empresas clientes: actualiza el guion y el vídeo con avatar se rehace solo.",
    priceNote: "Starter $29/mes · Creator $89/mes · Enterprise a consultar",
  },
  "unitree-g1": {
    tagline: "Robot humanoide comercial controlado por voz con un modelo de IA de código abierto",
    description: "Unitree G1 es un robot humanoide bípedo comercial, con un SDK completo para desarrolladores y 23 grados de libertad (43 en el modelo EDU). En marzo de 2026, Unitree liberó el código de UnifoLM-VLA-0, un modelo de visión, lenguaje y acción que permite controlar el robot por voz en lenguaje natural y en tiempo real: sin programación previa, el robot actúa a partir de lo que le dices. El G1 integra un conjunto de 4 micrófonos, cámaras de profundidad binoculares y LiDAR 3D.\n\n**Paso a paso (control por voz):** 1) Ten un Unitree G1 (US$ 16 000 el modelo básico). 2) Instala UnifoLM-VLA-0 desde GitHub/Hugging Face (liberado en marzo de 2026). 3) Conéctalo con el SDK de Python de Unitree (support.unitree.com). 4) Da órdenes habladas en lenguaje natural: el modelo procesa audio e imagen y genera los movimientos de los motores en tiempo real. **Ideal para:** investigación en IA corporizada, automatización de almacenes, interacción humano-robot e investigación en modelos VLA.",
    highlight: "Un modelo VLA de código abierto convierte órdenes habladas en movimientos del robot en tiempo real.",
    priceNote: "$16,000 el hardware · Modelo VLA de código abierto (UnifoLM-VLA-0 gratis)",
  },
};
