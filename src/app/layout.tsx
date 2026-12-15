import type { Metadata, Viewport } from "next";
import { BASE_PATH, EDITION_URL, BUILD_LOCALE, HTML_LANG, OG_LOCALE } from "@/lib/constants";
import "./font-fallback.css";
import "./globals.css";
import "./hardening.css";
import "./ond-brand.css";
import { LanguageProvider } from "@/context/LanguageContext";
import { SavedPromptsProvider } from "@/context/SavedPromptsContext";
import { ThemeProvider } from "@/context/ThemeContext";
import { SidebarProvider } from "@/context/SidebarContext";
import SidebarNav from "@/components/SidebarNav";
import ScrollProgress from "@/components/ScrollProgress";
import ServiceWorkerRegister from "@/components/ServiceWorkerRegister";
import MotionProvider from "@/components/MotionProvider";
import { USE_CASES_COUNT } from "@/lib/useCasesCount.generated";
import { jsonLdHtml } from "@/lib/jsonLd";

const SITE_URL = EDITION_URL;

// Beta: no network font requests during compilation. See font-fallback.css
// and docs/RELEASE_20261024_INTEGRATION_AND_FONT_ADR.md for exact asset plan.

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "dark light",
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0e1216" },
    { media: "(prefers-color-scheme: light)", color: "#f4efe7" },
  ],
};


const SITE_COPY = {
  pt: {
    title: "Praça IA — Notícias, aprendizado e IA na prática para o Brasil",
    description: (n: number) => `IA no Brasil primeiro, notícias do mundo com fontes, trilhas de aprendizado e ${n} exemplos de aplicação no trabalho e no dia a dia.`,
    ogTitle: "Praça IA, by ond.ai | Entenda a IA. Coloque em prática.",
    ogDescription: "Brasil primeiro, depois o mundo. Notícias com fontes e aplicações práticas de inteligência artificial para aprender fazendo.",
    ogAlt: "Praça IA, by ond.ai. Entenda a IA. Coloque em prática.",
    twTitle: "Praça IA | Inteligência que vira ação",
    twDescription: "Notícias de inteligência artificial e casos reais para aprender fazendo.",
    siteDescription: "Radar brasileiro de inteligência artificial, notícias globais com fontes e aprendizado prático.",
  },
  en: {
    title: "Praça IA — AI news, learning and practical AI from Brazil",
    description: (n: number) => `Brazil-first AI: sourced world news, learning paths and ${n} practical examples for work and everyday life.`,
    ogTitle: "Praça IA, by ond.ai | Understand AI. Put it to work.",
    ogDescription: "Brazil first, then the world. Sourced AI news and practical applications to learn by doing.",
    ogAlt: "Praça IA, by ond.ai. Understand AI. Put it to work.",
    twTitle: "Praça IA | Intelligence that becomes action",
    twDescription: "AI news and real examples to learn by doing.",
    siteDescription: "Brazilian AI radar, sourced global news and practical learning.",
  },
  es: {
    title: "Praça IA — Noticias, aprendizaje e IA práctica desde Brasil",
    description: (n: number) => `IA desde Brasil: noticias del mundo con fuentes, rutas de aprendizaje y ${n} ejemplos prácticos para el trabajo y el día a día.`,
    ogTitle: "Praça IA, by ond.ai | Entiende la IA. Ponla en práctica.",
    ogDescription: "Primero Brasil, después el mundo. Noticias con fuentes y aplicaciones prácticas de IA para aprender haciendo.",
    ogAlt: "Praça IA, by ond.ai. Entiende la IA. Ponla en práctica.",
    twTitle: "Praça IA | Inteligencia que se vuelve acción",
    twDescription: "Noticias de inteligencia artificial y casos reales para aprender haciendo.",
    siteDescription: "Radar brasileño de inteligencia artificial, noticias globales con fuentes y aprendizaje práctico.",
  },
} as const;
const C = SITE_COPY[BUILD_LOCALE];

export const metadata: Metadata = {
  // Preview copies must not compete with canonical GitHub Pages content.
  ...(process.env.SINTRA_PREVIEW_BASE_PATH
    ? { robots: { index: false, follow: false } }
    : {}),
  metadataBase: new URL("https://joaoccaldas.github.io"),
  applicationName: "Praça IA",
  // Temporary preview paths must not be installable as the live PWA.
  manifest: process.env.SINTRA_PREVIEW_BASE_PATH ? undefined : `${BASE_PATH}/manifest.json`,
  title: C.title,
  description: C.description(USE_CASES_COUNT),
  keywords: [
    "inteligência artificial no Brasil",
    "notícias de IA",
    "aprender inteligência artificial",
    "IA na prática",
    "casos de uso IA",
    "IA para trabalho",
    "comunidade de inteligência artificial",
    "prompts em português",
    "AI news Brazil",
  ],
  openGraph: {
    title: C.ogTitle,
    description: C.ogDescription,
    url: SITE_URL,
    locale: OG_LOCALE[BUILD_LOCALE],
    alternateLocale: (["pt", "en", "es"] as const).filter((l) => l !== BUILD_LOCALE).map((l) => OG_LOCALE[l]),
    siteName: "Praça IA",
    type: "website",
    images: [{
      url: `${SITE_URL}/opengraph-image`,
      width: 1200,
      height: 630,
      alt: C.ogAlt,
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: C.twTitle,
    description: C.twDescription,
    images: [`${SITE_URL}/opengraph-image`],
  },
  alternates: {
    types: {
      "application/rss+xml": `${SITE_URL}/feed.xml`,
    },
  },
};

const siteJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "Praça IA",
      url: SITE_URL,
      logo: `${SITE_URL}/sintra-mark.svg`,
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Praça IA",
      description: C.siteDescription,
      publisher: { "@id": `${SITE_URL}/#organization` },
      inLanguage: [HTML_LANG[BUILD_LOCALE]],
    },
  ],
};

const themeBootScript = `
(function () {
  try {
    var allowed = ["dark", "light", "forest", "ocean"];
    var saved = localStorage.getItem("sintra-theme");
    var theme = allowed.indexOf(saved) >= 0
      ? saved
      : "light";
    document.documentElement.dataset.theme = theme;
  } catch (_) {}
})();`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang={HTML_LANG[BUILD_LOCALE]}
      suppressHydrationWarning

    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBootScript }} />
        <link rel="preconnect" href="https://plausible.io" />
        <script
          defer
          data-domain="joaoccaldas.github.io"
          src="https://plausible.io/js/script.js"
        />
        <link rel="icon" href={`${BASE_PATH}/favicon.ico`} sizes="any" />
        <link rel="icon" type="image/svg+xml" href={`${BASE_PATH}/sintra-mark.svg`} />
        <link rel="apple-touch-icon" href={`${BASE_PATH}/apple-touch-icon.png`} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLdHtml(siteJsonLd) }}
        />
      </head>
      <body className="antialiased">
        <ThemeProvider>
          <SidebarProvider>
            <LanguageProvider>
              <SavedPromptsProvider>
                <MotionProvider>
                  <ServiceWorkerRegister />
                  <ScrollProgress />
                  <SidebarNav />
                  <div className="sidebar-content-shift">{children}</div>
                </MotionProvider>
              </SavedPromptsProvider>
            </LanguageProvider>
          </SidebarProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
