import type { Metadata } from "next";
import { Scale } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { BASE_PATH, BUILD_LOCALE, EDITION_URL, HTML_LANG } from "@/lib/constants";
import { USE_CASES_COUNT } from "@/lib/useCasesCount.generated";
import { jsonLdHtml } from "@/lib/jsonLd";
import styles from "./regulation.module.css";

/*
 * PL 2338/2023 (Brazil) vs EU AI Act — editorial comparison.
 * EU side: consolidated Reg. (EU) 2024/1689 as amended by the Digital Omnibus
 * Reg. (EU) 2026/1744 (CELEX 02024R1689-20260727), read from the local statute
 * library (eu-act-mcp) on 2026-12-17: Art. 2, 5, 50, 99, 113 and the timeline.
 * Brazil side: the text approved by the Federal Senate on 10/12/2024; the
 * Câmara can still change it. Status from the Câmara's tramitação record,
 * checked 2026-12-17. Re-check both before every edit of this page.
 */

const CHECKED = "2026-12-17";
const FICHA = "https://www.camara.leg.br/proposicoesWeb/fichadetramitacao?idProposicao=2487262";
const SENADO = "https://www25.senado.leg.br/web/atividade/materias/-/materia/157233";
const EURLEX = "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:02024R1689-20260727";

type Row = [topic: string, br: string, eu: string];

