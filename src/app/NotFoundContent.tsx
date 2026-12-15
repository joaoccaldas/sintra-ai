"use client";

import { useEffect, useState } from "react";
import { Search } from "lucide-react";
import { SITE_BASE, BUILD_LOCALE } from "@/lib/constants";
import type { Locale } from "@/lib/i18n";

const COPY = {
  pt: {
    title: "Esta página não existe (ou mudou de lugar).",
    body: "O link pode estar desatualizado ou com erro de digitação. Busque o que você procura ou siga por um destes caminhos.",
    search: "Buscar na Praça IA",
    links: [["/", "Início"], ["/news/", "Notícias de IA"], ["/learn/", "Aprender"], ["/library/", "Prompts"], ["/tools/", "Ferramentas"]],
  },
  en: {
    title: "This page doesn’t exist (or it moved).",
    body: "The link may be outdated or mistyped. Search for what you need, or pick one of these places to start.",
    search: "Search Praça IA",
    links: [["/", "Home"], ["/news/", "AI news"], ["/learn/", "Learn"], ["/library/", "Prompts"], ["/tools/", "Tools"]],
  },
  es: {
    title: "Esta página no existe (o cambió de lugar).",
    body: "El enlace puede estar desactualizado o mal escrito. Busca lo que necesitas o elige uno de estos caminos.",
    search: "Buscar en Praça IA",
    links: [["/", "Inicio"], ["/news/", "Noticias de IA"], ["/learn/", "Aprender"], ["/library/", "Prompts"], ["/tools/", "Herramientas"]],
  },
} as const;

/** GitHub Pages serves the root 404 for every missing URL, including /en/…
 * and /es/…, so the language and link prefix are read from the URL. */
export default function NotFoundContent() {
  const [locale, setLocale] = useState<Locale>(BUILD_LOCALE);
  useEffect(() => {
    const rest = window.location.pathname.slice(SITE_BASE.length);
    if (rest.startsWith("/en/") || rest === "/en") setLocale("en");
    else if (rest.startsWith("/es/") || rest === "/es") setLocale("es");
  }, []);
  const c = COPY[locale];
  const prefix = SITE_BASE + (locale === "pt" ? "" : `/${locale}`);

  return (
    <div className="relative z-10 max-w-[640px] mx-auto px-6 pt-24 pb-32 text-center" lang={locale === "pt" ? "pt-BR" : locale}>
      <p className="font-mono text-[12px] tracking-[0.2em] uppercase text-violet-bright mb-5">404</p>
      <h1 className="font-serif font-light text-[clamp(32px,6vw,52px)] leading-[1.08] tracking-[-0.02em] text-fg-1 mb-5">{c.title}</h1>
      <p className="font-sans text-[16px] text-fg-3 leading-[1.6] mb-8">{c.body}</p>
      <button
        type="button"
        onClick={() => window.dispatchEvent(new Event("praca:open-search"))}
        className="inline-flex items-center gap-2 h-12 px-6 mb-8 rounded-full bg-violet text-fg-on-violet font-medium hover:opacity-90 transition-opacity"
      >
        <Search size={18} aria-hidden="true" /> {c.search}
      </button>
      <div className="flex flex-wrap gap-2.5 justify-center">
        {c.links.map(([href, label]) => (
          <a
            key={href}
            href={`${prefix}${href}`}
            className="font-mono text-[12px] tracking-[0.04em] px-4 py-2.5 rounded-full border border-violet/30 text-violet-bright bg-violet/[0.06] hover:bg-violet/[0.14] transition-colors"
          >
            {label}
          </a>
        ))}
      </div>
    </div>
  );
}
