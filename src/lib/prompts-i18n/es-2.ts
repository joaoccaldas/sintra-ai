import type { PromptText } from "../promptsI18n";

export const ES_2: Record<string, PromptText> = {
  "rewrite-this-email-to-sound-more-professional": {
    title: "Haz que este correo suene más profesional",
    desc: "Para quien quiere que sus correos causen mejor primera impresión",
    outcome: "Una versión pulida y profesional de tu correo, más limpia y más eficaz.",
    est_time: "3 min",
    inputs: ["pega el borrador del correo", "formal / cordial y profesional / directo", "a quién le escribes"],
    prompt: `Reescribe este correo para que suene más profesional y claro, sin perder el sentido original. Sé conciso.

Correo original:
[pega el borrador del correo]

Tono: [formal / cordial y profesional / directo]
Contexto: [a quién le escribes — p. ej., un cliente, tu jefe, un contacto nuevo]`,
    sample_output: `**Original:** hola marcos solo para ver lo de la propuesta, me la mandas cuando puedas? gracias

**Reescrito (cordial y profesional):**

Hola, Marcos:

Quería saber cómo va la propuesta. ¿Podrías enviármela cuando tengas un momento? Quedo a tu disposición para cualquier duda.

Gracias,
[Tu nombre]`,
  },
  "write-a-compelling-blog-introduction": {
    title: "Escribe una introducción de blog que enganche",
    desc: "Para creadores de contenido y profesionales de marketing que quieren un arranque potente",
    outcome: "Tres introducciones de blog listas para usar, cada una con un tipo de gancho distinto.",
    est_time: "5 min",
    inputs: ["el tema de tu artículo", "quién lo va a leer", "de qué trata el artículo"],
    prompt: `Escribe 3 introducciones alternativas (solo el primer párrafo) para un artículo de blog.

Tema: [el tema de tu artículo]
Público objetivo: [quién lo va a leer]
Argumento o lección principal: [de qué trata el artículo]

Usa un tipo de gancho distinto en cada introducción:
1. Afirmación audaz, contraria a lo habitual
2. Estadística o dato concreto y sorprendente
3. Pequeña historia o escenario concreto`,
    sample_output: `**Tema:** Por qué fracasan la mayoría de los OKR de equipo

**1. Contraria a lo habitual:**
Los OKR no fracasan porque los equipos fijen malos objetivos. Fracasan porque todo el ritual está diseñado para parecer productivo, no para serlo.

**2. Estadística:**
Solo una pequeña parte de los profesionales dice que sus OKR les ayudaron a priorizar el trabajo diario [comprueba y cita una encuesta real]. El resto los escribe para su jefe.

**3. Historia:**
El último trimestre, el equipo de Sofía cumplió todos sus OKR. Y no entregó nada que a sus clientes les importara. Esto es lo que aprendieron sobre fijar objetivos.`,
  },
  "write-a-resume-bullet-that-shows-impact": {
    title: "Escribe un punto del currículum que muestre impacto",
    desc: "Para quien busca empleo y quiere puntos de currículum que superen los filtros automáticos (ATS) e impresionen a los reclutadores",
    outcome: "Un punto de currículum pulido, con el resultado primero, y consejos por si no tienes cifras exactas.",
    est_time: "3 min",
    inputs: ["pega el punto actual de tu currículum", "cuál era el puesto y en qué equipo/empresa"],
    prompt: `Reescribe este punto de mi currículum para mostrar un impacto medible, con el formato: [verbo de acción] + [lo que hiciste] + [resultado / cifra].

Punto original:
[pega el punto actual de tu currículum]

Contexto: [cuál era el puesto y en qué equipo/empresa]

Si no tengo cifras exactas, sugiere 2 o 3 formas de estimar o describir el impacto sin inventar datos.`,
    sample_output: `**Original:** Trabajé en la mejora del proceso de incorporación de clientes

**Opciones reescritas:**

1. Rediseñé el flujo de incorporación de clientes, reduciendo el tiempo hasta el primer valor de 14 a 4 días y aumentando la activación a 30 días en un 22%
2. Lideré un proyecto transversal de incorporación que redujo en torno a un 35% los tickets de soporte en los primeros 30 días (comparación antes/después)
3. Rehice la documentación de incorporación y la guía dentro de la aplicación para más de 2000 clientes nuevos al mes

**Si no tienes métricas:**
- Pregunta a tu responsable o revisa los paneles del equipo
- Usa lenguaje relativo: "redujo en ~X%" o "eliminó"
- Describe la escala: "para 10 000 usuarios" o "en 5 líneas de producto"`,
  },
  "simplify-a-legal-or-technical-clause": {
    title: "Simplifica una cláusula legal o técnica",
    desc: "Para quien necesita entender un contrato, unos términos de servicio o una cláusula de una política",
    outcome: "Una explicación sencilla de la cláusula: qué significa, qué exige y qué trampas tiene.",
    est_time: "2 min",
    inputs: ["pega la cláusula o el párrafo"],
    prompt: `Simplifica esta cláusula legal o técnica en un lenguaje sencillo que alguien no experto pueda entender.

Cláusula:
[pega la cláusula o el párrafo]

Dime:
1. Qué significa, en 1 o 2 frases sencillas
2. A qué me comprometo o qué me exige
3. Cualquier riesgo o trampa que deba conocer

No me des asesoramiento legal: solo ayúdame a entender el lenguaje.`,
    sample_output: `**Cláusula:** "El licenciante se reserva el derecho de modificar, suspender o dar por terminado el servicio, total o parcialmente, en cualquier momento y sin previo aviso, sin que ello genere responsabilidad alguna por las pérdidas o daños resultantes."

**Qué significa:** La empresa puede cambiar, pausar o cerrar el servicio cuando quiera, sin avisarte antes.

**Qué te exige:** Nada: la cláusula es unilateral. Solo limita lo que puedes reclamarle a la empresa.

**Posible trampa:** Si tu negocio depende de este servicio, no tienes protección contractual si desaparece o cambia mucho. Comprueba si existe un SLA o un contrato empresarial con garantía de disponibilidad. (Las leyes de protección del consumidor de tu país pueden limitar cláusulas así; consúltalo con un abogado si es tu caso.)`,
  },
  "email-templates": {
    title: "Plantillas de correo",
    desc: "Para quien envía los mismos tipos de correo cada semana",
    outcome: "Cinco plantillas reutilizables — primer contacto, seguimiento, solicitud de reunión, agradecimiento, actualización de estado — breves y prácticas.",
    est_time: "30 min",
    inputs: ["situación", "profesional/cordial/urgente"],
    prompt: `"Necesito plantillas de correo para [situación].

Crea:
1. Primer contacto
2. Seguimiento tras no recibir respuesta
3. Solicitud de reunión
4. Agradecimiento después de la reunión
5. Actualización de estado

Tono: [profesional/cordial/urgente]
Que sean breves y prácticas."`,
    sample_output: `**Primer contacto**
> Asunto: [su empresa] × [tu empresa] — una idea rápida
> Hola, [nombre]: vi [señal concreta]. Ayudamos a [gente como ellos] a [resultado concreto]. ¿Te parece una charla de 15 minutos la semana que viene?

**Seguimiento (sin respuesta)**
> Asunto: retomo este tema
> Hola, [nombre]: vuelvo por aquí. Si esta semana es complicada, dímelo y lo intento de nuevo en [mes].

**Solicitud de reunión**
> Asunto: ¿20 min sobre [tema]?
> Objetivo: decidir [X]. Martes a las 10:00 o jueves a las 14:00, ¿qué te viene mejor?

**Agradecimiento**
> Gracias por tu tiempo. Tres cosas que te debo: [...]. Hablamos el [fecha].

**Actualización de estado**
> [Proyecto] · [color] · [titular de 1 línea]. Avances: [...]. Riesgos: [...]. Peticiones: [...].`,
  },
  "process-documentation": {
    title: "Documentación de procesos",
    desc: "Para quien necesita sacar un proceso de la cabeza de la gente y ponerlo por escrito",
    outcome: "Una guía paso a paso con puntos de control, una sección de solución de problemas, un formato fácil de consultar y una recomendación de dónde guardarla.",
    est_time: "1 hora",
    inputs: ["tarea/proceso", "nuevas incorporaciones/equipo/clientes", "informal/está en la cabeza de la gente"],
    prompt: `"Necesito documentar cómo [tarea/proceso].

Público: [nuevas incorporaciones/equipo/clientes]
Conocimiento actual: [informal/está en la cabeza de la gente]

Ayúdame a:
1. Crear una guía paso a paso
2. Añadir capturas de pantalla/puntos de control
3. Incluir una sección de solución de problemas
4. Hacerla fácil de consultar (viñetas)
5. Sugerir dónde guardarla"`,
    sample_output: `**Estructura del documento**
1. Para quién es (1 línea)
2. Requisitos previos (3 a 5 viñetas)
3. Pasos (numerados, una captura cada 3 pasos)
4. Lista de verificación
5. Solución de problemas (los 5 más comunes)
6. Glosario
7. Última actualización + responsable

**Tono:** imperativo, hablando al lector — "Abre el archivo", no "El usuario abre el archivo".

**Dónde guardarla:** si es sobre el producto → sitio de documentación (Mintlify); si es interna → Notion (una página por proceso, enlazada desde un índice de procesos).`,
  },
  "slide-content": {
    title: "Contenido para una presentación",
    desc: "Para quien necesita montar una presentación con un mensaje claro",
    outcome: "Un título + esquema de 3 a 5 secciones, notas del ponente, sugerencias de imágenes/gráficos, número de diapositivas recomendado y frases de apertura y cierre.",
    est_time: "1 hora",
    inputs: ["tema", "público", "X minutos", "una frase", "lo que tienes"],
    prompt: `"Necesito crear una presentación sobre [tema] para [público].

Duración: [X minutos]
Mensaje clave: [una frase]
Datos: [lo que tienes]

Por favor:
1. Crea un esquema (título + 3 a 5 secciones)
2. Escribe las notas del ponente
3. Sugiere imágenes/gráficos
4. Recomienda el número de diapositivas
5. Propón frases de apertura y de cierre"`,
    sample_output: `**Esquema (15 min)**
- Título — "Por qué deberíamos apostar por X"
- Sección 1 — El cambio (3 diapositivas, 4 min)
- Sección 2 — Nuestra posición (2 diapositivas, 3 min)
- Sección 3 — La puerta de entrada (3 diapositivas, 5 min)
- Sección 4 — La petición (1 diapositiva, 2 min)
- Preguntas (1 min)

**Apertura:** "Hoy os pido una sola decisión, y llego a ella en 12 minutos."

**Cierre:** "Si lo aprobamos, esto es lo que hacemos la semana que viene. Si no, esto es de lo que nos vamos a arrepentir."

**Recomendación:** 10 diapositivas. Menos es más.`,
  },
  "product-changelog": {
    title: "Notas de versión del producto",
    desc: "Para responsables de producto y redactores técnicos que convierten notas internas de versión en novedades para el cliente",
    outcome: "Un registro de cambios pulido para el usuario, agrupado por tipo de cambio, con lenguaje centrado en el beneficio y un resumen de lo más destacado.",
    est_time: "5 min",
    inputs: ["número de versión o fecha de lanzamiento", "pega las notas en bruto de desarrollo, los mensajes de commit o los tickets", "público objetivo (usuarios finales, clientes técnicos o ambos)", "nombre del producto"],
    prompt: `Reescribe las notas de versión en bruto del equipo de desarrollo como un registro de cambios de producto pulido y fácil de entender.

Versión: [número de versión o fecha de lanzamiento]
Notas en bruto:
[pega las notas en bruto de desarrollo, los mensajes de commit o los tickets]

Público objetivo: [usuarios finales / clientes técnicos / ambos]
Nombre del producto: [nombre del producto o del área funcional]

Reescríbelo siguiendo estas reglas:
1. Empieza por el beneficio para el usuario, no por la implementación técnica ("Ahora puedes exportar a PDF", no "Añadido serializador de PDF")
2. Agrupa los cambios en: Novedades, Mejoras, Correcciones y (si aplica) Funciones retiradas
3. Escribe cada punto como una frase en voz activa, de 25 palabras como máximo
4. En las novedades, añade en cursiva una frase de "Por qué importa"
5. Quita la jerga interna, los números de ticket y los nombres de los ingenieros
6. Destaca los 1 o 2 cambios principales en un párrafo breve al principio ("Novedades de la [versión]")
7. Termina con una línea de "Cómo actualizar", si aplica

Tono: claro, cercano, seguro. Escribe para el usuario que no sigue tus commits en GitHub.`,
    sample_output: "",
  },
  "internal-announcement": {
    title: "Comunicado interno",
    desc: "Para responsables, jefes de gabinete y líderes de comunicación que redactan comunicados delicados o para toda la empresa",
    outcome: "Un comunicado interno completo, con la noticia clara, el contexto, el impacto para la plantilla, preguntas frecuentes y siguientes pasos.",
    est_time: "10 min",
    inputs: ["tipo de comunicado", "la noticia en términos sencillos", "fecha de entrada en vigor", "a quién afecta", "las 3 a 5 preguntas principales de la plantilla", "lo que NO cambia", "nombre y cargo de quien lo envía", "canal de difusión"],
    prompt: `Escribe un comunicado interno claro y bien estructurado sobre la siguiente noticia.

Tipo de comunicado: [p. ej., cambio de liderazgo, reorganización, nueva política, hito de producto, cambio de oficina, despidos, adquisición]
La noticia en términos sencillos: [describe lo que está pasando]
Fecha de entrada en vigor: [cuándo empieza a aplicarse]
A quién afecta: [toda la empresa / equipos concretos / puestos concretos]
Preguntas clave de la plantilla: [enumera las 3 a 5 preguntas principales del tipo "¿y a mí cómo me afecta?"]
Lo que NO cambia: [cualquier cosa importante para tranquilizar a la gente]
Quién lo envía: [nombre y cargo de quien lo envía]
Canal: [Slack / correo / reunión general / blog interno]

Escribe el comunicado con:
1. Asunto (correo) o frase inicial (Slack/publicación interna) — 10 palabras como máximo
2. Párrafo inicial: la noticia dicha con claridad en 2 frases (sin esconder lo principal)
3. Contexto: por qué está pasando (con honestidad y franqueza)
4. Impacto: qué cambia para la plantilla, separado por público si hace falta
5. Preguntas frecuentes: responde a las 3 a 5 preguntas indicadas arriba
6. Siguientes pasos: qué debe hacer la plantilla y cuándo
7. Cierre: dónde preguntar (canal de Slack, correo, horario abierto de consultas)

Tono: transparente, empático, directo. Evita los eufemismos corporativos.`,
    sample_output: "",
  },
  "meeting-prep": {
    title: "Preparación de reuniones",
    desc: "Para quien quiere llegar preparado a una reunión importante",
    outcome: "Un orden del día, cinco preguntas certeras, una plantilla de correo de seguimiento y un control de tareas, todo en 5 minutos.",
    est_time: "15 min",
    inputs: ["tema", "con quién"],
    prompt: `"Tengo una reunión sobre [tema] con [con quién].

Ayúdame a:
1. Crear un orden del día
2. Sugerir 5 preguntas clave
3. Redactar una plantilla de correo de seguimiento
4. Crear un control de tareas"`,
    sample_output: `**Orden del día (30 min)**
1. Repaso del contexto (3 min)
2. Decisiones necesarias (10 min) — anota 2 aquí
3. Riesgos abiertos (8 min)
4. Siguientes pasos + responsables (5 min)
5. Temas aparcados (4 min)

**Preguntas que hacer**
1. ¿Cuál es el criterio de éxito de esto en 30 días?
2. ¿Cuál es el bloqueo que no estamos nombrando?
3. ¿Quién es el único responsable final?
4. ¿Qué señal nos dirá que hay que corregir el rumbo?
5. ¿Qué es lo único que estamos optimizando?

**Plantilla de seguimiento:** Decisiones / Responsables / Riesgos / Próxima reunión — una línea cada uno.`,
  },
};