const COPY = {
  pt: {
    title: "PL 2338 x AI Act europeu: o que muda para quem usa IA no Brasil | Praça IA",
    description: "Comparação lado a lado do Marco Legal da IA (PL 2338/2023) com o AI Act da União Europeia: situação, riscos, proibições, multas e prazos, com fontes.",
    kicker: "REGULAÇÃO",
    h1: "PL 2338 e o AI Act europeu, lado a lado",
    lede: "O Brasil ainda discute sua lei de IA; a Europa já aplica a dela por etapas. Esta página compara os dois textos e diz o que uma empresa brasileira pode fazer agora. Não é aconselhamento jurídico.",
    statusH: "Situação em 17/12/2026",
    status: [
      "PL 2338/2023: aprovado pelo Senado em 10/12/2024 e ainda em análise na Câmara. Em 16/12/2026 o Plenário aprovou regime de urgência e o relator, dep. Aguinaldo Ribeiro (PP-PB), apresentou parecer preliminar. Até esta revisão não havia votação do mérito. Se a Câmara alterar o texto, ele volta ao Senado antes da sanção.",
      "AI Act (UE): em vigor desde 1º/8/2024, com aplicação em etapas. Proibições valem desde 2/2/2025; as regras de transparência, desde 2/8/2026. O Digital Omnibus (Regulamento 2026/1744) adiou as regras de alto risco para 2/12/2027 e 2/8/2028.",
    ],
    statusLink: "Acompanhe a tramitação na Câmara",
    compareH: "Comparação",
    br: "Brasil — PL 2338 (texto do Senado)",
    eu: "União Europeia — AI Act",
    topic: "Tema",
    rows: [
      ["Situação", "Projeto de lei. Nada abaixo é obrigatório ainda, e o texto pode mudar na Câmara.", "Lei em vigor (Regulamento 2024/1689), já alterada pelo Regulamento 2026/1744."],
      ["Abordagem", "Por nível de risco: risco excessivo (proibido) e alto risco, com avaliação preliminar feita pelo próprio fornecedor.", "Por nível de risco: práticas proibidas, alto risco, obrigações de transparência e regras próprias para modelos de uso geral (GPAI)."],
      ["Proibições", "Entre outras: manipulação que cause dano, exploração de vulnerabilidades, pontuação social pelo poder público, geração de material de abuso sexual infantil, identificação biométrica à distância em tempo real em espaços públicos fora das exceções.", "Art. 5: manipulação, exploração de vulnerabilidades, pontuação social, previsão criminal só por perfil, coleta indiscriminada de imagens faciais, emoções no trabalho e na escola, biometria em tempo real com exceções. Desde 2/12/2026, também deepfakes íntimos sem consentimento e material de abuso infantil."],
      ["Alto risco", "Lista de usos como recrutamento, educação, serviços públicos essenciais, justiça, saúde e veículos autônomos. Exige avaliação de impacto algorítmico, documentação e supervisão humana.", "Anexo III (emprego, crédito e seguros, educação, biometria, infraestrutura crítica, justiça) e Anexo I (produtos regulados). Gestão da qualidade, registros, supervisão humana e registro na base da UE."],
      ["IA generativa e de uso geral", "Obrigações para sistemas de propósito geral e generativos, e um capítulo de direitos autorais: remuneração pelo uso de conteúdo protegido no treinamento e direito de o titular se opor.", "Arts. 51–56: documentação técnica, política de direitos autorais e resumo dos dados de treinamento; deveres extras para modelos de risco sistêmico. Valem desde 2/8/2025."],
      ["Transparência", "Direito de saber que se está interagindo com IA e de pedir explicação e revisão humana de decisões de alto risco.", "Art. 50: avisar quando a pessoa conversa com IA, marcar conteúdo sintético de forma legível por máquina, rotular deepfakes. Vale desde 2/8/2026."],
      ["Quem fiscaliza", "Sistema Nacional de Regulação e Governança de IA (SIA), coordenado pela ANPD, com as agências setoriais.", "Autoridades nacionais de cada país; o AI Office da Comissão Europeia fiscaliza os modelos de uso geral."],
      ["Multas", "Até R$ 50 milhões por infração ou até 2% do faturamento do grupo no Brasil, além de suspensão e outras sanções.", "Até € 35 milhões ou 7% do faturamento mundial (proibições); € 15 milhões ou 3% (demais obrigações); € 7,5 milhões ou 1% (informação falsa). Para PMEs vale o menor valor."],
      ["Alcance fora do território", "Aplica-se a quem desenvolve, fornece ou usa IA no Brasil.", "Art. 2: alcança empresas de fora da UE quando colocam IA no mercado europeu ou quando o resultado do sistema é usado na UE."],
      ["Prazos", "Só começam a contar depois da sanção; o texto do Senado prevê transição para a maior parte das regras.", "Proibições: 2/2/2025. GPAI: 2/8/2025. Transparência: 2/8/2026. Alto risco do Anexo III: 2/12/2027. Anexo I: 2/8/2028."],
    ] as Row[],
    doH: "O que fazer agora",
    do: [
      ["Faça um inventário.", "Liste onde a empresa usa IA, com qual fornecedor e para qual decisão. As duas leis começam por aí."],
      ["Marque o que seria alto risco.", "Recrutamento, crédito, saúde, educação e atendimento ao público aparecem nas duas listas. Esses usos pedem registro de decisões e revisão humana."],
      ["Avise quando houver IA.", "Chatbots e conteúdo gerado por IA já precisam de aviso na UE, e o PL vai na mesma linha. É barato fazer agora."],
      ["Se vende para a Europa, o AI Act já vale para você.", "Exportar software, atender clientes europeus ou ter resultados usados na UE coloca a empresa no alcance do Art. 2."],
      ["Lembre que a LGPD já se aplica.", "Dados pessoais usados em IA seguem a LGPD e a fiscalização da ANPD hoje, com ou sem o PL 2338."],
    ],
    sourcesH: "Fontes",
    sources: [
      [FICHA, "Câmara dos Deputados — ficha de tramitação do PL 2338/2023 (consultada em 17/12/2026)"],
      [SENADO, "Senado Federal — PL 2338/2023, texto aprovado em 10/12/2024"],
      [EURLEX, "EUR-Lex — AI Act consolidado (CELEX 02024R1689-20260727), com o Digital Omnibus 2026/1744"],
    ] as [string, string][],
    note: "Revisado em 17/12/2026. O PL 2338 está em votação na Câmara e esta página pode ficar desatualizada em dias; confira a ficha de tramitação. Texto informativo, não substitui orientação jurídica.",
  },
  en: {
    title: "Brazil's AI Bill (PL 2338) vs the EU AI Act | Praça IA",
    description: "Side-by-side comparison of Brazil's AI framework bill (PL 2338/2023) and the EU AI Act: status, risk tiers, bans, fines and deadlines, with sources.",
    kicker: "REGULATION",
    h1: "Brazil's PL 2338 and the EU AI Act, side by side",
    lede: "Brazil is still debating its AI law; the EU is already applying its own in stages. This page compares the two texts and says what a company working in Brazil can do now. Not legal advice.",
    statusH: "Status on 17 Dec 2026",
    status: [
      "PL 2338/2023: passed by the Senate on 10 Dec 2024 and still under review in the Chamber of Deputies. On 16 Dec 2026 the floor approved urgency and the rapporteur, Deputy Aguinaldo Ribeiro (PP-PB), filed a preliminary report. At the time of this review there had been no vote on the merits. If the Chamber amends the text, it goes back to the Senate before it can be signed.",
      "EU AI Act: in force since 1 Aug 2024 and applying in stages. Bans apply since 2 Feb 2025; transparency rules since 2 Aug 2026. The Digital Omnibus (Regulation 2026/1744) pushed high-risk rules to 2 Dec 2027 and 2 Aug 2028.",
    ],
    statusLink: "Follow the bill in the Chamber",
    compareH: "Comparison",
    br: "Brazil — PL 2338 (Senate text)",
    eu: "European Union — AI Act",
    topic: "Topic",
    rows: [
      ["Status", "A bill. Nothing below is binding yet, and the Chamber may change the text.", "Law in force (Regulation 2024/1689), already amended by Regulation 2026/1744."],
      ["Approach", "Risk-based: excessive risk (banned) and high risk, with a preliminary self-assessment by the provider.", "Risk-based: prohibited practices, high risk, transparency duties, and separate rules for general-purpose AI (GPAI) models."],
      ["Bans", "Among others: harmful manipulation, exploiting vulnerabilities, social scoring by public authorities, generating child sexual abuse material, real-time remote biometric identification in public spaces outside the exceptions.", "Art. 5: manipulation, exploiting vulnerabilities, social scoring, crime prediction from profiling alone, untargeted facial scraping, emotion recognition at work and school, real-time biometrics with exceptions. Since 2 Dec 2026, also non-consensual intimate deepfakes and child abuse material."],
      ["High risk", "A list of uses such as hiring, education, essential public services, justice, health and autonomous vehicles. Requires an algorithmic impact assessment, documentation and human oversight.", "Annex III (employment, credit and insurance, education, biometrics, critical infrastructure, justice) and Annex I (regulated products). Quality management, logging, human oversight and EU database registration."],
      ["Generative and general-purpose AI", "Duties for general-purpose and generative systems, plus a copyright chapter: payment for protected content used in training and a right for rightsholders to opt out.", "Arts. 51–56: technical documentation, copyright policy and a training-data summary; extra duties for systemic-risk models. Apply since 2 Aug 2025."],
      ["Transparency", "A right to know you are dealing with AI and to request an explanation and human review of high-risk decisions.", "Art. 50: tell people they are talking to AI, mark synthetic content in machine-readable form, label deepfakes. Applies since 2 Aug 2026."],
      ["Enforcer", "A national AI regulation and governance system (SIA) coordinated by the data protection authority ANPD, with sector regulators.", "National authorities in each member state; the Commission's AI Office supervises general-purpose models."],
      ["Fines", "Up to R$ 50 million per infringement or up to 2% of the group's revenue in Brazil, plus suspension and other sanctions.", "Up to €35M or 7% of worldwide turnover (bans); €15M or 3% (other duties); €7.5M or 1% (misleading information). For SMEs the lower amount applies."],
      ["Reach beyond borders", "Applies to anyone developing, supplying or using AI in Brazil.", "Art. 2: covers non-EU companies that place AI on the EU market or whose system output is used in the EU."],
      ["Deadlines", "Only start once the law is signed; the Senate text gives a transition period for most rules.", "Bans: 2 Feb 2025. GPAI: 2 Aug 2025. Transparency: 2 Aug 2026. Annex III high risk: 2 Dec 2027. Annex I: 2 Aug 2028."],
    ] as Row[],
    doH: "What to do now",
    do: [
      ["Take an inventory.", "List where the company uses AI, from which vendor and for which decision. Both laws start there."],
      ["Flag what would be high risk.", "Hiring, credit, health, education and customer service appear on both lists. Those uses call for decision logs and human review."],
      ["Disclose AI use.", "Chatbots and AI-generated content already need a notice in the EU, and the bill goes the same way. It is cheap to do now."],
      ["If you sell to Europe, the AI Act already applies to you.", "Exporting software, serving European customers or having outputs used in the EU brings a company within Art. 2."],
      ["Remember Brazil's LGPD already applies.", "Personal data used in AI is covered by the LGPD and ANPD oversight today, with or without PL 2338."],
    ],
    sourcesH: "Sources",
    sources: [
      [FICHA, "Chamber of Deputies — PL 2338/2023 legislative record (checked 17 Dec 2026)"],
      [SENADO, "Federal Senate — PL 2338/2023, text passed on 10 Dec 2024"],
      [EURLEX, "EUR-Lex — consolidated AI Act (CELEX 02024R1689-20260727), including the Digital Omnibus 2026/1744"],
    ] as [string, string][],
    note: "Reviewed 17 Dec 2026. PL 2338 is being voted on in the Chamber and this page may go out of date within days; check the legislative record. For information only, not legal advice.",
  },
  es: {
    title: "PL 2338 de Brasil frente a la Ley de IA europea | Praça IA",
    description: "Comparación del proyecto de ley de IA de Brasil (PL 2338/2023) con la Ley de IA de la Unión Europea: situación, riesgos, prohibiciones, multas y plazos, con fuentes.",
    kicker: "REGULACIÓN",
    h1: "El PL 2338 de Brasil y la Ley de IA europea, lado a lado",
    lede: "Brasil todavía debate su ley de IA; Europa ya aplica la suya por etapas. Esta página compara ambos textos y dice qué puede hacer ahora una empresa que opera en Brasil. No es asesoramiento jurídico.",
    statusH: "Situación al 17/12/2026",
    status: [
      "PL 2338/2023: aprobado por el Senado el 10/12/2024 y aún en análisis en la Cámara de Diputados. El 16/12/2026 el pleno aprobó el trámite de urgencia y el relator, diputado Aguinaldo Ribeiro (PP-PB), presentó un dictamen preliminar. Al cierre de esta revisión no había votación del fondo. Si la Cámara modifica el texto, vuelve al Senado antes de la sanción.",
      "Ley de IA (UE): en vigor desde el 1/8/2024, con aplicación por etapas. Las prohibiciones rigen desde el 2/2/2025; las reglas de transparencia, desde el 2/8/2026. El Digital Omnibus (Reglamento 2026/1744) aplazó las reglas de alto riesgo al 2/12/2027 y al 2/8/2028.",
    ],
    statusLink: "Sigue el trámite en la Cámara",
    compareH: "Comparación",
    br: "Brasil — PL 2338 (texto del Senado)",
    eu: "Unión Europea — Ley de IA",
    topic: "Tema",
    rows: [
      ["Situación", "Proyecto de ley. Nada de lo siguiente es obligatorio todavía, y la Cámara puede cambiar el texto.", "Ley en vigor (Reglamento 2024/1689), ya modificada por el Reglamento 2026/1744."],
      ["Enfoque", "Por nivel de riesgo: riesgo excesivo (prohibido) y alto riesgo, con una evaluación preliminar del propio proveedor.", "Por nivel de riesgo: prácticas prohibidas, alto riesgo, deberes de transparencia y reglas propias para modelos de uso general (GPAI)."],
      ["Prohibiciones", "Entre otras: manipulación que cause daño, explotación de vulnerabilidades, puntuación social por el poder público, generación de material de abuso sexual infantil, identificación biométrica remota en tiempo real en espacios públicos fuera de las excepciones.", "Art. 5: manipulación, explotación de vulnerabilidades, puntuación social, predicción delictiva solo por perfil, extracción masiva de imágenes faciales, reconocimiento de emociones en el trabajo y la escuela, biometría en tiempo real con excepciones. Desde el 2/12/2026, también deepfakes íntimos sin consentimiento y material de abuso infantil."],
      ["Alto riesgo", "Una lista de usos como selección de personal, educación, servicios públicos esenciales, justicia, salud y vehículos autónomos. Exige evaluación de impacto algorítmico, documentación y supervisión humana.", "Anexo III (empleo, crédito y seguros, educación, biometría, infraestructura crítica, justicia) y Anexo I (productos regulados). Gestión de calidad, registros, supervisión humana e inscripción en la base de datos de la UE."],
      ["IA generativa y de uso general", "Deberes para sistemas de propósito general y generativos, y un capítulo de derechos de autor: remuneración por el contenido protegido usado en el entrenamiento y derecho del titular a oponerse.", "Arts. 51–56: documentación técnica, política de derechos de autor y resumen de los datos de entrenamiento; deberes extra para modelos con riesgo sistémico. Rigen desde el 2/8/2025."],
      ["Transparencia", "Derecho a saber que se interactúa con una IA y a pedir explicación y revisión humana de decisiones de alto riesgo.", "Art. 50: avisar cuando alguien conversa con una IA, marcar el contenido sintético de forma legible por máquina, etiquetar los deepfakes. Rige desde el 2/8/2026."],
      ["Quién supervisa", "Un Sistema Nacional de Regulación y Gobernanza de IA (SIA), coordinado por la autoridad de protección de datos ANPD, con los reguladores sectoriales.", "Autoridades nacionales de cada país; la Oficina de IA de la Comisión Europea supervisa los modelos de uso general."],
      ["Multas", "Hasta R$ 50 millones por infracción o hasta el 2 % de la facturación del grupo en Brasil, además de suspensión y otras sanciones.", "Hasta 35 M€ o el 7 % de la facturación mundial (prohibiciones); 15 M€ o el 3 % (otros deberes); 7,5 M€ o el 1 % (información engañosa). Para pymes se aplica el importe menor."],
      ["Alcance fuera del territorio", "Se aplica a quien desarrolla, suministra o usa IA en Brasil.", "Art. 2: alcanza a empresas de fuera de la UE que comercializan IA en el mercado europeo o cuyos resultados se usan en la UE."],
      ["Plazos", "Solo empiezan a contar tras la sanción; el texto del Senado prevé una transición para la mayoría de las reglas.", "Prohibiciones: 2/2/2025. GPAI: 2/8/2025. Transparencia: 2/8/2026. Alto riesgo del Anexo III: 2/12/2027. Anexo I: 2/8/2028."],
    ] as Row[],
    doH: "Qué hacer ahora",
    do: [
      ["Haz un inventario.", "Anota dónde usa IA la empresa, con qué proveedor y para qué decisión. Ambas leyes empiezan por ahí."],
      ["Marca lo que sería de alto riesgo.", "Selección de personal, crédito, salud, educación y atención al cliente aparecen en ambas listas. Esos usos piden registro de decisiones y revisión humana."],
      ["Avisa cuando haya IA.", "Los chatbots y el contenido generado por IA ya necesitan aviso en la UE, y el proyecto brasileño va en la misma línea. Hacerlo ahora es barato."],
      ["Si vendes a Europa, la Ley de IA ya te aplica.", "Exportar software, atender clientes europeos o que tus resultados se usen en la UE te coloca dentro del Art. 2."],
      ["Recuerda que la LGPD brasileña ya se aplica.", "Los datos personales usados en IA están sujetos hoy a la LGPD y a la supervisión de la ANPD, con o sin el PL 2338."],
    ],
    sourcesH: "Fuentes",
    sources: [
      [FICHA, "Cámara de Diputados — expediente del PL 2338/2023 (consultado el 17/12/2026)"],
      [SENADO, "Senado Federal — PL 2338/2023, texto aprobado el 10/12/2024"],
      [EURLEX, "EUR-Lex — Ley de IA consolidada (CELEX 02024R1689-20260727), con el Digital Omnibus 2026/1744"],
    ] as [string, string][],
    note: "Revisado el 17/12/2026. El PL 2338 se está votando en la Cámara y esta página puede quedar desactualizada en días; consulta el expediente. Texto informativo, no sustituye el asesoramiento jurídico.",
  },
} as const;

