import type { Metadata } from "next";
import { ArrowUpRight, MapPin } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { BRAZIL_FEED, BRAZIL_NEWS_SIGNALS } from "@/lib/brNewsData";
import { BASE_PATH, BUILD_LOCALE, EDITION_URL, HTML_LANG } from "@/lib/constants";
import { USE_CASES_COUNT } from "@/lib/useCasesCount.generated";
import { jsonLdHtml } from "@/lib/jsonLd";
import { USE_CASES } from "@/lib/data";
import { BRAZIL_SOURCES } from "../../../scripts/br-news-sources.mjs";
import styles from "./brasil.module.css";

const COPY = {
  pt: {
    count: "manchetes",
    prompts: (n: number) => `${n} prompts prontos para tarefas do Brasil: Pix, MEI, LGPD, ENEM, Reclame Aqui e mais`,
    title: "Radar Brasil — notícias de IA da imprensa brasileira | Praça IA",
    description: "As manchetes sobre inteligência artificial de jornais, revistas e agências do Brasil, num só lugar, com link para a fonte original.",
    kicker: "RADAR BRASIL",
    h1: "IA na imprensa brasileira",
    lede: "Manchetes sobre inteligência artificial de jornais, revistas e agências do Brasil. Cada item leva à matéria original; aqui guardamos só o título e um trecho.",
    brazil: "Brasil no título",
    sources: "Fontes acompanhadas",
    updated: "Atualizado em",
    notRun: "Ainda não atualizado",
    note: "Sinais de fontes externas, não revisados pela redação da Praça IA. O título e o trecho são do veículo; a seleção é automática, por palavras-chave de IA no título.",
    empty: "Nenhuma manchete elegível sobre IA nas fontes agora. Não inventamos notícias para preencher a página.",
    world: "Notícias do mundo",
    perSource: "No máximo 4 itens por veículo, para o radar não depender de uma só fonte.",
    regulation: "PL 2338 x AI Act europeu: o que muda para empresas no Brasil",
  },
  en: {
    count: "headlines",
    prompts: (n: number) => `${n} ready-made prompts for Brazilian tasks: Pix, MEI, LGPD, ENEM, Reclame Aqui and more (in Portuguese)`,
    title: "Brazil Radar — AI news from the Brazilian press | Praça IA",
    description: "AI headlines from Brazilian newspapers, magazines and news agencies in one place, each linking to the original story.",
    kicker: "BRAZIL RADAR",
    h1: "AI in the Brazilian press",
    lede: "AI headlines from Brazilian newspapers, magazines and agencies, in Portuguese. Each item links to the original story; we keep only the headline and a short excerpt.",
    brazil: "Brazil in headline",
    sources: "Sources we follow",
    updated: "Updated",
    notRun: "Not updated yet",
    note: "Publisher signals, not reviewed by Praça IA editors. Headline and excerpt belong to the publisher; selection is automatic, by AI keywords in the headline.",
    empty: "No eligible AI headlines from the sources right now. We don't invent stories to fill the page.",
    world: "World AI news",
    perSource: "At most 4 items per publisher, so no single source dominates.",
    regulation: "Brazil's AI bill (PL 2338) vs the EU AI Act: what changes for companies",
  },
  es: {
    count: "titulares",
    prompts: (n: number) => `${n} prompts listos para trámites de Brasil: Pix, MEI, LGPD, ENEM, Reclame Aqui y más (en portugués)`,
    title: "Radar Brasil — noticias de IA de la prensa brasileña | Praça IA",
    description: "Los titulares sobre inteligencia artificial de diarios, revistas y agencias de Brasil en un solo lugar, con enlace a la fuente original.",
    kicker: "RADAR BRASIL",
    h1: "La IA en la prensa brasileña",
    lede: "Titulares sobre inteligencia artificial de diarios, revistas y agencias de Brasil, en portugués. Cada nota lleva a la fuente original; aquí solo guardamos el titular y un extracto.",
    brazil: "Brasil en el titular",
    sources: "Fuentes que seguimos",
    updated: "Actualizado el",
    notRun: "Aún sin actualizar",
    note: "Señales de fuentes externas, no revisadas por la redacción de Praça IA. Titular y extracto pertenecen al medio; la selección es automática, por palabras clave de IA en el titular.",
    empty: "Ahora no hay titulares de IA elegibles en las fuentes. No inventamos noticias para llenar la página.",
    world: "Noticias del mundo",
    perSource: "Como máximo 4 notas por medio, para que ninguna fuente domine el radar.",
    regulation: "PL 2338 frente a la Ley de IA europea: qué cambia para las empresas",
  },
} as const;

