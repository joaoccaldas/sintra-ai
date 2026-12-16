import type { PromptText } from "../promptsI18n";

export const ES_1: Record<string, PromptText> = {
  "explain-anything-in-plain-english": {
    title: "Explica cualquier cosa en lenguaje sencillo",
    desc: "Para quien quiere entender algo rápido",
    outcome: "Una explicación sin jerga, con una analogía y las tres cosas que de verdad importan.",
    inputs: ["concepto o tema"],
    prompt: "Explícame [concepto o tema] como si no tuviera ningún conocimiento previo. Usa una analogía, dime las 3 cosas clave que necesito saber y qué puedo ignorar por ahora.",
    sample_output: `**El concepto:** Kubernetes

**Analogía:** Piensa en tus aplicaciones como contenedores de carga. Kubernetes es el puerto: decide qué barcos (servidores) llevan qué contenedores, cambia la ruta automáticamente si un barco tiene problemas y amplía la capacidad cuando sube la demanda.

**3 cosas que necesitas saber:**
1. Se recupera solo: si tu aplicación se cae, Kubernetes la reinicia
2. Escala: si llega más tráfico, crea más instancias automáticamente
3. Abstrae la infraestructura: describes *qué* quieres, no *dónde* se ejecuta

**Puedes ignorar por ahora:** etcd, los detalles internos del plano de control, los plugins CNI — eso es cosa de operaciones, salvo que administres tú mismo el clúster.`,
  },
  "one-line-tldr-for-any-article": {
    title: "Resumen en una línea de cualquier artículo",
    desc: "Para quien necesita filtrar contenidos largos rápidamente",
    outcome: "Un resumen de una línea, tres puntos clave y una pregunta sin respuesta, en menos de 30 segundos.",
    est_time: "1 min",
    inputs: ["pega el artículo o texto"],
    prompt: `Lee este texto y dame:
1. Un resumen en una frase (menos de 20 palabras)
2. Tres puntos clave en viñetas
3. Una pregunta que el artículo deja sin responder

Texto:
[pega el artículo o texto]`,
    sample_output: `**Resumen:** Los resultados de 2026 de Google superaron las expectativas, con los ingresos de la API Gemini triplicándose en un año.

**Puntos clave:**
- La API Gemini ya genera US$ 4200 millones de ingresos anualizados, frente a US$ 1400 millones en 2025
- El margen operativo de la división de nube subió al 32%, 5 puntos más
- Los ingresos por anuncios en el buscador cayeron un 3%, porque las respuestas con IA reducen los clics

**Pregunta abierta:** ¿Qué parte del crecimiento de la API Gemini es uso interno (productos de Google) y qué parte es uso de desarrolladores externos?`,
  },
  "summarise-any-document-or-article": {
    title: "Resume cualquier documento o artículo",
    desc: "Para quien lee mucho y necesita los puntos clave rápido",
    outcome: "Resumen en 5 viñetas con la conclusión principal, los riesgos señalados y una acción concreta.",
    inputs: ["tipo de documento", "pega el contenido"],
    prompt: `Resume el siguiente [tipo de documento] en 5 viñetas. Destaca la conclusión más importante, señala riesgos o preguntas abiertas e indica una acción que pueda tomar hoy.

[pega el contenido]`,
    sample_output: `**Resumen: actualización para inversores del 3.er trimestre**

- Los ingresos recurrentes anuales llegaron a US$ 4,2 millones (+18% en el trimestre), impulsados por la expansión en clientes grandes, no por clientes nuevos
- La tasa de abandono subió al 3,2%: dos cuentas grandes se fueron alegando "faltan integraciones"
- El plan es contratar 6 ingenieros antes de fin de año; hay 2 ofertas pendientes
- La caja alcanza para 22 meses al ritmo actual; la Serie B está prevista para el 1.er trimestre del año que viene
- Hoja de ruta: la API v2 es la prioridad número uno del 4.º trimestre

**Conclusión más importante:** El crecimiento es sano, pero la señal de abandono por integraciones exige una respuesta inmediata de producto.

**Riesgo:** Si las dos ofertas no se cierran, el plan de ingeniería se retrasa y la API v2 queda en riesgo.

**Acción para hoy:** Agenda una llamada de 30 minutos con las dos cuentas que se fueron para validar la carencia de integraciones antes de cerrar la hoja de ruta.`,
  },
  "rewrite-this-more-clearly": {
    title: "Reescribe este texto con más claridad",
    desc: "Para quien quiere comunicar con más claridad",
    outcome: "Una versión pulida y en lenguaje sencillo, más una frase que explica el cambio principal.",
    inputs: ["pega el texto"],
    prompt: `Reescribe el siguiente texto para que sea más claro y directo. Quita la jerga, acorta las frases y mantén el sentido principal. Después dame una frase que explique el cambio principal que hiciste.

[pega el texto]`,
    sample_output: `**Original:** "Con el fin de facilitar la optimización de nuestras iniciativas de sinergia transversal, procederemos a apalancar un nuevo paradigma de marcos colaborativos de aquí en adelante."

**Reescrito:** "Vamos a probar una nueva forma de que los equipos trabajen juntos."

**Cambio principal:** Quité toda la jerga corporativa y pasé de 26 a 12 palabras sin perder el sentido.`,
  },
  "draft-a-quick-reply-email": {
    title: "Redacta una respuesta rápida de correo",
    desc: "Para quien tiene la bandeja llena y quiere responder más rápido",
    outcome: "Una respuesta breve y profesional, de menos de 80 palabras y con un siguiente paso claro.",
    inputs: ["pega el correo que recibiste"],
    prompt: `Escribe una respuesta breve al siguiente mensaje. Usa menos de 80 palabras, sé cordial pero profesional, responde directamente a la pregunta principal y termina con un siguiente paso claro.

[pega el correo que recibiste]`,
    sample_output: `Hola, Sofía:

Gracias por escribir. Sí, podemos pasar la llamada del jueves a las 15:00 en lugar de las 14:00. Me viene perfecto.

Te envío ahora la invitación actualizada. Nos vemos para repasar juntos el plan del 4.º trimestre.

Un saludo,
Diego`,
  },
  "write-a-linkedin-post-from-a-rough-idea": {
    title: "Convierte una idea suelta en un post de LinkedIn",
    desc: "Para profesionales que quieren tener presencia pero odian escribir desde cero",
    outcome: "Un post de 200 palabras para LinkedIn, con un gancho inicial y una lección clara.",
    inputs: ["tu idea o viñetas sueltas"],
    prompt: "Convierte esta idea suelta en un post de LinkedIn: [tu idea o viñetas sueltas]. Que sea atractivo pero sin exagerar. Empieza con un gancho, cuenta un aprendizaje o una historia y termina con una pregunta o lección. Usa menos de 200 palabras.",
    sample_output: `Casi lanzamos el producto equivocado.

Hace tres meses estábamos convencidos de que los usuarios querían un panel. Hicimos maquetas, escribimos especificaciones y dejamos a ingeniería lista para empezar.

Luego hicimos 8 llamadas con clientes.

A nadie le importaba el panel. Querían una sola cosa: sacar sus datos más rápido. El panel era solo la forma en que imaginaban hacerlo.

Matamos el panel. Hicimos una exportación con un clic. La lanzamos en 2 semanas. El NPS subió 18 puntos.

La lección: los usuarios describen soluciones, no problemas. Tu trabajo es preguntar una capa más abajo: *¿por qué* quieres eso?

¿Cuál fue la última suposición que una llamada con un cliente te desmontó?`,
  },
  "turn-meeting-notes-into-action-items": {
    title: "Convierte las notas de una reunión en tareas",
    desc: "Para quien toma notas en reuniones y necesita repartirlas rápido",
    outcome: "Tabla estructurada de tareas + un resumen de 2 frases listo para Slack o WhatsApp.",
    inputs: ["pega las notas de la reunión"],
    prompt: `Tengo notas sueltas de una reunión. Extrae todas las tareas en una tabla limpia con: Responsable, Acción, Fecha límite (si se menciona). Luego escribe un resumen de la reunión en 2 frases que pueda pegar en Slack.

Notas: [pega las notas de la reunión]`,
    sample_output: `**Tareas**

| Responsable | Acción | Fecha límite |
|---|---|---|
| Priya | Enviar la presentación de precios revisada a las cuentas corporativas | Viernes, fin del día |
| Marcos | Reservar el lugar del arranque del 4.º trimestre | Próximo miércoles |
| Equipo | Revisar los OKR actualizados antes de la próxima reunión | Jueves por la mañana |

**Resumen para Slack:**
Alineamos las prioridades del 4.º trimestre: la actualización de precios y la reserva del lugar son los dos bloqueos. La lista completa de tareas está en Notion.`,
  },
  "generate-a-pro-con-list": {
    title: "Haz una lista de pros y contras",
    desc: "Para quien tiene que decidir algo y quiere una visión ordenada rápido",
    outcome: "Una tabla de pros y contras ponderada para ambas opciones, más una recomendación clara.",
    inputs: ["opción A", "opción B", "tu situación"],
    prompt: "Tengo que decidir entre [opción A] y [opción B] en el contexto de [tu situación]. Hazme una tabla de pros y contras para cada una, pondera los factores más importantes y dame tu recomendación con una justificación de una frase.",
    sample_output: `**Opción A: contratar a un diseñador en plantilla**

| Pros | Contras |
|---|---|
| Gran coherencia con la marca | 3 meses hasta rendir bien |
| Integrado en el equipo | Coste alto (salario + cargas sociales) |
| Activo a largo plazo | Riesgo si baja la carga de trabajo |

**Opción B: trabajar con una agencia de diseño**

| Pros | Contras |
|---|---|
| Arranque rápido (1–2 semanas) | Menos dominio de la marca |
| Alcance flexible | Coste por hora más alto |
| Sin riesgo de contratación | Más esfuerzo de comunicación |

**Recomendación:** Empieza con la agencia. La hoja de ruta del producto todavía está cambiando: cerrar una contratación fija antes de definir la dirección de diseño es prematuro.`,
  },
  "create-a-template-from-a-one-off-doc": {
    title: "Convierte un documento puntual en plantilla",
    desc: "Para quien escribe una y otra vez el mismo tipo de documento",
    outcome: "Una plantilla limpia y etiquetada, con instrucciones en los campos, lista para reutilizar.",
    inputs: ["pega el documento"],
    prompt: `Convierte el siguiente documento puntual en una plantilla reutilizable. Sustituye nombres, fechas y cifras concretas por marcadores claros como [MARCADOR]. Añade un comentario breve encima de cada marcador que explique qué hay que rellenar.

[pega el documento]`,
    sample_output: `**BRIEF DE ARRANQUE DE PROYECTO**

<!-- Nombre del proyecto: p. ej. "Nueva web — 1.er trimestre" -->
**Proyecto:** [NOMBRE DEL PROYECTO]

<!-- Una frase que describa el objetivo -->
**Objetivo:** [OBJETIVO DEL PROYECTO]

<!-- Formato: DD de mes de AAAA -->
**Fecha de lanzamiento:** [FECHA PREVISTA DE LANZAMIENTO]

<!-- Indica de 2 a 4 personas y su función -->
**Equipo:**
- [NOMBRE] — [FUNCIÓN]
- [NOMBRE] — [FUNCIÓN]

<!-- ¿Cómo se ve el éxito? Indica 2 o 3 resultados medibles -->
**Métricas de éxito:**
1. [MÉTRICA 1]
2. [MÉTRICA 2]`,
  },
  "meeting-notes-to-action-items": {
    title: "De notas de reunión a lista de tareas",
    desc: "Para quien asiste a reuniones y necesita sacar los siguientes pasos rápido",
    outcome: "Una lista de tareas limpia y fácil de leer, extraída de las notas en bruto en menos de un minuto.",
    est_time: "2 min",
    inputs: ["pega tus notas de la reunión"],
    prompt: `Convierte estas notas de reunión en una lista de tareas limpia.

Notas de la reunión:
[pega tus notas de la reunión]

Resultado:
- Lista de tareas en viñetas
- Responsable de cada tarea (si se menciona)
- Fecha límite (si se menciona)
- Preguntas abiertas que necesitan seguimiento`,
    sample_output: `**Tareas — reunión de producto, 24 de mayo**

- [ ] **Ana** — Compartir la presentación de la hoja de ruta actualizada antes del viernes
- [ ] **Carlos** — Corregir el error de inicio de sesión antes del lanzamiento del jueves
- [ ] **Equipo** — Revisar los OKR del 3.er trimestre antes de la reunión general del lunes
- [ ] **Marketing** — Redactar el texto de lanzamiento de la Función X antes del fin de semana

**Preguntas abiertas:**
- ¿Quién se encarga del rediseño del panel?
- ¿Cuál es el plazo de aprobación del presupuesto para la nueva herramienta?`,
  },
};
