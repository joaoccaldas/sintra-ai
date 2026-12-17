import type { ToolText } from "../toolsI18n";

export const ES_2: Record<string, ToolText> = {
  codeium: {
    tagline: "Autocompletado y chat de código con IA, gratis, para más de 70 lenguajes",
    description: "Codeium ofrece autocompletado de código con IA y un asistente de chat dentro del IDE, gratis, para más de 70 lenguajes en todos los editores principales. Es una de las pocas herramientas de programación con IA con un plan gratuito completo para desarrolladores individuales, además de funciones empresariales como el ajuste fino de modelos con el código privado de la empresa.",
    highlight: "Plan gratuito completo para uso individual, compatible con más de 70 lenguajes.",
    priceNote: "Gratis para uso individual · Enterprise a consultar",
  },
  midjourney: {
    tagline: "El generador de imágenes con IA más popular, para visuales artísticos y fotorrealistas",
    description: "Midjourney es el principal servicio de generación de imágenes con IA, famoso por sus imágenes artísticas y fotorrealistas espectaculares. Funciona con un bot de Discord y con la interfaz web de midjourney.com. Los modelos v6.1 y v7 ofrecen un detalle, un fotorrealismo y un control del estilo excepcionales a partir de texto e imágenes de referencia.",
    highlight: "La referencia en calidad artística en la generación de imágenes con IA.",
    priceNote: "$10/mes Basic · $30/mes Standard · $60/mes Pro · $120/mes Mega",
  },
  "dall-e-3": {
    tagline: "El generador de imágenes de OpenAI, que sigue la petición al pie de la letra",
    description: "DALL-E 3 es el principal modelo de generación de imágenes de OpenAI, disponible en ChatGPT y en la API de OpenAI. Destaca por seguir la petición con precisión, escribir correctamente texto dentro de las imágenes y generar escenas coherentes con varios sujetos. Su integración en ChatGPT lo convierte en uno de los generadores de imágenes más accesibles.",
    highlight: "El que mejor sigue la petición de los grandes modelos de imagen, incluido el texto correcto en la imagen.",
    priceNote: "En ChatGPT gratis (limitado) · Plus $20/mes · API desde $0.04/imagen",
  },
  "stable-diffusion": {
    tagline: "Modelo de imagen de código abierto detrás de miles de herramientas propias",
    description: "Stable Diffusion es el modelo de generación de imágenes de código abierto de Stability AI que dio origen a todo un ecosistema. Como sus pesos son públicos, alimenta una enorme cantidad de modelos ajustados, LoRA y herramientas como ComfyUI, Automatic1111 e InvokeAI. SDXL y SD3 son las versiones principales más recientes, con mejor calidad.",
    highlight: "Sus pesos abiertos alimentan un enorme ecosistema de modelos ajustados por la comunidad.",
    priceNote: "Gratis (instalado por ti) · API de Stability AI desde $0.003/imagen",
  },
  "adobe-firefly": {
    tagline: "El generador de imágenes de Adobe, seguro para uso comercial y entrenado con contenido con licencia",
    description: "Adobe Firefly es la familia de modelos de IA generativa de Adobe, entrenada solo con contenido con licencia y de dominio público, por lo que los resultados se pueden usar comercialmente sin problemas de derechos. Integrado en Photoshop (Relleno generativo), Illustrator y Express, también genera vectores, patrones y texturas 3D.",
    highlight: "Entrenado solo con contenido con licencia: los resultados son seguros para uso comercial.",
    priceNote: "Gratis 25 créditos/mes · Planes de Adobe Creative Cloud desde $9.99/mes",
  },
  ideogram: {
    tagline: "Generador de imágenes con IA que escribe texto dentro de la imagen como ningún otro",
    description: "Ideogram es una plataforma de generación de imágenes con IA especializada en escribir texto legible dentro de las imágenes, históricamente el mayor reto de los modelos de difusión. Genera imágenes fotorrealistas y estilizadas, carteles, bocetos de logotipo y composiciones tipográficas. Ideogram 2.0 añadió Canvas, para editar por pasos.",
    highlight: "La mayor precisión del mercado para escribir texto legible dentro de las imágenes generadas.",
    priceNote: "Gratis 10 imágenes/día · $8/mes Basic · $20/mes Plus",
  },
  flux: {
    tagline: "El modelo de imagen puntero de Black Forest Labs, con pesos abiertos",
    description: "FLUX es una familia de modelos de generación de imágenes de Black Forest Labs, fundada por los creadores originales de Stable Diffusion. FLUX.1 [dev] y [schnell] tienen pesos abiertos y se pueden instalar por cuenta propia; FLUX.1 [pro] se ofrece por API. Ofrece un fotorrealismo, una fidelidad a la petición y una anatomía humana excepcionales.",
    highlight: "Supera a los modelos de difusión anteriores en realismo de la anatomía humana y fidelidad a la petición.",
    priceNote: "FLUX [schnell] gratis (pesos abiertos) · API desde $0.003/imagen",
  },
  "canva-ai": {
    tagline: "Diseño y generación de imágenes con IA dentro de la herramienta de diseño más popular del mundo",
    description: "Canva ha integrado IA en toda la plataforma: Magic Media (generación de imagen y vídeo), Magic Edit (edición y relleno con IA), Magic Design (maquetación automática a partir de una petición) y Dream Lab (con FLUX). Con más de 170 millones de usuarios, es la puerta de entrada más accesible para crear imágenes con IA sin ser diseñador.",
    highlight: "Generación con IA dentro de una herramienta de diseño que ya conocen más de 170 millones de personas.",
    priceNote: "Plan gratuito · $15/mes Pro · $30/mes Teams",
  },
  runway: {
    tagline: "La principal plataforma de vídeo con IA, usada por cineastas profesionales",
    description: "Runway es la principal empresa de generación de vídeo con IA para profesionales. Su modelo Gen-3 Alpha produce clips de alta calidad y coherentes a partir de texto e imágenes. La usan grandes estudios y agencias creativas para efectos visuales y flujos de vídeo generativo. Ofrece texto a vídeo, imagen a vídeo y el pincel de movimiento.",
    highlight: "Gen-3 Alpha lo usan estudios de cine para vídeo con IA de nivel profesional.",
    priceNote: "Gratis 125 créditos · $15/mes Standard · $35/mes Pro · $95/mes Unlimited",
  },
  sora: {
    tagline: "El modelo de texto a vídeo de OpenAI, con clips cinematográficos de hasta 60 segundos",
    description: "Sora es el modelo de generación de vídeo de OpenAI, capaz de producir clips realistas y cinematográficos de hasta 60 segundos a partir de texto o imágenes. Entiende la física, las escenas complejas con varios sujetos y las instrucciones de movimiento de cámara. Disponible para suscriptores de ChatGPT Plus y Pro en la interfaz Sora.com.",
    highlight: "Genera clips coherentes de 60 segundos con física y movimientos de cámara realistas.",
    priceNote: "ChatGPT Plus $20/mes (limitado) · Pro $200/mes (más generaciones)",
  },
  kling: {
    tagline: "Generación de vídeo de alta calidad de Kuaishou, con clips de hasta 2 minutos",
    description: "Kling AI es la plataforma de generación de vídeo de Kuaishou, que produce clips de alta calidad de hasta 2 minutos a partir de texto o imágenes. Tiene modo de sincronización labial, controles de cámara y pincel de movimiento para animar zonas concretas. Se ha hecho popular en todo el mundo por su vídeo coherente y realista a un precio competitivo.",
    highlight: "Genera clips de hasta 2 minutos con controles de cámara y sincronización labial.",
    priceNote: "Gratis 66 créditos/día · Desde $8.99/mes Starter · $49.99/mes Professional",
  },
  pika: {
    tagline: "Creación y edición de vídeo con IA, con funciones para modificar escenas",
    description: "Pika es una plataforma de generación y edición de vídeo con IA: genera clips cortos a partir de texto o imágenes y modifica vídeos existentes cambiando escenas, añadiendo efectos o alterando personajes. Pika 2.0 introdujo Pikadditions (coloca objetos en el vídeo) y Pikaffects (aplica efectos visuales).",
    highlight: "Pikadditions coloca cualquier objeto en una escena de vídeo existente sin que se noten las costuras.",
    priceNote: "Gratis 150 créditos/mes · $8/mes Basic · $28/mes Standard · $98/mes Pro",
  },
  heygen: {
    tagline: "Vídeos con avatares de IA para marketing, formación y localización",
    description: "HeyGen es una plataforma de vídeo con IA especializada en avatares digitales realistas que hablan a partir de un guion. Muy usada para demostraciones de producto, vídeos de marketing y formación corporativa. Su traducción de vídeo localiza contenidos a más de 40 idiomas y sincroniza automáticamente los labios con el nuevo audio.",
    highlight: "Traduce vídeos a más de 40 idiomas, con sincronización labial ajustada al nuevo audio.",
    priceNote: "Gratis 1 crédito · $29/mes Essential · $89/mes Pro · $179/mes Business",
  },
  "luma-dream-machine": {
    tagline: "El generador rápido y de alta calidad de Luma AI, de texto e imagen a vídeo",
    description: "Luma Dream Machine genera vídeo a partir de texto o imagen y es conocido por su rapidez y sus movimientos suaves y de alta calidad. Produce clips a 24 fotogramas por segundo, con física realista y movimientos de cámara coherentes. La experiencia de Luma en captura de escenas 3D (tecnología NeRF) le da una buena comprensión espacial.",
    highlight: "Generación rápida de vídeo con movimientos de cámara suaves y físicamente realistas.",
    priceNote: "Gratis 30 generaciones/mes · $29.99/mes Standard · $99.99/mes Pro",
  },
  elevenlabs: {
    tagline: "La principal plataforma de voz con IA, para texto a voz y clonación de voz",
    description: "ElevenLabs es la principal empresa de síntesis de voz con IA, con texto a voz hiperrealista, clonación de voz instantánea a partir de 1 minuto de audio y una biblioteca con miles de voces de la comunidad. Admite 29 idiomas, incluido el español, con una entonación natural, y pone voz a miles de apps, juegos y proyectos audiovisuales.",
    highlight: "Clona cualquier voz a partir de 1 minuto de audio, con soporte natural para 29 idiomas.",
    priceNote: "Gratis 10 000 caracteres/mes · $5/mes Starter · $22/mes Creator · $99/mes Pro",
  },
  suno: {
    tagline: "Generador de música con IA que crea canciones completas a partir de un texto",
    description: "Suno es una plataforma de generación de música con IA que produce canciones completas —voz, instrumentos y letra— a partir de una descripción breve. Indicas el género, el ambiente, los instrumentos y el tema de la letra. Suno v4 ofrece audio de calidad profesional con interpretaciones vocales naturales y es una de las herramientas de música con IA más capaces.",
    highlight: "Genera canciones completas, con voz, instrumentos y letra, a partir de una sola petición.",
    priceNote: "Gratis 50 créditos/día · $10/mes Pro (2500 créditos) · $30/mes Premier",
  },
  udio: {
    tagline: "Creación de música con IA con un control detallado del estilo y la producción",
    description: "Udio es una plataforma de generación de música con IA que compite con Suno y convierte texto en música con buen control del género, el estilo, el BPM, la tonalidad y la instrumentación. Elogiada por su calidad de producción y su coherencia musical, también permite remezclar y alargar las pistas generadas para composiciones más largas.",
    highlight: "Controles finos de BPM, tonalidad y estilo para componer música con IA con precisión.",
    priceNote: "Gratis 1200 créditos/mes · $10/mes Standard · $30/mes Pro",
  },
  whisper: {
    tagline: "Modelo de reconocimiento de voz de código abierto, con precisión casi humana en 99 idiomas",
    description: "Whisper es el modelo de reconocimiento automático de voz de código abierto de OpenAI, entrenado con 680 000 horas de audio en varios idiomas. Transcribe y traduce voz en 99 idiomas con una precisión casi humana, incluso con ruido. Se puede ejecutar gratis en tu ordenador o mediante la API de OpenAI a US$ 0,006 por minuto.",
    highlight: "Transcripción de código abierto con precisión casi humana en 99 idiomas, gratis si lo instalas tú.",
    priceNote: "Gratis (código abierto, instalado por ti) · API de OpenAI $0.006/minuto",
  },
  murf: {
    tagline: "Estudio de locución con IA, con más de 200 voces para creadores y empresas",
    description: "Murf AI es una plataforma de locución con IA con más de 200 voces naturales en más de 20 idiomas, pensada para locuciones profesionales en vídeos, pódcasts, cursos en línea y anuncios. El estudio ofrece controles de tono, velocidad y énfasis y sincroniza el audio con la línea de tiempo del vídeo, sin equipo de grabación.",
    highlight: "Más de 200 voces con calidad de estudio y sincronización con la línea de tiempo del vídeo.",
    priceNote: "Gratis 10 min/mes · $29/mes Creator · $39/mes Business",
  },
};
