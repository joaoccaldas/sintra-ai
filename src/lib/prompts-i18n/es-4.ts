import type { PromptText } from "../promptsI18n";

export const ES_4: Record<string, PromptText> = {
  "ai-powered-spreadsheet-analysis": {
    title: "Análisis de hojas de cálculo con IA",
    desc: "Para analistas que empiezan a usar IA en su trabajo con hojas de cálculo",
    outcome: "Un análisis estructurado con tendencias, anomalías, estadísticas resumen, tres conclusiones y gráficos recomendados, listo para compartir.",
    est_time: "1 hora",
    inputs: ["describe los datos", "contexto del sector/negocio", "Excel/Google Sheets"],
    prompt: `"Tengo una hoja de cálculo con [describe los datos]. Necesito analizarla con IA.

Ayúdame a:
1. Identificar tendencias y patrones
2. Destacar anomalías o valores atípicos
3. Crear estadísticas resumen
4. Generar 3 conclusiones clave
5. Sugerir visualizaciones

Contexto de los datos: [contexto del sector/negocio]
Formato: [Excel/Google Sheets]

Entrégalo como un análisis estructurado que pueda compartir."`,
    sample_output: `**Tendencias**
- Los ingresos de la región Norte crecieron un 18% interanual, 9 puntos por delante de las demás regiones
- El 4.º trimestre sigue concentrando el 38% de las ventas anuales (frente al 34% hace tres años)

**Anomalías**
- Dos artículos (#A23, #A41) muestran +200% de volumen pero ingresos planos: ¿problema de precio?
- Margen bruto negativo en tres productos gancho en marzo

**Estadísticas resumen:** pedido medio de US$ 187, mediana de US$ 124, percentil 90 de US$ 412. Cola larga dominada por clientes corporativos.

**Visualizaciones sugeridas:** cascada de ingresos interanuales por región; dispersión de volumen × precio para el conjunto de artículos.`,
  },
  "natural-language-excel-updates": {
    title: "Actualiza Excel con lenguaje natural",
    desc: "Para analistas de FP&A que hacen actualizaciones trimestrales",
    outcome: "Los datos reales más recientes en la pestaña indicada, encabezados cambiados de E (estimado) a R (real), comentario de variaciones en la propia hoja y un registro de fuentes.",
    est_time: "5–10 min",
    inputs: ["NOMBRE DE LA PESTAÑA", "tipo de dato", "fuente de datos", "nombre", "pestaña concreta"],
    prompt: `"Actualiza la pestaña de la hoja llamada @[NOMBRE DE LA PESTAÑA] con los datos más recientes de [tipo de dato] usando [fuente de datos].

Ejemplo: 'Actualiza la pestaña llamada @Balance - Trim con los últimos resultados publicados y los comentarios de la llamada con inversores usando S&P Global'

Contexto:
- Libro: [nombre]
- Pestaña: [pestaña concreta]
- Fuente de datos: [S&P Global/Bloomberg/interna]
- Periodo: [T1/T2/etc.]

Por favor:
1. Trae los datos reales más recientes y sustituye las estimaciones
2. Actualiza los encabezados de las columnas (E → R, de real)
3. Añade un comentario de variaciones
4. Confirma que los controles = OK
5. Registra las fuentes de datos"`,
    sample_output: `**Actualizaciones en @Balance - T3**
- Los datos reales del T3 sustituyeron las estimaciones en las columnas C:F (fuente: S&P Capital IQ, extraído el 12/05/2026 09:14 UTC)
- Encabezados: "T3 E" → "T3 R"
- Nueva fila: comentario de variaciones
- Todos los controles OK ✓

**Comentario de variaciones insertado**
> Caja US$ 28 millones por encima de lo estimado, gracias a la mejora del capital circulante (periodo medio de cobro ↓ 4 días). Deuda a largo plazo sin cambios. Fondo de comercio recalculado por la adquisición de X.

**Registro de fuentes:** añadido en la pestaña \`_meta\`; incluye URL, hora de extracción y campos modificados.`,
  },
  "build-any-power-bi-chart-with-a-natural-language-prompt": {
    title: "Crea cualquier gráfico de Power BI con un prompt en lenguaje natural",
    desc: "Para usuarios de Power BI que quieren saltarse la configuración manual y usar Copilot para generar objetos visuales al instante",
    outcome: "Un prompt listo para pegar en Copilot, el tipo de objeto visual adecuado y por qué, una medida DAX inicial y dos consejos de formato.",
    est_time: "15 min",
    inputs: ["tipo de gráfico, p. ej. cascada / líneas / dispersión / anillo", "nombre de la tabla de hechos y columnas relevantes", "nombre de la tabla de fechas", "métrica clave, p. ej. Ingresos, Unidades vendidas", "dimensión de desglose, p. ej. Región, Producto, Mes", "describe la historia que quieres contar"],
    prompt: `"Quiero crear un gráfico de [tipo de gráfico, p. ej. cascada / líneas / dispersión / anillo] en Power BI.

Mis datos incluyen:
- Tabla de hechos: [nombre de la tabla + columnas relevantes]
- Tabla de fechas: [nombre de la tabla]
- Métrica clave: [p. ej. Ingresos, Unidades vendidas, Margen bruto]
- Dimensión de desglose: [p. ej. Región, Producto, Mes]

Quiero mostrar: [describe la historia, p. ej. 'cómo han cambiado los ingresos frente al año anterior, mes a mes']

Dame:
1. El prompt exacto para pegar en Copilot de Power BI y crear el gráfico
2. Qué tipo de objeto visual elegir y por qué
3. Alguna medida DAX sencilla que necesite antes
4. Dos consejos de formato para dejarlo listo para presentar"`,
    sample_output: `**Prompt para pegar en Copilot:**
"Crea un gráfico de cascada que muestre la variación mensual de los Ingresos frente al año anterior. Usa la tabla [Ventas] con [Ingresos] y [Fecha].[Mes]. Resalta los meses positivos en verde azulado y los negativos en rojo."

**Tipo de objeto visual:** Cascada — el mejor para mostrar cómo la diferencia de cada mes construye la variación anual total.

**Medida DAX que crear antes:**
\`\`\`dax
Ingresos vs AA =
[Ingresos Totales]
  - CALCULATE([Ingresos Totales], SAMEPERIODLASTYEAR('Fecha'[Fecha]))
\`\`\`

**Consejos de formato:**
- Activa las etiquetas de datos para mostrar la diferencia exacta en cada barra
- Fija el eje Y en cero para que las ganancias y las pérdidas sean comparables a simple vista`,
  },
  "quick-insights-from-spreadsheets": {
    title: "Conclusiones rápidas a partir de hojas de cálculo",
    desc: "Para analistas principiantes, conjuntos de datos pequeños y resúmenes rápidos",
    outcome: "Una lectura en lenguaje sencillo de las tres tendencias principales, tres especificaciones de gráficos para montar en Excel y dos preguntas de seguimiento para el negocio.",
    est_time: "1 hora",
    inputs: ["describe: p. ej., ventas mensuales de 12 meses", "pega o describe"],
    prompt: `"Tengo una hoja de cálculo con [describe: p. ej., ventas mensuales de 12 meses].
Ayúdame a:
1. Identificar las 3 tendencias principales
2. Crear 3 gráficos sencillos para mi responsable
3. Explicar en lenguaje sencillo cualquier patrón inusual
4. Sugerir 2 preguntas que debería investigar más

Datos: [pega o describe]"`,
    sample_output: `**3 tendencias principales**
1. Los ingresos crecieron un 14% interanual, acelerándose en el 3.er trimestre (+22% frente a +9% en el 1.º)
2. La región Centro superó a la Sur por primera vez en 18 meses
3. Los meses de promoción (marzo, septiembre) generaron el 31% de los ingresos anuales

**Gráficos que montar**
- Líneas: ingresos mensuales × año anterior (12 + 12 puntos)
- Barras apiladas: ingresos por región en cada trimestre
- Dispersión: gasto en promoción × ingresos incrementales

**Patrón inusual:** la caída del 7% en agosto rompe el patrón estacional. Vale la pena preguntar a operaciones.

**Investigar**
- ¿La caída de agosto fue por falta de stock o por demanda real?
- ¿La aceleración de la región Centro se mantiene sin el efecto del tipo de cambio?`,
  },
  "automated-commentary-writing": {
    title: "Redacción automática de comentarios financieros",
    desc: "Para analistas de FP&A que pasan horas escribiendo comentarios",
    outcome: "Un bloque de resumen ejecutivo, textos para cada línea de la cuenta de resultados, lenguaje profesional, alertas destacadas y sugerencias de gráficos.",
    est_time: "1 hora",
    inputs: ["informe/comité"],
    prompt: `"Necesito escribir el comentario financiero mensual para [informe/comité].

Datos disponibles:
- Resumen de la cuenta de resultados
- Indicadores clave (ingresos, margen, gastos operativos)
- Variación frente al presupuesto y al año anterior
- Hechos destacados del negocio

Por favor:
1. Redacta el resumen ejecutivo (3 o 4 viñetas)
2. Escribe el texto de cada sección
3. Usa un lenguaje profesional pero conciso
4. Destaca las señales de alerta
5. Sugiere gráficos/tablas que incluir"`,
    sample_output: `**Resumen ejecutivo**
- Ingresos de US$ 42,1 millones, +6,2% interanual, en línea con el presupuesto
- Margen bruto del 68,1%, +120 p. b. frente al año anterior: las subidas de precio se mantienen
- Gastos operativos US$ 0,4 millones por debajo de lo previsto; retraso en las contrataciones de I+D
- Resultado operativo de US$ 12,6 millones; efecto cambiario negativo de US$ 0,3 millones absorbido

**Texto sobre los ingresos**
> Los ingresos por suscripciones crecieron un 9% interanual, compensando la caída del 4% en servicios. Los ingresos recurrentes de clientes nuevos subieron un 14%, pero la expansión de la base se moderó al 11% (frente al 16% del trimestre anterior), en línea con la desaceleración observada en los competidores.

**Señal de alerta:** las contrataciones por debajo del plan en I+D ponen en riesgo el calendario de producto del 1.er trimestre.`,
  },
  "ai-assisted-variance-analysis": {
    title: "Análisis de variaciones con IA",
    desc: "Para analistas de FP&A principiantes y apoyo al cierre de mes",
    outcome: "Las cinco variaciones principales con una explicación de un párrafo, la clasificación de cada una como \"requiere acción\" o \"ruido\" y un correo listo para el responsable.",
    est_time: "1 hora",
    inputs: ["importe o archivo", "enumera", "para comparar"],
    prompt: `"Acabo de cerrar el mes y tengo que explicar a mi responsable las variaciones entre presupuesto y real.

Datos:
- Presupuesto: [importe o archivo]
- Real: [importe o archivo]
- Categorías clave: [enumera]
- Mes anterior: [para comparar]

Ayúdame a:
1. Identificar las 5 variaciones principales (positivas y negativas)
2. Escribir 2 o 3 frases de explicación para cada una
3. Señalar cuáles requieren acción y cuáles son ruido
4. Redactar el correo/actualización para mi responsable
5. Sugerir preguntas de seguimiento para las áreas"`,
    sample_output: `**5 variaciones principales (octubre × presupuesto)**
| Cuenta | Var. | Causa |
|---|---|---|
| Ingresos por suscripciones | +US$ 340 000 | Renovaciones adelantadas, tratar como desfase temporal |
| Infraestructura en la nube | +US$ 190 000 | Pico de uso por una función nueva — investigar |
| Viajes | −US$ 60 000 | Presupuesto de eventos sin usar — señalar en la reprevisión |
| Retribución en acciones | +US$ 110 000 | Nuevas contrataciones — ya provisionado, ruido |
| Alojamiento | +US$ 45 000 | Exceso de tráfico de salida — revisar la arquitectura |

**Acción × ruido:** las filas 2 y 5 necesitan seguimiento; el resto es ruido de calendario/provisión.

**Correo al responsable:** redactado, ~120 palabras, listo para copiar.`,
  },
  "monthly-flash-report-builder": {
    title: "Generador de informe flash mensual",
    desc: "Para controllers y equipos de FP&A que necesitan dar una señal rápida del mes antes del cierre completo",
    outcome: "Un flash de una página el 3.er día hábil: cuenta de resultados resumida, indicadores, variaciones frente al plan y viñetas de comentario.",
    est_time: "20 min",
    inputs: ["cuenta de resultados preliminar × plan", "indicadores", "público"],
    prompt: `Eres experto en informes de FP&A. Prepara mi informe flash mensual.

Pega las cifras preliminares: [ingresos, margen bruto, gastos operativos, EBITDA × plan/año anterior]
Indicadores: [de 3 a 6 métricas operativas]
Público: [CEO / comité de dirección]

Por favor:
1. Un formato de flash de una página (secciones + orden) que se lea en 2 minutos
2. Viñetas de variaciones redactadas automáticamente: qué, cuánto, por qué (a partir de los datos dados)
3. Reglas de semáforo (umbrales de verde/ámbar/rojo)
4. Qué dejar fuera antes del cierre completo (y decirlo en el informe)
5. Una lista repetible del 3.er día hábil para producirlo cada mes`,
    sample_output: "",
  },
  "audit-pbc-list-generator": {
    title: "Generador de lista de documentos para la auditoría (PBC)",
    desc: "Para controllers que coordinan el trabajo de campo de la auditoría externa",
    outcome: "Una lista completa de documentos que preparar para la auditoría, con responsables y fechas, y orientaciones sobre la calidad de la evidencia.",
    est_time: "25 min",
    inputs: ["tamaño y sistemas", "alcance", "fechas del trabajo de campo"],
    prompt: `Eres coordinador de preparación de auditorías. Prepara nuestra lista PBC (documentos preparados por el cliente).

Empresa: [tamaño y sistemas; primera auditoría o recurrente]
Alcance: [áreas de los estados financieros, grupo/entidades]
Calendario: [fechas del trabajo de campo]

Por favor:
1. La lista PBC por área (tesorería, cuentas por cobrar, cuentas por pagar, nóminas, ingresos, inmovilizado, patrimonio, impuestos...)
2. Para cada elemento: formato esperado, puesto responsable y fecha límite calculada hacia atrás desde el trabajo de campo
3. Notas sobre la calidad de la evidencia (qué hace que un anexo esté "listo para auditoría")
4. Los 10 elementos que más retrasan las auditorías — señala los nuestros
5. Una tabla de control para gestionar la recogida`,
    sample_output: "",
  },
  "page-layout-help": {
    title: "Ayuda con el diseño de una página",
    desc: "Para quien necesita diseñar una pantalla, un formulario o un panel sin ser diseñador",
    outcome: "Una maquetación sugerida, una paleta de colores, la lista de lo imprescindible, los errores más comunes que evitar y herramientas gratuitas recomendadas.",
    est_time: "1 hora",
    inputs: ["panel/formulario/página", "finalidad", "quién", "enumera"],
    prompt: `"Necesito diseñar un(a) [panel/formulario/página] para [finalidad].

Usuarios: [quién]
Acciones clave: [enumera]

Por favor:
1. Sugiere una maquetación
2. Recomienda una paleta de colores
3. Enumera los elementos imprescindibles
4. Señala los errores comunes
5. Sugiere herramientas (gratuitas o baratas)"`,
    sample_output: `**Maquetación (panel, pensado primero para escritorio)**
- Arriba: título de la página + fila de filtros generales (1 fila)
- Barra lateral izquierda: navegación (plegable)
- Zona principal: franja de 3 indicadores → bloque de 2 gráficos → tabla → pie

**Paleta de colores**
- Fondo: casi negro (#0E1120)
- Superficies: gris azulado oscuro (#161A2C)
- Acción principal: violeta (#9F8CFF)
- Positivo / negativo / neutro: cian / rosa / pergamino

**Errores comunes:** demasiados colores, gráficos recargados, sin espacio en blanco, poco contraste en las etiquetas.

**Herramientas (gratuitas):** Figma, Penpot, Excalidraw.`,
  },
  "social-media-post": {
    title: "Publicaciones para redes sociales",
    desc: "Para quien necesita mantener activas sus redes sin pasarse el día escribiendo",
    outcome: "Diez borradores de publicaciones adaptados a cada red, hashtags sugeridos, dirección para las imágenes y un calendario de publicación.",
    est_time: "1 hora",
    inputs: ["X", "tema", "LinkedIn/Instagram/X", "profesional/informal/divertido", "describe"],
    prompt: `"Necesito crear [X] publicaciones para redes sociales sobre [tema].

Red: [LinkedIn/Instagram/X]
Tono: [profesional/informal/divertido]
Público: [describe]

Por favor:
1. Redacta [X] publicaciones
2. Sugiere hashtags
3. Recomienda imágenes/gráficos
4. Crea un calendario de publicación"`,
    sample_output: `**LinkedIn — Publicación 1 (educativa)**
> Tres cosas que he dejado de hacer como [puesto] este año:
> 1. Ir a reuniones de seguimiento sin orden del día
> 2. Responder "preguntas rápidas" por mensaje privado
> 3. Ofrecerme para tareas que no son mías
> ¿Y tú, qué has dejado de hacer? ↓

**LinkedIn — Publicación 2 (opinión)** [...]

**Hashtags:** #GestionDeProducto #Emprendimiento (de 3 a 5 como máximo, nunca en la primera línea)

**Calendario:** martes 9:00 educativa, jueves 12:00 opinión, sábado 10:00 historia. Reaprovéchala en X el mismo día y en carrusel de Instagram el fin de semana.`,
  },
};
