import type { PromptText } from "../promptsI18n";

export const ES_5: Record<string, PromptText> = {
  "ai-feasibility-check": {
    title: "¿Sirve la IA para esto? Prueba de viabilidad",
    desc: "Para quien quiere saber si merece la pena usar IA en una tarea antes de invertir tiempo",
    outcome: "Una valoración honesta de si la IA encaja, el camino más sencillo, los datos necesarios, herramientas sin código o con poco código y una estimación de esfuerzo y precisión.",
    est_time: "1 hora",
    inputs: ["tarea concreta", "Descripción de los datos", "Descripción del problema", "Proceso actual"],
    prompt: `"Quiero usar IA para ayudarme con [tarea concreta].

Lo que tengo:
- [Descripción de los datos]
- [Descripción del problema]
- [Proceso actual]

Por favor:
1. Explica si la IA es adecuada
2. Sugiere el camino más sencillo
3. Enumera qué datos necesito
4. Recomienda herramientas (sin código o con poco código)
5. Estima el esfuerzo y la precisión"`,
    sample_output: `**Encaje:** SÍ, pero usa reglas + LLM, no machine learning desde cero. El formato de tus datos (texto + categorías) es ideal para clasificar con un LLM a partir de unos pocos ejemplos.

**Camino más sencillo**
1. Entre 20 y 50 ejemplos etiquetados a mano
2. Prompt con los ejemplos + formato de salida
3. Ejecutar por lotes (Make.com / Zapier programado)

**Esfuerzo:** ~2 horas de configuración, ~US$ 5–20/mes de coste del LLM.

**Precisión esperada:** 88–94% en los casos evidentes; diseña un plan B para el 6–12% en que se equivoque.`,
  },
  "technical-documentation": {
    title: "Documentación técnica",
    desc: "Para equipos técnicos que necesitan documentar un sistema o una funcionalidad desde cero",
    outcome: "Un conjunto completo de documentación técnica: visión general + arquitectura, instalación, referencia de la API, ejemplos, resolución de problemas, preguntas frecuentes y plantilla de changelog, listo en Markdown.",
    est_time: "Media jornada",
    inputs: ["sistema/funcionalidad", "desarrolladores/usuarios/administradores", "sin documentación/desactualizada/fragmentada", "Markdown/Confluence/Notion"],
    prompt: `"Necesito documentación técnica para [sistema/funcionalidad].

Público: [desarrolladores/usuarios/administradores]
Situación actual: [sin documentación/desactualizada/fragmentada]

Crea:
1. Visión general y arquitectura
2. Guía de configuración/instalación
3. Referencia de la API (si procede)
4. Ejemplos de uso
5. Guía de resolución de problemas
6. Preguntas frecuentes
7. Plantilla de changelog

Formato: [Markdown/Confluence/Notion]"`,
    sample_output: `**Esqueleto**
\`\`\`
docs/
  README.md          # visión general + diagrama
  install.md         # plataformas, requisitos previos
  api/
    endpoints.md     # generado a partir de OpenAPI
    auth.md
  examples/
    quickstart.md
    advanced.md
  troubleshooting.md
  faq.md
  changelog.md
\`\`\`

**Referencia de la API (entrada de ejemplo)**
\`\`\`
### POST /v1/jobs
Crea un nuevo job. Idempotente mediante la cabecera \`Idempotency-Key\`.

**Cuerpo:** { kind: string, payload: object }
**Devuelve:** 201 + { id, status_url }
**Errores:** 400 (kind no válido), 409 (clave duplicada)
\`\`\``,
  },
  "presentation-design": {
    title: "Diseño de una presentación persuasiva",
    desc: "Para quien necesita convencer a un público, no solo informarle",
    outcome: "Un arco narrativo, un storyboard, recomendaciones de visualización, notas del ponente con tiempos, preguntas previstas y un material de apoyo.",
    est_time: "Media jornada",
    inputs: ["finalidad", "describe", "lo que les importa", "X minutos", "presencial/en remoto"],
    prompt: `"Diseña una presentación convincente para [finalidad].

Contexto:
- Público: [describe]
- Qué se juegan: [lo que les importa]
- Tiempo: [X minutos]
- Formato: [presencial/en remoto]

Crea:
1. Arco narrativo (inicio, desarrollo, final)
2. Storyboard diapositiva a diapositiva
3. Recomendaciones de visualización de datos
4. Notas del ponente con tiempos
5. Preparación de preguntas (prevé 5 preguntas)
6. Diseño del material de apoyo

Que sea persuasiva, no solo informativa."`,
    sample_output: `**Arco**
1. Situación: el mundo que conocen
2. Ruptura: qué ha cambiado
3. Resolución: qué hacemos al respecto
4. Petición: la decisión

**Notas del ponente (diapositiva 4)**
> "Tres cifras cuentan esta historia. La primera es [X]: nuestro punto de partida. La segunda es [Y]: la nueva realidad. La tercera es [Z]: la distancia que tenemos que cerrar."

**Pregunta prevista 1:** "¿Por qué ahora y no el año que viene?" — R: respuesta en 2 frases + diapositiva de apoyo preparada.

**Material de apoyo:** 2 páginas, resumen ejecutivo delante y preguntas frecuentes detrás.`,
  },
  "communication-strategy": {
    title: "Estrategia de comunicación de un cambio",
    desc: "Para líderes que necesitan comunicar un cambio o una decisión difícil",
    outcome: "Un mensaje central, unas preguntas frecuentes con 10 preguntas, un calendario de comunicación, textos por canal, un plan para las resistencias y un circuito de feedback.",
    est_time: "Media jornada",
    inputs: ["cambio/decisión/novedad", "público", "describe", "motivo", "a quién afecta y cómo"],
    prompt: `"Necesito comunicar [cambio/decisión/novedad] a [público].

Contexto:
- Qué cambia: [describe]
- Por qué: [motivo]
- Impacto: [a quién afecta y cómo]
- Plazo: [cuándo]
- Preocupaciones: [qué va a preocupar a la gente]

Ayúdame a:
1. Formular el mensaje central
2. Crear unas preguntas frecuentes (10 preguntas)
3. Diseñar un calendario de comunicación
4. Escribir para distintos canales (correo, reunión, documento)
5. Planificar cómo gestionar el feedback y la resistencia
6. Crear un circuito de feedback"`,
    sample_output: `**Mensaje central** (1 frase)
> "Vamos a trasladar [proceso] a [nueva herramienta] en las próximas 8 semanas para [resultado], y vamos a mantener [lo que les importa] exactamente como está."

**Preguntas frecuentes (3 de 10, como ejemplo)**
- P: ¿Por qué ahora? R: [motivo concreto + señal]
- P: ¿Qué cambia para mí? R: [impacto el primer día, la primera semana]
- P: ¿Y si no estoy de acuerdo? R: [camino exacto + cuándo]

**Calendario**
- Semana 0: reunión previa con los responsables
- Semana 1: anuncio en la reunión general + documento de preguntas frecuentes
- Semana 2: reuniones individuales sobre las principales preocupaciones
- Semana 4: encuesta rápida a mitad de camino
- Semana 8: retrospectiva

**Circuito de feedback:** formulario anónimo + horas abiertas de consulta cada dos semanas; aplica un cambio visible en respuesta.`,
  },
  "product-launch-announcement": {
    title: "Anuncio de lanzamiento de producto",
    desc: "Para equipos de producto y marketing que anuncian funcionalidades o productos nuevos",
    outcome: "Un anuncio de lanzamiento en el formato elegido, que empieza por los beneficios y no por las funcionalidades.",
    est_time: "20 min",
    inputs: ["producto/funcionalidad que se lanza", "fecha de lanzamiento", "3 beneficios principales para el usuario", "prueba o credibilidad", "llamada a la acción y canal"],
    prompt: `Escribe un anuncio de lanzamiento de producto para [canal: nota de prensa / correo a usuarios / hilo de publicaciones en redes sociales].

Producto/funcionalidad: [lo que lanzas]
Fecha de lanzamiento: [fecha u "hoy"]
3 beneficios principales para los usuarios: [no funcionalidades: lo que los usuarios pueden hacer ahora y antes no]
Prueba o credibilidad: [resultados de usuarios de la beta, premios, alianzas]
Llamada a la acción: [qué quieres que hagan: probar, registrarse, saber más]

Formato: [elige uno de los canales de arriba]
Tono: [entusiasta pero realista / formal / cercano]`,
    sample_output: `**Correo a usuarios — lanzamiento del asistente de agenda con IA**

Asunto: Pediste menos conflictos en tu agenda. Aquí tienes la respuesta.

Desde hoy, tu agenda se organiza sola.

Cada vez que marcas una reunión como "importante", el asistente aprende tus patrones y protege el tiempo que la rodea, para que los bloques de trabajo concentrado dejen de desaparecer por peticiones de última hora.

En la beta, 1200 usuarios recuperaron de media 6 horas a la semana.

**Novedades:**
✓ Pausas inteligentes: bloques de 15 minutos para respirar, añadidos automáticamente tras reuniones seguidas
✓ Detección del modo concentración: tu estado se actualiza solo
✓ Nota de salud de la agenda: mira cómo será tu semana antes de que llegue

[Actívalo en Ajustes → Sincronizar agenda]`,
  },
  "customer-case-study-from-raw-interview-notes": {
    title: "Caso de éxito a partir de notas de una entrevista con un cliente",
    desc: "Para equipos de marketing y de éxito del cliente que convierten logros en material de ventas",
    outcome: "Un caso de éxito pulido y creíble, con un titular que empieza por el resultado y un recuadro con las métricas clave.",
    est_time: "30 min",
    inputs: ["nombre del cliente, sector, tamaño", "el reto que tenían antes", "solución utilizada", "resultados y métricas concretas", "cita del cliente"],
    prompt: `Convierte estas notas de una entrevista con un cliente en un caso de éxito bien acabado.

Cliente: [nombre de la empresa, sector, tamaño]
Reto (antes): [qué problema tenían]
Solución: [qué usaron / hicieron]
Resultados: [métricas y resultados concretos]
Cita del cliente: [cita textual o paráfrasis]

Formato:
- Titular que empiece por el resultado (p. ej., "Cómo [Empresa] redujo X un Y%")
- 3 secciones: Reto / Solución / Resultados
- Cita destacada en el centro
- De 300 a 400 palabras
- Recuadro lateral: 3 métricas clave en negrita

Tono: creíble y concreto, sin exageraciones de marketing. Usa solo cifras que aparezcan en las notas.`,
    sample_output: `**Cómo Red Horizonte Salud redujo un 43% las ausencias de pacientes**

**El reto**
La red de 12 clínicas de Horizonte Salud perdía 2,1 millones de euros al año por citas a las que los pacientes no acudían. Su sistema de recordatorios —un único SMS enviado 24 horas antes— no funcionaba con pacientes de horarios complicados o con barreras de idioma.

**La solución**
Horizonte implantó un sistema de recordatorios con IA que envía mensajes personalizados por varios canales, en el idioma preferido de cada paciente y en el momento en que cada perfil suele responder mejor.

**Los resultados**
En 90 días, la tasa de ausencias bajó del 22% al 12,5%: una reducción del 43%. Las citas recuperadas generaron 890 000 € de ingresos adicionales solo en el primer trimestre. Las horas del personal dedicadas a llamar para recordar citas cayeron un 70%.

"Lo probamos todo: llamadas, SMS, hasta postales", explica la directora de operaciones, Priya Nair. "La diferencia fue personalizar a escala. Los pacientes vinieron porque el recordatorio parecía hecho para ellos."

| Métrica | Resultado |
|---|---|
| Reducción de ausencias | 43% |
| Ingresos adicionales en el T1 | 890 000 € |
| Tiempo del personal ahorrado | 70% |

*Ejemplo ilustrativo: empresa y cifras ficticias.*`,
  },
  "meeting-effectiveness": {
    title: "Reuniones más productivas",
    desc: "Para quien se pasa la semana en reuniones que no llevan a nada",
    outcome: "Una lista de comprobación de calidad de reuniones, plantillas de orden del día por tipo, un método para tomar notas, un registro de decisiones y un plan de seguimiento automatizado.",
    est_time: "Media jornada",
    inputs: ["X"],
    prompt: `"Asisto a [X] reuniones a la semana y siento que son improductivas.

Ayúdame a crear:
1. Una lista de criterios para las reuniones
2. Plantillas de orden del día por tipo de reunión
3. Un método para tomar notas
4. Una plantilla de registro de decisiones
5. Un seguimiento automatizado

Céntrate en reducir el tiempo y mejorar los resultados."`,
    sample_output: `**Lista de calidad (antes de enviar la convocatoria)**
- [ ] ¿Hay una única decisión o entregable? Si no, no la convoques.
- [ ] ¿Están las personas adecuadas? Como máximo 6.
- [ ] ¿El material previo está adjunto y se ha leído?

**Tipos de orden del día**
- Decisión (30 min): contexto, opciones, decisión, responsable
- Sesión de trabajo (60 min): objetivo, trabajo, cierre
- Seguimiento (15 min): primero por escrito; reuníos solo si hay un bloqueo

**Columnas del registro de decisiones:** Fecha · Decisión · Responsable · Motivo · Coste de dar marcha atrás.`,
  },
  "competitor-profile": {
    title: "Perfil de un competidor",
    desc: "Para quien necesita conocer a fondo a un competidor concreto",
    outcome: "Un dosier completo: visión general de la empresa, cartera, precios, posicionamiento, fortalezas y debilidades, movimientos recientes, finanzas y nivel de amenaza.",
    est_time: "Media jornada",
    inputs: ["empresa competidora"],
    prompt: `"Crea un perfil detallado de [empresa competidora].

Incluye:
1. Visión general de la empresa (tamaño, historia, propiedad)
2. Cartera de productos/servicios
3. Estrategia de precios
4. Posición en el mercado
5. Fortalezas y debilidades
6. Movimientos estratégicos recientes
7. Salud financiera (si cotiza)
8. Nivel de amenaza para nosotros

Dale formato de dosier de inteligencia. Indica la fuente de cada dato y marca lo que no puedas confirmar."`,
    sample_output: `**Visión general** — Fundada en 2017. ~620 empleados. Participada por capital riesgo (Serie D, última valoración en 2024). Sede en Austin, ingeniería en Cracovia.

**Cartera:** un producto principal y tres productos adyacentes (analítica, auditoría, cumplimiento normativo).

**Precios:** US$ 99 / US$ 249 / Enterprise (a consultar). Prueba de 14 días, sin tarjeta.

**Fortalezas:** amplitud de integraciones, canal de partners.
**Debilidades:** ritmo de producto (~6 versiones al año), poca capacidad en ciencia de datos.

**Movimientos recientes:** adquirió un equipo de ML de 12 personas (T2), lanzó un plan gratuito (T3).

**Nivel de amenaza:** ALTO en pymes, BAJO en grandes empresas.`,
  },
  "competitive-analysis": {
    title: "Análisis competitivo",
    desc: "Para quien necesita presentar a la dirección la posición de la empresa frente a la competencia",
    outcome: "Un DAFO, una comparación de precios, un método para estimar la cuota de mercado y tres escenarios estratégicos con pros y contras, en formato de memorando para la dirección.",
    est_time: "Media jornada",
    inputs: ["mercado", "categoría de producto", "describe", "enumera", "si los hay"],
    prompt: `"Necesito analizar nuestra posición competitiva en [mercado] para [categoría de producto].

Datos disponibles:
- Nuestros datos de ventas: [describe]
- Información pública de los competidores: [enumera]
- Informes de mercado: [si los hay]

Crea:
1. Un marco de análisis DAFO
2. Una comparación de precios con la competencia
3. Un método para estimar la cuota de mercado
4. 3 escenarios estratégicos con pros y contras

Entrégalo como un análisis estructurado para la dirección."`,
    sample_output: `**DAFO (vosotros × los 3 principales)**
| | Fortalezas | Debilidades |
|---|---|---|
| Vosotros | Profundidad del producto, NPS 62 | Salida al mercado lenta, sin precio para pymes |
| Competidor A | Marca, canal | Experiencia de uso sobrecargada |
| Competidor B | Precio, rapidez | Pocas funciones para grandes empresas |

**Franja de precios:** US$ 49–199/mes. Estáis en US$ 129: gama media-alta.

**Escenarios**
1. Mantener la posición y reforzar grandes cuentas: defendible, crecimiento lento.
2. Lanzar un plan para pymes a US$ 39: triplica el mercado accesible, con riesgo de canibalización.
3. Comprar el Competidor B: canal inmediato, coste alto, ~6 meses para cerrar.`,
  },
  "deep-dive-report": {
    title: "Informe de mercado en profundidad",
    desc: "Para quien necesita un análisis de mercado completo para decidir una inversión o una entrada",
    outcome: "Un análisis de mercado completo: resumen ejecutivo, estructura, perfiles de los 5 principales competidores, tendencias, oportunidades, riesgos y recomendaciones.",
    est_time: "De media jornada a 1 día",
    inputs: ["sector", "finalidad"],
    prompt: `"Necesito un análisis de mercado exhaustivo de [sector] para [finalidad].

Áreas de enfoque:
- Tamaño y previsión del mercado
- Panorama competitivo
- Segmentos de clientes
- Tendencias tecnológicas
- Entorno regulatorio
- Barreras de entrada

Crea:
1. Resumen ejecutivo
2. Análisis de la estructura del mercado
3. Perfiles de los competidores (los 5 principales)
4. Análisis de tendencias
5. Evaluación de oportunidades
6. Factores de riesgo
7. Recomendaciones

Entrégalo como un informe profesional, indicando la fuente y la fecha de cada cifra."`,
    sample_output: `**Resumen ejecutivo**
- Mercado: US$ 12 400 millones, con un crecimiento anual del 11%
- Los 3 mayores controlan el 54%; larga cola de más de 200 empresas
- El cambio decisivo es del software horizontal a la IA vertical; el presupuesto seguirá al flujo de trabajo, no a la herramienta

**Perfiles de competidores** (ejemplo de uno)
> **Actor A** — Fundado en 2014, ~US$ 320 millones de ingresos recurrentes anuales. Fortalezas: marca + canal. Debilidades: modelo de datos antiguo, lento en IA. Movimientos: fichó a un director comercial procedente de Snowflake, abrió oficina en Londres. Amenaza para nosotros: media; van 18 meses por detrás en IA, pero tienen la base de clientes.

**Recomendación:** centrar la estrategia comercial en grandes cuentas de tres sectores verticales donde la diferencia de madurez en IA es mayor.`,
  },
};