const C = COPY[BUILD_LOCALE];
const LANG = HTML_LANG[BUILD_LOCALE];
const URL = `${EDITION_URL}/regulation/`;

export const metadata: Metadata = {
  title: C.title,
  description: C.description,
  openGraph: { title: C.title, description: C.description },
  alternates: { canonical: URL },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: C.h1,
  description: C.description,
  inLanguage: LANG,
  url: URL,
  dateModified: CHECKED,
  citation: C.sources.map(([href]) => href),
};

export default function RegulationPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml(jsonLd) }} />
      <Header total={USE_CASES_COUNT} />
      <main id="main-content" className={`pt-16 ${styles.page}`}>
        <article className={styles.shell}>
          <span className={styles.kicker}><Scale size={14} aria-hidden="true" />{C.kicker}</span>
          <h1>{C.h1}</h1>
          <p className={styles.lede}>{C.lede}</p>

          <section className={styles.status} aria-labelledby="status-h">
            <h2 id="status-h">{C.statusH}</h2>
            {C.status.map(p => <p key={p.slice(0, 24)}>{p}</p>)}
            <p><a href={FICHA} target="_blank" rel="noopener noreferrer">{C.statusLink} ↗</a></p>
          </section>

          <section className={styles.section} aria-labelledby="compare-h">
            <h2 id="compare-h">{C.compareH}</h2>
            <div className={styles.head} aria-hidden="true"><span>{C.topic}</span><span>{C.br}</span><span>{C.eu}</span></div>
            <div className={styles.rows}>
              {C.rows.map(([topic, br, eu]) => (
                <div className={styles.row} key={topic}>
                  <h3>{topic}</h3>
                  <div className={styles.cols}>
                    <div className={styles.cell}><span className={styles.label}>{C.br}</span><p>{br}</p></div>
                    <div className={styles.cell}><span className={styles.label}>{C.eu}</span><p>{eu}</p></div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className={styles.section} aria-labelledby="do-h">
            <h2 id="do-h">{C.doH}</h2>
            <ol className={styles.steps}>
              {C.do.map(([lead, rest]) => <li key={lead}><strong>{lead}</strong> {rest}</li>)}
            </ol>
          </section>

          <section className={styles.section} aria-labelledby="src-h">
            <h2 id="src-h">{C.sourcesH}</h2>
            <ul className={styles.sources}>
              {C.sources.map(([href, label]) => <li key={href}><a href={href} target="_blank" rel="noopener noreferrer">{label} ↗</a></li>)}
            </ul>
          </section>

          <p className={styles.note}>{C.note} <a href={`${BASE_PATH}/brasil/`}>Radar Brasil</a></p>
        </article>
      </main>
      <Footer />
    </>
  );
}
