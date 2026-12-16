"use client";

import { ArrowUpRight, Globe2, MapPin, Newspaper } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { BRAZIL_FEED, BRAZIL_NEWS_SIGNALS, brazilSnapshotIsFresh } from "@/lib/brNewsData";
import { BASE_PATH } from "@/lib/constants";
import styles from "./BrazilRadar.module.css";

/** Publisher RSS signals, with Brazil-first attention and explicit limitations. */
export default function BrazilRadar() {
  const { locale } = useLanguage();
  const pt = locale === "pt";
  const es = locale === "es";
  const featured = BRAZIL_NEWS_SIGNALS.slice(0, 3);
  const actualBrazil = featured.filter(item => item.brazilImpact).length;
  const fresh = brazilSnapshotIsFresh();

  return (
    <section id="radar-brasil" className={styles.section} aria-labelledby="br-radar-heading">
      <div className={styles.shell}>
        <header className={styles.header}>
          <div className={styles.heading}>
            <span className={styles.kicker}><MapPin size={14} aria-hidden="true" />{(pt ? "PRIMEIRO: BRASIL" : es ? "PRIMERO: BRASIL" : "BRAZIL FIRST")}</span>
            <h2 id="br-radar-heading">{(pt ? "IA no Brasil, sem ruído." : es ? "IA en Brasil, sin ruido." : "AI through a Brazilian lens.")}</h2>
            <p>{pt
              ? "Destaques da imprensa brasileira sobre IA, inclusive notícias globais. Fontes originais sempre visíveis."
              : es ? "Lo que la prensa brasileña publica sobre IA, incluidas noticias globales. Las fuentes originales siempre a la vista."
              : "AI coverage from Brazilian publishers, including world events. Original sources remain visible."}</p>
          </div>
          <div className={styles.actions}>
            <a href={`${BASE_PATH}/brasil/`} className={styles.global}>
              <MapPin size={16} aria-hidden="true" />
              {(pt ? `Radar completo (${BRAZIL_NEWS_SIGNALS.length})` : es ? `Radar completo (${BRAZIL_NEWS_SIGNALS.length})` : `Full radar (${BRAZIL_NEWS_SIGNALS.length})`)}
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
            <a href={`${BASE_PATH}/news/`} className={styles.global}>
              <Globe2 size={16} aria-hidden="true" />
              {(pt ? "Depois: mundo" : es ? "Después: el mundo" : "Then: world")}
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        </header>

        {featured.length ? (
          <div className={styles.grid}>
            {featured.map((item, index) => (
              <a className={styles.story} key={item.id} href={item.url} rel="noopener noreferrer" target="_blank">
                <span className={styles.storyTop}>
                  <span className={styles.index}>{String(index + 1).padStart(2, "0")}</span>
                  <span className={styles.source}>{item.source}</span>
                  {item.brazilImpact && <span className={styles.brazilMark}>{(pt ? "Brasil no título" : es ? "Brasil en el titular" : "Brazil in headline")}</span>}
                  <ArrowUpRight className={styles.external} size={17} aria-hidden="true" />
                </span>
                <strong lang="pt-BR">{item.title}</strong>
                {item.providerExcerpt && <span lang="pt-BR" className={styles.excerpt}>{item.providerExcerpt}</span>}
                <span className={styles.date}>
                  {new Intl.DateTimeFormat((pt ? "pt-BR" : es ? "es" : "en-US"), { day: "numeric", month: "short", timeZone: "UTC" }).format(new Date(item.publishedAt))}
                </span>
              </a>
            ))}
          </div>
        ) : (
          <div className={styles.empty}>
            <Newspaper size={20} aria-hidden="true"/>
            <p>{pt
              ? "Os feeds brasileiros não trouxeram manchetes elegíveis sobre IA. Não inventamos notícias para preencher a página."
              : es ? "Las fuentes brasileñas no trajeron titulares de IA elegibles. No inventamos noticias para llenar la página."
              : "The Brazilian radar has no eligible AI headlines from available feeds. We don't invent stories to fill the screen."}</p>
            <a href={`${BASE_PATH}/news/`}>{(pt ? "Explorar o radar mundial" : es ? "Explorar el radar mundial" : "Browse world news")} <ArrowUpRight size={15} aria-hidden="true"/></a>
          </div>
        )}
        <footer className={styles.sourceNote}>
          <span>{(pt ? "SINAIS DE FONTES EXTERNAS · NÃO REVISADOS PELA REDAÇÃO" : es ? "SEÑALES DE FUENTES EXTERNAS · NO REVISADAS POR LA REDACCIÓN" : "PUBLISHER SIGNALS · NOT EDITORIALLY VERIFIED")}</span>
          <span>{pt ? (fresh ? "Atualização recente" : "Fonte desatualizada ou indisponível") : es ? (fresh ? "Actualizado recientemente" : "Fuente desactualizada o no disponible") : (fresh ? "Recently refreshed" : "Stale or unavailable source")}</span>
          {actualBrazil > 0 && <span>{(pt ? "Brasil mencionado no título" : es ? "Brasil mencionado en el titular" : "Brazil mentioned in headline")}</span>}
        </footer>
      </div>
    </section>
  );
}
