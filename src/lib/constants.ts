import type { Locale } from "./i18n";
// Lightweight constants, types, and helpers shared across the app that do
// NOT depend on the 8600+ line src/data/useCases.json dataset. Kept separate
// from data.ts so that components which only need e.g. BASE_PATH (like
// Header.tsx, rendered on every page) don't pull the full USE_CASES array
// into their bundle.

export function slugify(s: string): string {
  return s
    .toLowerCase()
    .normalize("NFD").replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export type Category =
  | "all"
  | "quick-wins"
  | "productivity"
  | "writing"
  | "research"
  | "finance"
  | "data-analytics"
  | "coding"
  | "creative-ai"
  | "game-advanced"
  | "security";

export type Difficulty =
  | "all"
  | "beginner"
  | "intermediate"
  | "advanced"
  | "expert";

export type OutputKind =
  | "analysis"
  | "code"
  | "visual"
  | "spec"
  | "templates"
  | "table"
  | "deck"
  | "plan";

export interface PromptInput {
  label: string;
}

export interface UseCase {
  id: number;
  slug: string;
  /** Language the text fields are written in (BCP 47), e.g. "en", "pt-BR", "es". */
  textLang?: string;
  title: string;
  desc: string;
  category: Exclude<Category, "all">;
  difficulty: Exclude<Difficulty, "all">;
  tags: string[];
  prompt: string;
  source?: string;
  dateAdded: string; // ISO "YYYY-MM-DD"

  // Enriched fields
  outcome: string;
  inputs: PromptInput[];
  tools: string[];
  est_time: string;
  output_kind: OutputKind;
  sample_output: string;
  best_llm: string;
  llm_reason: string;

  // Trust & context fields
  confidence?: "high" | "medium" | "low";
  region?: "global" | "brazil" | "latam" | "us" | "eu";
  last_verified?: string; // ISO "YYYY-MM-DD"

  // Cross-linking
  related_tools?: string[]; // tool IDs from toolsData.ts
}

export const DIFF_COLOR: Record<string, string> = {
  beginner: "#F26D6D",
  intermediate: "#F2C46D",
  advanced: "#8FE3D2",
  expert: "#9F8CFF",
};

/** Single source of truth for category accent colours — used by cards, modals, and the library browser. */
export const CAT_ACCENT: Record<string, string> = {
  "quick-wins":     "#9F8CFF",
  "productivity":   "#9F8CFF",
  "writing":        "#9F8CFF",
  "research":       "#9F8CFF",
  "finance":        "#9F8CFF",
  "data-analytics": "#9F8CFF",
  "coding":         "#9F8CFF",
  "creative-ai":    "#9F8CFF",
  "game-advanced":  "#9F8CFF",
  "security":       "#9F8CFF",
};

/** Single source of truth for all use-case search — used by global search and panel search. */
export function matchesUseCase(item: UseCase, query: string): boolean {
  const q = query.toLowerCase();
  return [
    item.title,
    item.desc,
    item.outcome,
    item.prompt,
    item.source ?? "",
    item.best_llm,
    item.llm_reason,
    ...item.tools,
    ...item.tags,
    ...item.inputs.map(i => i.label),
  ].some(v => v.toLowerCase().includes(q));
}

export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

/** Resolve raw editorial paths once, including links already carrying the Pages prefix. */
export function withBasePath(path: string, basePath = BASE_PATH): string {
  if (/^(?:https?:)?\/\//.test(path) || path.startsWith("#")) return path;
  if (basePath && (path === basePath || path.startsWith(`${basePath}/`))) return path;
  return `${basePath}${path}`;
}

// ── Language editions ─────────────────────────────────────────────────────
// The site is exported once per language (see scripts/build-all.mjs):
// pt-BR at the site root, English under /en and Spanish under /es. Each
// export sets NEXT_PUBLIC_LOCALE and a basePath that already contains the
// language prefix, so every `${BASE_PATH}/…` link stays inside its edition.

export const LOCALES = ["pt", "en", "es"] as const;
export const BUILD_LOCALE: Locale =
  (process.env.NEXT_PUBLIC_LOCALE as Locale) === "en" ? "en"
  : (process.env.NEXT_PUBLIC_LOCALE as Locale) === "es" ? "es"
  : "pt";
/** Site root shared by all editions (no language prefix). */
export const SITE_BASE = process.env.NEXT_PUBLIC_SITE_BASE ?? BASE_PATH;
export const LOCALE_PREFIX: Record<Locale, string> = { pt: "", en: "/en", es: "/es" };
export const HTML_LANG: Record<Locale, string> = { pt: "pt-BR", en: "en", es: "es" };
export const OG_LOCALE: Record<Locale, string> = { pt: "pt_BR", en: "en_US", es: "es_419" };

/** Same page in another edition, from a pathname of the current edition. */
export function editionPath(pathname: string, target: Locale): string {
  const here = SITE_BASE + LOCALE_PREFIX[BUILD_LOCALE];
  const rest = pathname.startsWith(here) ? pathname.slice(here.length) : "/";
  return SITE_BASE + LOCALE_PREFIX[target] + (rest || "/");
}

/** Public origin + path of the canonical site root and of this edition. */
export const SITE_ROOT_URL = "https://joaoccaldas.github.io/sintra-ai";
export const EDITION_URL = SITE_ROOT_URL + LOCALE_PREFIX[BUILD_LOCALE];
