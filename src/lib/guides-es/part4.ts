import type { GuideText } from "../guidesI18n";

export const PART4: Record<string, GuideText> = {
  "legal-ai-playbook": {
    title: "Manual de IA para el área legal",
    tagline: "Revisión de contratos, investigación jurídica y cumplimiento, con las salvedades que los abogados deben conocer.",
    sections: [
      {
        heading: "Dónde ayuda realmente la IA en el área legal",
        body: "La IA aporta valor real en el área legal en: primera lectura de contratos (detectar cláusulas inusuales, señalar desviaciones respecto a las posiciones estándar), resumen de investigación jurídica (resumir jurisprudencia, identificar precedentes relevantes en un conjunto de documentos que tú aportas), redacción de documentos estándar (acuerdos de confidencialidad, contratos de trabajo, términos de servicio — con revisión) y extracción de datos estructurados de grandes volúmenes de documentos (due diligence, exhibición de pruebas). La IA no sustituye el criterio jurídico, no puede dar asesoramiento jurídico verificado y no es fiable en las particularidades de cada jurisdicción sin apoyarse en fuentes oficiales y actualizadas.",
        tip: "El enfoque más seguro: la IA se encarga de la lectura, la señalización y el primer borrador. Un abogado colegiado se encarga del criterio, el asesoramiento y la aprobación final.",
      },
      {
        heading: "Flujo de revisión de contratos",
        body: "Una buena revisión de contratos con IA sigue cuatro pasos: (1) Pega el contrato completo y pide un resumen ejecutivo de los términos principales — partes, ley aplicable, pago, plazo, derechos de rescisión. (2) Pide una alerta de riesgo cláusula por cláusula: \"Identifica las cláusulas que se apartan de la práctica de mercado o que favorecen mucho a la otra parte\". (3) Compara con tus posiciones estándar: pega las posiciones de tu manual y pregunta \"Para cada una de estas posiciones, ¿el contrato coincide, diverge o no dice nada?\". (4) Usa la IA para redactar los cambios propuestos para la negociación. Pide siempre a un abogado colegiado que revise el resultado antes de enviarlo a la otra parte.",
      },
      {
        heading: "Investigación jurídica con RAG",
        body: "La IA sola — sin recuperación de documentos — no es fiable para la investigación jurídica, porque puede inventar citas de sentencias y distorsionar lo que se resolvió. La arquitectura correcta: monta un pipeline de RAG sobre tus fuentes oficiales (PDF de jurisprudencia, normas y guías de los reguladores, precedentes del despacho) y haz las consultas sobre esos documentos. Así el modelo cita documentos reales en lugar de generar citas plausibles pero ficticias. Herramientas como Harvey, CoCounsel y Lexis+ AI siguen esta arquitectura. Para uso interno puedes reproducirla: genera embeddings de los precedentes y las guías regulatorias relevantes de tu despacho y haz preguntas concretas.",
      },
      {
        heading: "Cumplimiento y seguimiento regulatorio",
        body: "La IA es especialmente fuerte en el seguimiento de cambios regulatorios: monta un pipeline que recoja actualizaciones (normas del regulador de valores y del banco central, guías de la autoridad de protección de datos, nuevas leyes) por RSS o rastreo de sitios web, genera sus embeddings y emite alertas cuando algo nuevo toque las áreas de riesgo que definiste. Para rellenar cuestionarios de cumplimiento: pega el cuestionario junto con tus políticas y pide a la IA que redacte las respuestas citando las políticas. En la preparación de auditorías: la IA puede revisar grandes volúmenes de correos, contratos o registros y señalar lo que cumple criterios definidos, reduciendo la revisión manual de semanas a horas.",
      },
      {
        heading: "Las salvedades esenciales",
        body: "Ejercicio ilegal de la profesión: en la mayoría de las jurisdicciones, dar asesoramiento jurídico específico está reservado a abogados habilitados (colegiados o matriculados). El resultado de la IA no es un dictamen jurídico y nunca debe presentarse así a clientes o terceros sin revisión de un abogado. Confidencialidad: los grandes proveedores de IA tienen condiciones empresariales que impiden entrenar con los datos enviados, pero confírmalo para tu jurisdicción y tu apetito de riesgo antes de introducir detalles confidenciales de clientes (y cumple la ley de protección de datos aplicable). Las alucinaciones en el contexto jurídico son especialmente peligrosas: una cita inventada en un escrito puede acarrear sanciones. Verifica siempre las citas de forma independiente. Jurisdicción: las leyes varían enormemente entre países; una cláusula habitual en un país puede ser inaplicable en otro.",
        tip: "Antes de usar IA en trabajo jurídico de cara al cliente, obtén una opinión formal del responsable de ética y responsabilidad profesional de tu despacho.",
      },
    ],
    relatedLabels: ["Conceptos: RAG", "Conceptos: alucinación", "Conceptos: anclaje (grounding)", "Manual para reducir costes de IA"],
  },

  "healthcare-ai-playbook": {
    title: "Manual de IA para la salud",
    tagline: "Documentación clínica, investigación más rápida y comunicación con pacientes, con las salvaguardas necesarias.",
    sections: [
      {
        heading: "Aplicaciones de IA de alto valor en salud",
        body: "Las aplicaciones de IA en salud con mayor retorno y menor riesgo son las administrativas y de documentación: generar notas clínicas a partir de voz o transcripción, redactar informes de alta, escribir solicitudes de autorización previa a aseguradoras, comunicarse con pacientes (recordatorios de citas, indicaciones al alta) y resumir literatura científica. Son tareas con mucho lenguaje, que consumen mucho tiempo de los profesionales e implican menos riesgo que las decisiones de diagnóstico o tratamiento. La IA administrativa en salud reduce de forma constante entre un 30% y un 60% del tiempo de documentación, lo que se traduce directamente en más tiempo con el paciente.",
        tip: "La documentación ambiental — IA que escucha la consulta y genera un borrador de la nota clínica — es hoy la aplicación clínica de IA con mayor retorno.",
      },
      {
        heading: "Documentación clínica con IA",
        body: "Para generar notas en formato SOAP: graba o transcribe la consulta y usa el prompt: \"Eres especialista en documentación clínica. A partir de esta transcripción, genera una nota SOAP. Usa terminología clínica estándar. Marca con [INFERIDO] cualquier información que deduzcas (que no se dijo explícitamente)\". La marca [INFERIDO] es clave: muestra al profesional revisor dónde comprobar. Para informes de alta: aporta los hechos clínicos principales y pide un resumen estructurado con motivo de consulta, evolución durante el ingreso, diagnóstico al alta, medicación al alta e indicaciones de seguimiento. El médico responsable debe revisar y firmar siempre antes de que el texto entre en la historia clínica.",
      },
      {
        heading: "Literatura médica e investigación",
        body: "La IA es excelente para resumir literatura médica cuando se apoya en los artículos que tú le das. Un flujo eficaz: descarga los PDF relevantes, insértalos en el contexto (o monta un pipeline de RAG para uso continuo) y haz preguntas concretas: \"¿Qué dice la evidencia sobre la eficacia de X para Y en pacientes con la comorbilidad Z? Resume los principales estudios y sus limitaciones\". Sin apoyarse en los artículos reales, la IA produce resúmenes plausibles pero posiblemente imprecisos — peligroso para decisiones clínicas. En revisiones sistemáticas, la IA acelera mucho el cribado de resúmenes y la extracción de datos, pero no debe sustituir el proceso estructurado de revisión PRISMA.",
      },
      {
        heading: "Comunicación con pacientes",
        body: "La IA es muy eficaz para traducir el lenguaje clínico a una comunicación sencilla para el paciente. Flujo: escribe el resumen clínico en términos médicos estándar y pide a la IA que lo reescriba para un paciente con nivel de lectura básico, sin jerga, explicando los términos médicos inevitables. Para comunicar en otros idiomas: los modelos de frontera actuales (Claude, GPT, Gemini) traducen y adaptan culturalmente la comunicación con pacientes a más de 30 idiomas — valídalo con un hablante nativo cuando el tema sea delicado. Los materiales de educación sanitaria (explicaciones de enfermedades, preparación para procedimientos, cuidados tras el alta) son un uso de alto volumen y alto valor, en el que la calidad de la IA suele igualar o superar a los materiales institucionales habituales.",
      },
      {
        heading: "Requisitos regulatorios, de privacidad y de seguridad",
        body: "Leyes de protección de datos (RGPD en la UE, leyes nacionales en América Latina, HIPAA en EE. UU.): la mayoría de los grandes proveedores de IA ofrecen contratos de tratamiento de datos (DPA) y, en EE. UU., acuerdos BAA. Confirma que tu proveedor cumple los requisitos del sector sanitario antes de introducir cualquier dato que identifique a pacientes — los datos de salud son datos sensibles en casi todas las legislaciones. La IA nunca debe tener la última palabra en decisiones clínicas: es una herramienta de apoyo a la decisión. Las autoridades sanitarias (AEMPS en España, COFEPRIS en México, ANMAT en Argentina, FDA en EE. UU., marcado CE en la UE) tienen requisitos específicos para la IA usada en apoyo a la decisión clínica; las aplicaciones no administrativas suelen requerir autorización regulatoria. Límite absoluto: no uses productos de IA de consumo (ChatGPT gratuito, Claude.ai gratuito) con datos de pacientes — usa APIs empresariales con los contratos adecuados.",
        tip: "Para cualquier IA que toque datos de pacientes: consulta al delegado de protección de datos (DPO) y al área legal de tu institución antes de ponerla en marcha, no después.",
      },
    ],
    relatedLabels: ["Conceptos: anclaje (grounding)", "Conceptos: alucinación", "Conceptos: RAG", "¿Fine-tuning o prompt?"],
  },
};
