import { GUIDES, type Guide } from "./guidesData";
import { BUILD_LOCALE } from "./constants";
import type { Locale } from "./i18n";
import { GUIDES_PT } from "./guides-pt";
import { GUIDES_ES } from "./guides-es";

/**
 * Translated text for one guide. Everything else (slug, colour, level, links)
 * comes from the English source in guidesData.ts, so a translation can never
 * drift structurally: sections must match the source one to one, or the guide
 * falls back to English and says so.
 */
export interface GuideText {
  title: string;
  tagline: string;
  estimatedRead?: string;
  sections: { heading: string; body: string; tip?: string }[];
  /** Labels for relatedLinks, in the same order as the source. */
  relatedLabels?: string[];
}

export interface LocalGuide extends Guide {
  /** True when the text is in the edition's language. */
  translated: boolean;
  /** BCP 47 language of the text, for the lang attribute. */
  textLang: string;
}

const TRANSLATIONS: Partial<Record<Locale, Record<string, GuideText>>> = {
  pt: GUIDES_PT,
  es: GUIDES_ES,
};

const TEXT_LANG: Record<Locale, string> = { pt: "pt-BR", en: "en", es: "es" };

/** Why a translation was rejected, or null when it fits its source. */
export function translationProblem(source: Guide, text: GuideText): string | null {
  if (text.sections.length !== source.sections.length) {
    return `${source.slug}: ${text.sections.length} sections, source has ${source.sections.length}`;
  }
  for (let i = 0; i < source.sections.length; i += 1) {
    if (Boolean(source.sections[i].tip) !== Boolean(text.sections[i].tip)) {
      return `${source.slug}: section ${i + 1} tip present in only one language`;
    }
  }
  const links = source.relatedLinks?.length ?? 0;
  if (text.relatedLabels && text.relatedLabels.length !== links) {
    return `${source.slug}: ${text.relatedLabels.length} related labels, source has ${links}`;
  }
  return null;
}

export function localizeGuide(source: Guide, locale: Locale = BUILD_LOCALE): LocalGuide {
  if (locale === "en") return { ...source, translated: true, textLang: "en" };
  const text = TRANSLATIONS[locale]?.[source.slug];
  if (!text || translationProblem(source, text)) return { ...source, translated: false, textLang: "en" };
  return {
    ...source,
    title: text.title,
    tagline: text.tagline,
    estimatedRead: text.estimatedRead ?? source.estimatedRead,
    sections: text.sections,
    relatedLinks: source.relatedLinks?.map((link, i) => ({ ...link, label: text.relatedLabels?.[i] ?? link.label })),
    translated: true,
    textLang: TEXT_LANG[locale],
  };
}

/** The guides as this edition shows them. */
export const LOCAL_GUIDES: LocalGuide[] = GUIDES.map(guide => localizeGuide(guide));

export const GUIDE_UI = {
  pt: {
    reviewed: "Revisado em",
    levels: { beginner: "Iniciante", intermediate: "Intermediário", advanced: "Avançado" },
    sections: (n: number) => `${n} seções`,
    related: "Veja também",
    more: (level: string) => `Mais guias de nível ${level.toLowerCase()}`,
    home: "Início",
    guides: "Guias",
    titleSuffix: "Guia de IA | Praça IA",
    untranslated: "Este guia ainda não foi traduzido e aparece no original em inglês.",
    ogKicker: "Praça IA · Guia",
    listTitle: "Guias práticos de IA — Praça IA",
    listDescription: "Guias práticos para usar e construir com IA: agentes, RAG, escolha de modelo, fine-tuning, custos, segurança e playbooks por setor.",
    eyebrow: "Guias práticos",
    heading: "Guias e",
    headingEm: "playbooks.",
    lede: "Guias diretos e com opinião sobre como construir com IA: agentes, RAG, escolha de modelo, fine-tuning e redução de custos.",
    back: "Voltar para a Praça IA",
    footer: "Cada guia leva a prompts, conceitos, ferramentas e modelos relacionados da biblioteca.",
  },
  en: {
    reviewed: "Reviewed",
    levels: { beginner: "Beginner", intermediate: "Intermediate", advanced: "Advanced" },
    sections: (n: number) => `${n} sections`,
    related: "Related",
    more: (level: string) => `More ${level} guides`,
    home: "Home",
    guides: "Guides",
    titleSuffix: "AI Guide | Praça IA",
    untranslated: "",
    ogKicker: "Praça IA · Guide",
    listTitle: "AI Guides & Playbooks — Praça IA",
    listDescription: "Practical guides on building with AI: agents, RAG pipelines, model selection, fine-tuning, and cost optimization.",
    eyebrow: "Practical Guides",
    heading: "Guides &",
    headingEm: "playbooks.",
    lede: "Practical, opinionated guides on building with AI — agents, RAG pipelines, model selection, fine-tuning, and cost optimization.",
    back: "Back to Praça IA",
    footer: "Each guide links to related prompts, concepts, tools, and models already in the library.",
  },
  es: {
    reviewed: "Revisado el",
    levels: { beginner: "Principiante", intermediate: "Intermedio", advanced: "Avanzado" },
    sections: (n: number) => `${n} secciones`,
    related: "Ver también",
    more: (level: string) => `Más guías de nivel ${level.toLowerCase()}`,
    home: "Inicio",
    guides: "Guías",
    titleSuffix: "Guía de IA | Praça IA",
    untranslated: "Esta guía aún no está traducida y se muestra en su versión original en inglés.",
    ogKicker: "Praça IA · Guía",
    listTitle: "Guías prácticas de IA — Praça IA",
    listDescription: "Guías prácticas para usar y construir con IA: agentes, RAG, elección de modelo, fine-tuning, costos, seguridad y playbooks por sector.",
    eyebrow: "Guías prácticas",
    heading: "Guías y",
    headingEm: "playbooks.",
    lede: "Guías directas y con opinión sobre cómo construir con IA: agentes, RAG, elección de modelo, fine-tuning y reducción de costos.",
    back: "Volver a Praça IA",
    footer: "Cada guía enlaza con prompts, conceptos, herramientas y modelos relacionados de la biblioteca.",
  },
} as const;

export const GUIDE_COPY = GUIDE_UI[BUILD_LOCALE];
