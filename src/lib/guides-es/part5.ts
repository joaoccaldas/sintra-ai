import type { GuideText } from "../guidesI18n";

export const PART5: Record<string, GuideText> = {
  "higgsfield-claude-workflow": {
    title: "Cómo usar Higgsfield con Claude",
    tagline: "Conecta los modelos de imagen y vídeo de Higgsfield a Claude mediante MCP y dirige generaciones cinematográficas desde una conversación.",
    sections: [
      {
        heading: "Qué es Higgsfield, en realidad",
        body: "Higgsfield es una plataforma de medios generativos construida sobre más de 30 modelos de imagen y vídeo, organizados en herramientas específicas en lugar de una única caja de prompt genérica. Las principales son Cinema Studio (movimientos de cámara, iluminación y composición de planos inspirados en técnicas reales de cinematografía), SOUL ID (un personaje de IA coherente y reutilizable entre generaciones), Higgsfield Audio (generación de sonido y voz para acompañar el vídeo) y Sora 2 Enhancer (un paso de posprocesado que mejora la coherencia y la fidelidad de clips generados con Sora). La propuesta de la plataforma es que un buen vídeo con IA necesita control cinematográfico, no solo un mejor modelo de difusión.",
        tip: "Piensa en Higgsfield como un kit de dirección sobre varios modelos de vídeo, no como un único modelo que eliges por su nombre.",
      },
      {
        heading: "Conectar Higgsfield a Claude mediante MCP",
        body: "Higgsfield ofrece un servidor MCP (Model Context Protocol) alojado en https://mcp.higgsfield.ai/mcp, que permite a Claude llamar a las herramientas de generación directamente en la conversación, sin que tengas que cambiar de aplicación. Añádelo una vez desde la terminal: `claude mcp add --transport http --scope user higgsfield https://mcp.higgsfield.ai/mcp`. La opción `--scope user` deja la conexión disponible en todos tus proyectos, no solo en la carpeta actual. Funciona igual en el chat web de Claude.ai, en Claude Cowork y en Claude Code.",
        tip: "Si solo necesitas Higgsfield en un proyecto, quita `--scope user` y ejecuta el mismo comando dentro de la carpeta de ese proyecto.",
      },
      {
        heading: "Autenticación: ninguna clave de API que gestionar",
        body: "A diferencia de la mayoría de las integraciones MCP, que te piden generar y pegar una clave de API, el servidor de Higgsfield se autentica mediante un flujo OAuth en el navegador. La primera vez que Claude intenta usar una herramienta de Higgsfield, se abre un inicio de sesión en tu navegador; cuando lo apruebas, la sesión se guarda y se reutiliza en las siguientes llamadas. No hay clave que copiar, rotar periódicamente o publicar sin querer en un repositorio: la autenticación vive en tu cuenta de Higgsfield, no en un archivo de configuración.",
      },
      {
        heading: "Generar a partir de una petición en lenguaje natural",
        body: "Una vez conectado, describes lo que quieres en lenguaje natural y Claude envía la petición a la herramienta adecuada de Higgsfield — no necesitas saber cuál de los más de 30 modelos elegir. Para una imagen: \"Genera un retrato SOUL ID de un personaje narrador sereno, con luz natural suave, y luego dame tres variaciones con ángulos de cámara distintos\". Para vídeo: \"Usa Cinema Studio para crear un travelling de 10 segundos por un mercado callejero iluminado con neón, luz de atardecer, acercamiento lento (dolly-in)\". Para audio: \"Añade un ambiente sonoro de 'café en un día de lluvia' a ese último clip\". Claude se encarga de las idas y vueltas — afinar el prompt, repetir una generación fallida o pasar la salida de vídeo a la herramienta de audio — dentro de la misma conversación.",
        tip: "Sé específico con el lenguaje de cámara (dolly-in, travelling, contrapicado): Cinema Studio responde bien al vocabulario real de la cinematografía, no solo a adjetivos visuales.",
      },
      {
        heading: "Resolución, duración y límites de la plataforma",
        body: "Los límites de generación de Higgsfield cuando se escribió esta guía (2026): imágenes de hasta 4K y clips de vídeo de hasta 15 segundos — consulta los límites actuales en el sitio de Higgsfield. Estos límites se aplican sea cual sea el modelo que atiende la petición; por eso, planifica las secuencias de varios planos como generaciones separadas de 15 segundos, unidas después en la edición, en lugar de esperar un clip largo y continuo. La coherencia de SOUL ID funciona mejor dentro de una misma sesión: para un personaje que debe reaparecer en muchas generaciones a lo largo del tiempo, guarda y reutiliza la referencia de SOUL ID en lugar de describir al personaje desde cero cada vez.",
      },
      {
        heading: "Consejos de producción y dónde encaja",
        body: "Usa Higgsfield desde Claude para storyboards, borradores de creatividades publicitarias, conceptos de vídeo para redes sociales y avances rápidos para clientes — situaciones en las que la velocidad de iteración importa más que un resultado final perfecto fotograma a fotograma. Para entregas finales, trata el vídeo generado con IA como un primer montaje: revisa los errores de continuidad (punto débil conocido de todos los modelos de vídeo actuales en secuencias largas), comprueba la sincronía del audio si añadiste Higgsfield Audio por separado y mantén un paso de edición humana antes de publicar nada. Como la conexión MCP está vinculada a la cuenta, el uso y la facturación ocurren en tu cuenta de Higgsfield, no en Claude — consulta la página de precios de Higgsfield para los costes actuales.",
      },
    ],
    relatedLabels: ["Conceptos: MCP", "IA multimodal: imágenes, documentos y visión", "Construye tu primer agente de IA"],
  },

  "ai-scratch-game-pipeline": {
    title: "Crea y prueba automáticamente un juego de Scratch con IA",
    tagline: "De la idea a un archivo .sb3 real, y luego un agente de navegador que juega usando visión artificial: el pipeline completo.",
    sections: [
      {
        heading: "Dos ciclos de IA separados, no uno",
        body: "Este pipeline tiene dos mitades distintas que usan la IA de formas muy diferentes. La primera fase es generativa: un LLM (Claude) convierte una idea vaga en un documento de diseño, los dibujos de los sprites y un archivo de proyecto de Scratch que funciona — casi todo generación de una vez, con una persona o un agente uniendo las piezas. La segunda fase es agéntica: un agente que controla el navegador abre el juego terminado en el reproductor de Scratch, toma capturas de pantalla, razona sobre lo que ve y envía pulsaciones de teclado en un ciclo — percepción y acción repetidas, sin guion fijo. Trátalas como sistemas separados. Construir el juego no requiere el agente de navegador; probarlo no requiere volver a generar el arte.",
        tip: "Haz funcionar la primera fase con un juego que montas y compruebas a mano. No construyas el probador autónomo para un juego que aún no has confirmado que se puede jugar.",
      },
      {
        heading: "De la idea a un documento de diseño que un agente pueda ejecutar",
        body: "Los juegos de Scratch fracasan como objetivo de generación con IA cuando la idea sigue siendo vaga: \"un juego de plataformas\" no da nada concreto al agente. Exige un documento de diseño con: la condición de victoria/derrota en una sola frase, los controles exactos (qué teclas y qué hace cada una), una lista cerrada de sprites (nombre, función, cuántos disfraces necesita cada uno, aproximadamente, para la animación) y el número de niveles. Un prompt como \"crea un juego de esquivar en una sola pantalla: el jugador se mueve a izquierda y derecha con las flechas, esquiva objetos que caen, pierde al chocar, puntuación = segundos sobrevividos\" da a Claude todo lo que necesita para nombrar los sprites, planificar las variables (puntuación, estado del juego) y definir la lógica de bloques — antes de que exista arte o código.",
      },
      {
        heading: "Generar sprites y fondos",
        body: "Pide al modelo de imagen disfraces individuales con fondo transparente, no una escena completa: Scratch superpone los sprites al fondo por sí mismo, y un sprite con el fondo incrustado no puede pasar por encima de nada de forma convincente. Pide cada disfraz como un PNG cuadrado (Scratch lo escala sin problema, pero el formato cuadrado evita deformaciones), de 2 a 4 fotogramas por sprite animado (reposo y uno o dos fotogramas de movimiento — el cambio de disfraces de Scratch hace el resto) y el fondo como una imagen única del tamaño del escenario, aparte. Mantén el mismo prompt de estilo artístico en todos los elementos de un proyecto: los estilos desiguales son la forma más rápida de que un juego bien construido con IA parezca inacabado.",
        tip: "Genera el fondo al final, después de ver el estilo de los sprites: es más fácil adaptar el fondo a los personajes que al revés.",
      },
      {
        heading: "Cómo representa Scratch un juego real",
        body: "Un proyecto de Scratch no es código en el sentido tradicional: es un árbol JSON que describe los sprites y los scripts de bloques asociados. Cada sprite (y el escenario) es un \"target\" con sus disfraces, sonidos, variables y un diccionario `blocks`: un mapa plano de ID de bloque a objeto de bloque, enlazados en scripts mediante punteros `next`/`parent`, no por anidamiento. Un bloque como \"mover 10 pasos\" es `{ opcode: \"motion_movesteps\", inputs: { STEPS: [1, [4, \"10\"]] }, next: <id-del-siguiente-bloque>, parent: <id-del-bloque-sombrero> }`. Esto importa porque significa que el agente no necesita entender la interfaz de arrastrar y soltar de Scratch para construir un juego: necesita entender esta estructura de grafo, que es solo JSON.",
      },
      {
        heading: "Escribir el project.json y empaquetar el .sb3",
        body: "Un archivo `.sb3` es un ZIP con un `project.json` y todos los archivos de disfraces y sonidos, cada uno nombrado `<md5-de-sus-propios-bytes>.<ext>` y referenciado en el JSON por ese mismo hash. El patrón práctico de construcción: escribe un pequeño script (Python o Node — es solo manipulación de JSON y ZIP, sin bibliotecas específicas de Scratch) que (1) calcula el md5 de cada PNG de sprite generado y lo renombra, (2) monta el array `targets` — un objeto por sprite más el escenario — con `costumes` apuntando a esos nombres con hash, (3) construye el diccionario `blocks` de cada sprite a partir de la lógica del documento de diseño (un patrón \"al hacer clic en la bandera verde → por siempre → comprobar teclas → mover\" son unos pocos objetos de bloque enlazados) y (4) comprime el `project.json` con todos los archivos en la raíz del ZIP, sin subcarpetas. Conviene validar contra el JSON Schema oficial (`sb3_schema.json`, en el repositorio del parser de la Scratch Foundation) antes de confiar en que un archivo montado a mano se abrirá.",
        tip: "Monta y abre primero el proyecto más simple posible — un sprite, un script \"mover con la flecha\" — antes de generar algo complejo. Es mucho más fácil depurar un grafo de bloques mal formado con cinco bloques que con cincuenta.",
      },
      {
        heading: "Cargar el juego terminado en scratch.mit.edu",
        body: "El menú Archivo del editor web de Scratch tiene la opción \"Cargar desde tu computadora\", que acepta cualquier `.sb3` válido. Ahí es donde el juego pasa a un jugador humano, y también es como debes confirmar que el archivo generado con IA funciona antes de montar cualquier prueba automatizada. Si el archivo no se abre, el error suele ser una incompatibilidad con el esquema (falta un campo obligatorio en un target o en un bloque), no un problema del formato ZIP; validar antes contra el JSON Schema detecta la mayoría de estos casos antes de intentar cargarlo. TurboWarp — un runtime compatible con Scratch muy usado — también abre archivos `.sb3` y vale la pena conocerlo si necesitas iterar más rápido que en el editor oficial, pero revisa el estado actual del proyecto antes de depender de él en producción.",
      },
      {
        heading: "Montar un agente de navegador para jugar",
        body: "La mitad de pruebas de este pipeline es un agente normal de automatización de navegador apuntado al reproductor de Scratch, nada específico de Scratch. Claude controlando Playwright — mediante el servidor MCP de Playwright o las herramientas de Computer Use de Anthropic — es hoy el patrón bien documentado para esto: el agente recibe herramientas para navegar, capturar la pantalla, hacer clic y enviar teclas, y Claude decide qué llamar. Apúntalo a la página del reproductor del proyecto (o carga el archivo en un reproductor local si no quieres publicar el proyecto para probarlo) y dale una tarea clara: \"haz clic en la bandera verde para empezar y juega para sobrevivir lo máximo posible usando las flechas\".",
      },
      {
        heading: "Leer el juego por los píxeles, no por una API de depuración",
        body: "Scratch no expone consola ni API de inspección de estado a un script de navegador externo: todo lo que el agente sabe del juego tiene que venir de lo que muestra la captura de pantalla. Es una tarea real de visión artificial, no un atajo: el agente debe mirar el escenario y determinar la posición de los sprites, si hay una pantalla de fin de partida o un marcador visible y si algo cambió desde el último fotograma. La visión de Claude lo hace directamente sobre la captura en bruto — en la mayoría de los juegos 2D sencillos de Scratch no hace falta un paso aparte de OCR o detección de objetos, porque los sprites y los marcadores suelen ser visualmente distintos y el texto del marcador normalmente es un objeto de texto dibujado en el propio escenario.",
        tip: "Recorta la captura solo al escenario antes de enviarla al modelo: quitar el editor de bloques y los menús reduce el ruido y hace más fiable la lectura del estado.",
      },
      {
        heading: "Cerrar el ciclo: percibir, decidir, actuar",
        body: "El ciclo de juego es: captura de pantalla → envío a Claude con un prompt que describe el objetivo actual y los controles → Claude devuelve una decisión (qué tecla pulsar, o \"no hacer nada en este fotograma\") → Playwright envía la tecla → espera un intervalo corto y fijo → nueva captura. Es el mismo patrón de percepción y acción documentado para la automatización de juegos con computer use en general: ningún código específico del juego, solo un modelo de visión razonando sobre los píxeles en cada ciclo. Deja el intervalo lo bastante corto para reaccionar a un juego rápido, pero lo bastante largo para que cada captura muestre un estado realmente distinto — en un juego sencillo de una sola pantalla, unos cientos de milisegundos por ciclo son un buen punto de partida para ajustar.",
      },
      {
        heading: "Convertir partidas de prueba en informes de errores",
        body: "Ejecuta el ciclo percibir-decidir-actuar durante un número fijo de ciclos o hasta detectar el fin de la partida, y luego pide a Claude un resumen: ¿el juego llegó a un final claro? ¿Algún sprite pareció atascado o inalcanzable? ¿La puntuación se comportó como se esperaba? ¿Algo se rompió visualmente (sprite desaparecido, orden de capas incorrecto)? Pídelo como salida estructurada — una lista corta de comprobaciones aprobado/suspenso más observaciones libres — para que las partidas repetidas sean comparables. Así, lo que sería solo una demostración curiosa se convierte en un paso real de control de calidad: detectar un sprite atascado o una condición de victoria imposible antes de que una persona abra el proyecto.",
      },
      {
        heading: "Herramientas — y una que no encaja aquí",
        body: "Claude es la herramienta adecuada para las dos mitades: generar el documento de diseño, razonar sobre el grafo de bloques y conducir el ciclo de juego por visión. Playwright (mediante su servidor MCP o el patrón de Computer Use de Anthropic) es el mecanismo real de control del navegador — no existe una herramienta de automatización específica de Scratch que lo haga. Si quieres un pipeline totalmente autoalojado o con pesos abiertos, los modelos Hermes de Nous Research (ajustes de Llama con pesos abiertos, entrenados para el uso de herramientas) son un sustituto razonable para la mitad de generación, pero revisa los términos de licencia actuales antes de un uso comercial. Una observación directa: OpenClaw es un proyecto real y activo, pero es una pasarela que conecta aplicaciones de mensajería con agentes (WhatsApp/Telegram/Slack con un backend de IA) — no es una herramienta de visión artificial ni de pruebas en navegador, y no forma parte de este pipeline, aunque el nombre lo sugiera.",
      },
      {
        heading: "Referencia de formato para IA: guía rápida del project.json",
        body: "Para un agente que construye o analiza un archivo de Scratch directamente — nivel superior: `targets` (array, escenario + sprites), `monitors` (indicadores de variables visibles), `extensions` (ID de las extensiones usadas, por ejemplo `pen`), `meta` (semver + versión de la VM). Cada **target**: `isStage`, `name`, `variables`/`lists`/`broadcasts` (diccionarios indexados por ID), `blocks` (diccionario indexado por ID de bloque), `costumes`/`sounds` (arrays, cada elemento con `name`, `md5ext` y dimensiones), `currentCostume`, más los campos exclusivos de sprite `x`/`y`/`size`/`direction`/`visible`/`rotationStyle`/`draggable`. Cada **bloque**: `opcode` (por ejemplo `event_whenflagclicked`, `motion_movesteps`, `control_forever`, `sensing_keypressed`), `next`/`parent` (punteros a ID de bloque, o null), `inputs` (diccionario de bloques reporteros encajados o valores literales), `fields` (valores de menús desplegables y nombres de variables), `shadow` (booleano) y `topLevel` (booleano, con posición `x`/`y` en el escenario cuando es verdadero). El esquema oficial está en el repositorio del parser de la Scratch Foundation, como `sb3_schema.json` — valida contra él en lugar de adivinar el formato.",
      },
    ],
    relatedLabels: ["Conceptos: agentes de IA", "Conceptos: IA multimodal", "Construye tu primer agente de IA"],
  },
};