const C = COPY[BUILD_LOCALE];
const BRAZIL_PROMPTS = USE_CASES.filter(useCase => useCase.region === "brazil").length;
const LANG = HTML_LANG[BUILD_LOCALE];

export const metadata: Metadata = {
  title: C.title,
  description: C.description,
  openGraph: { title: C.title, description: C.description },
  alternates: { canonical: `${EDITION_URL}/brasil/` },
};

const dayFormat = new Intl.DateTimeFormat(LANG, { weekday: "long", day: "numeric", month: "long", timeZone: "America/Sao_Paulo" });
const stampFormat = new Intl.DateTimeFormat(LANG, { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit", timeZone: "America/Sao_Paulo", timeZoneName: "short" });

function byDay() {
  const sorted = [...BRAZIL_NEWS_SIGNALS].sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt));
  const groups: { day: string; items: typeof sorted }[] = [];
  for (const item of sorted) {
    const day = dayFormat.format(new Date(item.publishedAt));
    const last = groups[groups.length - 1];
    if (last && last.day === day) last.items.push(item);
    else groups.push({ day, items: [item] });
  }
  return groups;
}

function jsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: C.h1,
    description: C.description,
    inLanguage: LANG,
    url: `${EDITION_URL}/brasil/`,
    mainEntity: {
      "@type": "ItemList",
      itemListElement: BRAZIL_NEWS_SIGNALS.map((item, i) => ({
        "@type": "ListItem",
        position: i + 1,
        url: item.url,
        name: item.title,
      })),
    },
  };
}

export default function BrasilRadarPage() {
  const groups = byDay();
  const generated = BRAZIL_FEED.generatedAt ? stampFormat.format(new Date(BRAZIL_FEED.generatedAt)) : null;
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml(jsonLd()) }} />
      <Header total={USE_CASES_COUNT} />
      <main id="main-content" className={`pt-16 ${styles.page}`}>
        <div className={styles.shell}>
          <header className={styles.header}>
            <span className={styles.kicker}><MapPin size={14} aria-hidden="true" />{C.kicker}</span>
            <h1>{C.h1}</h1>
            <p>{C.lede}</p>
            <p className={styles.meta}>
              {generated ? `${C.updated} ${generated}` : C.notRun} · {BRAZIL_NEWS_SIGNALS.length} {C.count} · <a href={`${BASE_PATH}/news/`}>{C.world} <ArrowUpRight size={13} aria-hidden="true" /></a>
            </p>
            <a className={styles.prompts} href={`${BASE_PATH}/topics/brazil/`}>
              {C.prompts(BRAZIL_PROMPTS)} <ArrowUpRight size={14} aria-hidden="true" />
            </a>
            <a className={styles.prompts} href={`${BASE_PATH}/regulation/`}>
              {C.regulation} <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </header>

          {groups.length ? groups.map(group => (
            <section key={group.day} className={styles.day} aria-label={group.day}>
              <h2>{group.day}</h2>
              <ul>
                {group.items.map(item => (
                  <li key={item.id}>
                    <a href={item.url} target="_blank" rel="noopener noreferrer" className={styles.item}>
                      <span className={styles.top}>
                        <span className={styles.source}>{item.source}</span>
                        {item.brazilImpact && <span className={styles.mark}>{C.brazil}</span>}
                        <ArrowUpRight className={styles.ext} size={16} aria-hidden="true" />
                      </span>
                      <strong lang="pt-BR">{item.title}</strong>
                      {item.providerExcerpt && <span lang="pt-BR" className={styles.excerpt}>{item.providerExcerpt}</span>}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )) : <p className={styles.empty}>{C.empty}</p>}

          <footer className={styles.footer}>
            <p>{C.note} {C.perSource}</p>
            <h2>{C.sources}</h2>
            <ul className={styles.sources}>
              {BRAZIL_SOURCES.map(source => {
                const health = BRAZIL_FEED.sourceHealth.find(row => row.source === source.id);
                return (
                  <li key={source.id} data-status={health?.status ?? "unknown"}>
                    <a href={`https://${source.publisherHost}/`} target="_blank" rel="noopener noreferrer">{source.name}</a>
                  </li>
                );
              })}
            </ul>
          </footer>
        </div>
      </main>
      <Footer />
    </>
  );
}
