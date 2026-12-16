/**
 * Publisher feed endpoints checked by hand on 2026-12-15 (each returned valid RSS
 * that day). NOT a claim that their articles are
 * independently checked by Praça IA. RSS access/rights must be monitored.
 *
 * Journalism from Brazil may report global events: coverageRegion identifies
 * the publisher, while brazilImpact is inferred conservatively from the title.
 */
export const BRAZIL_SOURCES = Object.freeze([
  {
    id: "canaltech",
    name: "Canaltech",
    feedUrl: "https://canaltech.com.br/rss/",
    publisherHost: "canaltech.com.br",
    coverageRegion: "BR",
    language: "pt-BR",
    kind: "press",
  },
  {
    id: "agencia-brasil",
    name: "Agência Brasil",
    feedUrl: "https://agenciabrasil.ebc.com.br/rss/ultimasnoticias/feed.xml",
    publisherHost: "agenciabrasil.ebc.com.br",
    coverageRegion: "BR",
    language: "pt-BR",
    kind: "public-service",
  },
  {
    id: "folha",
    name: "Folha de S.Paulo",
    feedUrl: "https://feeds.folha.uol.com.br/tec/rss091.xml",
    publisherHost: "folha.uol.com.br",
    unwrapAfter: "*",
    coverageRegion: "BR",
    language: "pt-BR",
    kind: "press",
  },
  {
    id: "g1",
    name: "g1 Tecnologia",
    feedUrl: "https://g1.globo.com/rss/g1/tecnologia/",
    publisherHost: "g1.globo.com",
    coverageRegion: "BR",
    language: "pt-BR",
    kind: "press",
  },
  {
    id: "estadao",
    name: "Estadão Link",
    feedUrl: "https://www.estadao.com.br/arc/outboundfeeds/feeds/rss/sections/link/",
    publisherHost: "estadao.com.br",
    coverageRegion: "BR",
    language: "pt-BR",
    kind: "press",
  },
  {
    id: "tecmundo",
    name: "Tecmundo",
    feedUrl: "https://rss.tecmundo.com.br/feed",
    publisherHost: "tecmundo.com.br",
    extraHosts: ["estadao.com.br"],
    coverageRegion: "BR",
    language: "pt-BR",
    kind: "press",
  },
  {
    id: "tecnoblog",
    name: "Tecnoblog",
    feedUrl: "https://tecnoblog.net/feed/",
    publisherHost: "tecnoblog.net",
    coverageRegion: "BR",
    language: "pt-BR",
    kind: "press",
  },
  {
    id: "olhar-digital",
    name: "Olhar Digital",
    feedUrl: "https://olhardigital.com.br/feed/",
    publisherHost: "olhardigital.com.br",
    coverageRegion: "BR",
    language: "pt-BR",
    kind: "press",
  },
  {
    id: "mit-tr-brasil",
    name: "MIT Technology Review Brasil",
    feedUrl: "https://mittechreview.com.br/feed/",
    publisherHost: "mittechreview.com.br",
    coverageRegion: "BR",
    language: "pt-BR",
    kind: "press",
  },
  {
    id: "exame",
    name: "Exame",
    feedUrl: "https://exame.com/feed/",
    publisherHost: "exame.com",
    coverageRegion: "BR",
    language: "pt-BR",
    kind: "press",
  },
  {
    id: "nucleo",
    name: "Núcleo Jornalismo",
    feedUrl: "https://nucleo.jor.br/rss/",
    publisherHost: "nucleo.jor.br",
    coverageRegion: "BR",
    language: "pt-BR",
    kind: "press",
    focus: "policy",
  },
  {
    id: "mobile-time",
    name: "Mobile Time",
    feedUrl: "https://www.mobiletime.com.br/feed/",
    publisherHost: "mobiletime.com.br",
    coverageRegion: "BR",
    language: "pt-BR",
    kind: "press",
    focus: "business",
  },
  {
    id: "baguete",
    name: "Baguete",
    feedUrl: "https://www.baguete.com.br/rss/noticias/feed",
    publisherHost: "baguete.com.br",
    coverageRegion: "BR",
    language: "pt-BR",
    kind: "press",
    focus: "business",
  },
  {
    id: "telesintese",
    name: "Tele.Síntese",
    feedUrl: "https://telesintese.com.br/feed/",
    publisherHost: "telesintese.com.br",
    coverageRegion: "BR",
    language: "pt-BR",
    kind: "press",
    focus: "policy",
  },
  {
    id: "camara",
    name: "Agência Câmara",
    feedUrl: "https://www.camara.leg.br/noticias/rss/ultimas-noticias",
    publisherHost: "camara.leg.br",
    coverageRegion: "BR",
    language: "pt-BR",
    kind: "public-service",
    focus: "policy",
  },
]);

// Require substantive AI terms in headlines, not arbitrary stories containing
// the letters "ia" inside Portuguese words like "história".
const AI_TITLE = /(?:\bIA\b|intelig[eê]ncia artificial|chatgpt|openai|\bclaude\b|\bgemini\b|machine learning|aprendizado de m[aá]quina|deep learning|\bLLMs?\b|agentes? (?:de )?IA|modelos? de linguagem|rede neural|algoritmo generativo|\bNvidia\b.*(?:IA|intelig[eê]ncia artificial))/iu;
const BRAZIL_IMPACT = /\b(?:Brasil|brasileir[oa]s?|Brasília|governo federal|congresso nacional|senado|câmara dos deputados|STF|MEC|SUS|BNDES|Anatel|Pix|LGPD|Cetic|São Paulo|Rio de Janeiro|Bahia)\b/iu;
export const titleIsAiNews = title => typeof title === "string" && AI_TITLE.test(title);
export const titleHasBrazilImpact = title => typeof title === "string" && BRAZIL_IMPACT.test(title);
