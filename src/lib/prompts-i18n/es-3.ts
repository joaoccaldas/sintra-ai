import type { PromptText } from "../promptsI18n";

export const ES_3: Record<string, PromptText> = {
  "30-day-learning-plan": {
    title: "Plan de aprendizaje de 30 días",
    desc: "Para quien quiere aprender una habilidad nueva desde cero, con poco tiempo a la semana",
    outcome: "Un plan de aprendizaje de 30 días, recursos gratuitos o baratos, proyectos prácticos para principiantes, un control de progreso e hitos que celebrar.",
    est_time: "A tu ritmo",
    inputs: ["habilidad", "X horas"],
    prompt: `"Quiero aprender [habilidad]. Soy principiante y tengo [X horas] a la semana.

Crea:
1. Un plan de aprendizaje de 30 días
2. Recursos gratuitos o baratos
3. Proyectos prácticos sencillos
4. Una plantilla para seguir mi progreso
5. Hitos que celebrar"`,
    sample_output: `**Semana 1 — Fundamentos**
- 4 clases de 1 hora (p. ej., un curso introductorio gratuito, a ser posible en español)
- Leer 3 textos breves y anotar tus impresiones
- Miniproyecto: rehacer un ejemplo básico de principio a fin

**Semana 2 — Aplicar**
- Elegir un pequeño conjunto de datos o problema de tu propio trabajo
- Entregar una versión 0 antes del viernes

**Semana 3 — Ir más allá**
- Unirte a una comunidad (Discord, foro, grupo) y hacer una pregunta
- Leer 1 artículo más profundo o un capítulo de libro

**Semana 4 — Consolidar**
- Escribir una nota de 600 palabras sobre "lo que aprendí"
- Compartirla y pedir una crítica

**Hitos:** día 7 (primera entrega), día 14 (comunidad), día 30 (algo público).`,
  },
  "response-templates": {
    title: "Plantillas de respuesta para atención al cliente",
    desc: "Para quien trabaja en atención al cliente y responde las mismas preguntas cada día",
    outcome: "Cinco plantillas de respuesta reutilizables, un diagrama de solución para el problema más común, una lista de datos que pedir y unas preguntas frecuentes para el equipo.",
    est_time: "1 hora",
    inputs: ["tema", "problema"],
    prompt: `"Trabajo en atención al cliente. Recibo muchas preguntas sobre [tema].

Ayúdame a:
1. Redactar 5 respuestas estándar
2. Crear un diagrama de solución para [problema]
3. Sugerir qué información pedir al cliente
4. Escribir unas preguntas frecuentes para el equipo"`,
    sample_output: `**Plantillas**
1. **Acuse de recibo** — "Recibido, [nombre]. Ya lo estoy revisando; te respondo en menos de 2 horas."
2. **Petición de datos** — "Para poder avanzar: ¿me puedes enviar [X, Y]?"
3. **Problema conocido** — "Sí, es un problema conocido; la corrección sale el [fecha]. Mientras tanto: [...]"
4. **Escalado** — "Incorporo al equipo de [área]. El responsable es [nombre]. Las novedades llegarán por esta conversación."
5. **Resolución** — "[Corrección] ya está activa. ¿Te ayudo con algo más en esta consulta?"

**Diagrama** (problema de acceso): ¿Restablecer contraseña? → Sí: enviar enlace / No: ¿tiene verificación en dos pasos? → Sí: ¿funciona el código? → escalar.`,
  },
  "overwhelm-recovery": {
    title: "Salir de la sobrecarga",
    desc: "Para quien está desbordado y no sabe por dónde empezar",
    outcome: "Un método de priorización, una plantilla de agenda diaria y semanal, tres hábitos de concentración y herramientas recomendadas para tu dispositivo.",
    est_time: "1 hora",
    inputs: ["puesto", "problema concreto", "Mac/Windows/móvil"],
    prompt: `"Me siento desbordado. Soy [puesto] y me cuesta [problema concreto].

Ayúdame a:
1. Priorizar las tareas con un método sencillo
2. Crear una plantilla de agenda diaria/semanal
3. Sugerir 3 hábitos de concentración
4. Recomendar herramientas para [Mac/Windows/móvil]"`,
    sample_output: `**Priorización (Eisenhower + energía)**
1. Urgente + importante → en la primera hora, cuando la energía está alta
2. Importante y no urgente → agendar en bloques de trabajo profundo
3. Urgente y no importante → agrupar en un hueco de 30 min
4. Ninguna de las dos → eliminar, no posponer

**Plantilla de día**
- 09:00–10:30 — Bloque de concentración 1 (notificaciones apagadas, móvil lejos)
- 10:30–11:00 — Revisión de correo / WhatsApp / Slack
- 11:00–12:30 — Bloque de concentración 2
- Tarde: reuniones + tareas más ligeras

**Hábitos:** (1) bandeja de entrada a cero antes de las 17:00, (2) una revisión semanal, (3) 50 min de concentración, 10 min de pausa.

**Herramientas para Mac:** Things 3, Cron, Raycast.`,
  },
  "standard-operating-procedure-sop-writer": {
    title: "Redactor de procedimientos operativos estándar (POE)",
    desc: "Para responsables de operaciones, líderes de equipo y cualquiera que documente un proceso repetible",
    outcome: "Un POE claro y paso a paso, con funciones, requisitos previos y comprobaciones que una persona recién incorporada pueda seguir sola.",
    est_time: "20 min",
    inputs: ["nombre del proceso", "quién lo realiza", "pasos aproximados", "sistemas/herramientas", "frecuencia y riesgo"],
    prompt: `Eres especialista en documentación de operaciones. Convierte mi proceso, todavía desordenado, en un Procedimiento Operativo Estándar (POE) limpio.

Nombre del proceso: [p. ej., alta de un nuevo proveedor]
Quién lo realiza: [puesto(s)]
Cómo funciona hoy (pasos aproximados, aunque estén desordenados): [describe / pega]
Sistemas/herramientas implicados: [enumera]
Frecuencia y criticidad: [con qué frecuencia, y el riesgo si se hace mal]

Genera un POE con:
1. Objetivo, alcance y cuándo se aplica este procedimiento
2. Funciones y responsabilidades, y los requisitos previos/insumos necesarios antes de empezar
3. Instrucciones numeradas, paso a paso, en lenguaje sencillo, indicando el sistema/pantalla de cada paso
4. Puntos de decisión y gestión de excepciones ("si X, entonces...")
5. Controles de calidad / criterio de finalización, y una tabla breve de historial de revisiones
Que sea lo bastante conciso para que una persona recién incorporada pueda seguirlo sin hacer preguntas.`,
    sample_output: "",
  },
  "weekly-review": {
    title: "Revisión semanal",
    desc: "Para profesionales y responsables que quieren un ritual de fin de semana para cerrar pendientes y planificar con intención",
    outcome: "Un resumen de la semana, 3 aprendizajes, una lista de tareas de la semana siguiente repartida por días y una cosa que soltar.",
    est_time: "10 min",
    inputs: ["logros y aspectos destacados de la semana", "dificultades y pendientes de la semana", "principales prioridades de la semana que viene (hasta 5)", "plazos o eventos próximos", "nivel de energía esta semana (bajo/medio/alto)", "una cosa que hacer distinto la semana que viene"],
    prompt: `Guíame en una revisión semanal estructurada y en la planificación de la semana que viene.

Aspectos destacados de la semana (logros, entregas): [enumera lo que terminaste o lo que salió bien]
Dificultades de la semana (lo que no salió, lo que costó): [enumera pendientes y puntos de fricción]
Principales prioridades de la semana que viene: [enumera hasta 5 cosas que tienen que pasar]
Plazos o eventos próximos: [reuniones, lanzamientos, entregas en los próximos 7 a 14 días]
Nivel de energía esta semana: [bajo / medio / alto]
Una cosa que quiero hacer distinto la semana que viene: [cualquier cambio de hábito, rutina o enfoque]

A partir de esto, genera:
1. Un breve "Resumen de la semana" (3 a 5 frases) que cuente la historia de la semana con justicia
2. Tres aprendizajes de la semana (incluido uno que venga de las dificultades)
3. Una lista de tareas priorizada para la semana que viene, en bloques de lunes a viernes, con estimaciones de tiempo realistas
4. Una cosa que soltar, aplazar o delegar de la lista de la semana que viene, para proteger el tiempo de trabajo profundo
5. Una frase de "logro de la semana" para empezar el lunes con impulso
6. Una pregunta para reflexionar el fin de semana que haga la semana que viene más intencional`,
    sample_output: "",
  },
  "meeting-agenda": {
    title: "Orden del día de una reunión",
    desc: "Para quien organiza reuniones y quiere que cada una termine con decisiones claras, sin perder tiempo",
    outcome: "Un paquete completo de reunión: lista previa, orden del día con tiempos, preguntas clave y plantilla de seguimiento.",
    est_time: "5 min",
    inputs: ["objetivo de la reunión en una frase (qué hay que decidir o resolver)", "tipo de reunión (decisión, lluvia de ideas, seguimiento, etc.)", "asistentes y sus funciones", "duración de la reunión", "contexto o antecedentes", "tensiones o temas polémicos conocidos"],
    prompt: `Crea un orden del día centrado y con tiempos definidos a partir de la siguiente información.

Objetivo de la reunión: [una frase — ¿qué tiene que quedar decidido, alineado o resuelto al final?]
Tipo de reunión: [p. ej., reunión de decisión, lluvia de ideas, seguimiento, retrospectiva, arranque, 1:1]
Asistentes y funciones: [enumera nombres/funciones — ¿quién decide?]
Duración: [30 min / 45 min / 60 min / 90 min]
Contexto: [el contexto que necesitan los asistentes, o pega el material de lectura previa]
Tensiones o desacuerdos conocidos: [¿algún tema polémico que exija una moderación cuidadosa?]

Genera:
1. Una lista previa (qué enviar a los asistentes 24 horas antes)
2. Un orden del día con los minutos exactos de cada parte y la función de quien conduce en cada una
3. Una apertura — la frase de 2 líneas "por qué estamos aquí y cómo se ve el éxito"
4. Tres puntos de decisión o preguntas para debatir, del más crítico al menos crítico
5. Una regla de "temas aparcados" — cómo tratar los temas que surgen pero quedan fuera del alcance
6. Un ritual de cierre — cómo terminar con responsables, acciones y plazos claros
7. Una plantilla de seguimiento posterior (resumen con decisiones y tabla de tareas)`,
    sample_output: "",
  },
  "quick-market-scan": {
    title: "Panorama rápido de mercado",
    desc: "Para quien necesita entender un mercado nuevo en una hora",
    outcome: "Los cinco actores principales, tamaño y crecimiento del mercado, tendencias clave, noticias recientes y tres fuentes para profundizar.",
    est_time: "1 hora",
    inputs: ["mercado/sector"],
    prompt: `"Necesito un panorama rápido de [mercado/sector].

Por favor:
1. Enumera los 5 actores principales
2. Describe el tamaño y el crecimiento del mercado
3. Identifica las tendencias clave
4. Señala noticias y movimientos recientes
5. Sugiere 3 fuentes para profundizar"`,
    sample_output: `**Actores principales** (solo un ejemplo del formato, no son datos reales)
1. Actor A — líder tradicional, ~38% de cuota, producto que evoluciona despacio
2. Actor B — líder en precio, creciendo entre pymes
3. Actor C — retador centrado en el diseño, levantó US$ 80 millones en su última ronda
4. Actor D — apuesta por el código abierto, comunidad fuerte de desarrolladores
5. Actor E — especialista vertical (salud)

**Mercado:** ~US$ 8400 millones, crecimiento anual compuesto del 14%, fragmentándose en nichos verticales.

**Tendencias:** consolidación en el núcleo, carrera por los nichos verticales, poder de precio gracias a funciones de IA.

**Para profundizar:** [informe de una consultora de mercado] · [tesis de un fondo de inversión] · [análisis reciente de prensa especializada]. Pide siempre la fuente y comprueba las cifras antes de usarlas.`,
  },
  "customer-feedback-summary": {
    title: "Resumen de opiniones de clientes",
    desc: "Para quien necesita convertir comentarios sueltos de clientes en prioridades",
    outcome: "Cinco temas agrupados, las cinco quejas principales con su frecuencia, tres mejoras rápidas y una plantilla de seguimiento, todo a partir de los comentarios originales.",
    est_time: "30 min",
    inputs: ["encuestas/reseñas/llamadas", "pega de 5 a 10 ejemplos"],
    prompt: `"Necesito analizar las opiniones de clientes que vienen de [encuestas/reseñas/llamadas].

Ayúdame a:
1. Resumir los temas principales en lenguaje sencillo
2. Identificar las 5 quejas principales
3. Sugerir 3 mejoras rápidas
4. Crear una plantilla sencilla de seguimiento

Ejemplos de opiniones: [pega de 5 a 10 ejemplos]"`,
    sample_output: `**Temas** (n=87 comentarios)
- Dificultad al empezar a usarlo (34%)
- Lentitud del soporte (22%)
- Faltan integraciones (18%)
- Precios poco claros (15%)
- Lentitud de la aplicación (11%)

**Quejas principales**
1. "No encontré por dónde empezar" — 28 menciones
2. "Esperé más de 3 días una respuesta" — 19 menciones
3. "No se conecta con Slack" — 14 menciones

**Mejoras rápidas**
- Añadir una lista guiada en el primer acceso (resuelve la n.º 1)
- Confirmar automáticamente la recepción de consultas en menos de 5 min (suaviza la n.º 2)
- Construir la integración con Slack (resuelve la n.º 3)`,
  },
  "ai-adoption-gap-analysis-for-my-business": {
    title: "Dónde va atrasada mi empresa en la adopción de IA",
    desc: "Para dueños de pymes, responsables de operaciones, equipos no técnicos y directivos que evalúan el retorno de la IA",
    outcome: "Una hoja de ruta de adopción de IA a medida, con 5 casos de uso priorizados, herramientas, plazos y una mejora rápida para hoy mismo.",
    est_time: "30 min",
    inputs: ["sector, tamaño, actividad principal", "enumera o ninguna", "describe de 3 a 5", "describe", "describe", "rango mensual"],
    prompt: `Ayúdame a identificar dónde va atrasada mi empresa en la adopción de IA frente a los líderes del sector.

Mi empresa: [sector, tamaño, actividad principal]
Herramientas de IA que usamos hoy: [enumera o ninguna]
Procesos que más tiempo consumen: [describe de 3 a 5]
Principales problemas: [describe]
Tamaño del equipo y capacidad técnica: [describe]
Presupuesto para herramientas de IA: [rango mensual]

Por favor:
1. Puntúa nuestra adopción actual de IA del 1 al 5 y explícalo
2. Enumera los 5 casos de uso de IA con mayor retorno para una empresa como la mía
3. Para cada uno: herramienta recomendada, tiempo de implantación, ahorro de tiempo esperado
4. Hoja de ruta: qué hacer en la semana 1, el mes 1 y el mes 3
5. Señala una mejora rápida que se pueda implantar hoy en menos de 2 horas`,
    sample_output: "",
  },
  "process-improvement-ideas": {
    title: "Ideas para mejorar un proceso",
    desc: "Para quien quiere mejorar un proceso operativo y convencer a su responsable",
    outcome: "Tres ideas concretas de mejora, una comparación antes/después, un borrador de correo con la propuesta y las métricas que vale la pena seguir.",
    est_time: "30 min",
    inputs: ["inventario/servicio/producción", "descríbelo brevemente", "enumera 2 o 3"],
    prompt: `"Quiero mejorar nuestro proceso de [inventario/servicio/producción].

Proceso actual: [descríbelo brevemente]
Problemas principales: [enumera 2 o 3]

Por favor:
1. Sugiere 3 ideas de mejora
2. Crea una comparación antes/después
3. Redacta un correo para proponerlo
4. Enumera qué datos seguir"`,
    sample_output: `**Tres ideas**
1. **Agrupar el recuento diario** en una única revisión al final del turno (ahorra ~40 min/día).
2. **Etiquetar con código QR los 50 artículos con más rotación**, para que en recepción se escanee en lugar de teclear.
3. **Reposición automática** al llegar al mínimo, mediante una hoja compartida (se acabaron las roturas de stock).

**Antes → Después**
- Recuento manual, 5 veces al día → 1 lectura, al final del turno
- Tiempo medio de recepción: 12 min → 4 min
- Roturas de stock al mes: 7 → como máximo 1

**Borrador de correo**
> Hola, [responsable]: he identificado tres cambios en la recepción que podrían ahorrar ~15 horas a la semana sin herramientas nuevas. ¿Lo vemos rápido el viernes a las 14:00?`,
  },
};
