import type { Locale } from "./i18n";
import { TOOLS_PT } from "./tools-i18n/pt";
import { TOOLS_ES } from "./tools-i18n/es";

/** Translated text for one tool, laid over the English record in toolsData.ts. */
export interface ToolText {
  tagline: string;
  description: string;
  highlight: string;
  priceNote: string;
}

export interface ToolSource extends ToolText { id: string }

/**
 * Official BCB PTAX selling rate used for the "≈ R$" hints on tool prices.
 * Source: Banco Central do Brasil closing bulletin of 16/12/2026 (R$ 5,7691).
 * Update the rate and the date together.
 */
export const USD_BRL = { rate: 5.7691, date: "16/12/2026" };

/**
 * Tools whose own interface offers Portuguese (Brazil). Compiled 2026-12-17 from
 * the products' published language lists as known to the editor; NOT re-checked
 * live. Keep it conservative: add a tool only after confirming its settings menu.
 * Shown as "Interface em português" in the PT edition.
 */
export const PT_INTERFACE = new Set([
  "chatgpt", "claude", "gemini", "copilot", "meta-ai", "perplexity", "canva-ai", "notion-ai", "notebooklm",
]);

const AMOUNT = /[$€]\s?\d[\d,]*(?:\.\d+)?/g;

/** Why a translation can't be trusted to match its source, or null if it can. */
export function toolTextProblem(source: ToolSource, text: ToolText): string | null {
  for (const k of ["tagline", "description", "highlight", "priceNote"] as const) {
    if (source[k].trim() && !text[k].trim()) return `empty ${k}`;
  }
  const want = (source.priceNote.match(AMOUNT) ?? []).join(" ");
  const got = (text.priceNote.match(AMOUNT) ?? []).join(" ");
  if (want !== got) return `price amounts differ: "${got}" vs "${want}"`;
  return null;
}

const ptNumber = (n: number, digits: number) =>
  n.toLocaleString("pt-BR", { minimumFractionDigits: digits, maximumFractionDigits: digits });

/**
 * "$20/mês" → "US$ 20 (≈ R$ 115)/mês" in the PT edition, "US$ 20" in ES.
 * Amounts in € are left alone. Exchange rate: USD_BRL.
 */
export function localizePrice(note: string, locale: Locale): string {
  if (locale === "en") return note;
  return note.replace(/\$(\d[\d,]*(?:\.\d+)?)/g, (_, raw: string) => {
    const usd = Number(raw.replace(/,/g, ""));
    const decimals = raw.includes(".") ? raw.split(".")[1].length : 0;
    if (locale === "es") return `US$ ${raw.replace(/,/g, decimals ? "," : " ").replace(/\.(\d+)$/, ",$1")}`;
    const brl = usd * USD_BRL.rate;
    const brlText = brl < 1 ? ptNumber(brl, 2) : ptNumber(Math.round(brl), 0);
    return `US$ ${ptNumber(usd, decimals)} (≈ R$ ${brlText})`;
  });
}

/**
 * The edition's table. NEXT_PUBLIC_LOCALE is inlined at build time, so webpack
 * folds this condition and leaves the other language's table out of the bundle.
 */
const LOCAL: Record<string, ToolText> =
  process.env.NEXT_PUBLIC_LOCALE === "en" ? {}
  : process.env.NEXT_PUBLIC_LOCALE === "es" ? TOOLS_ES
  : TOOLS_PT;

export function localizeTool<T extends ToolSource>(tool: T, locale: Locale, table: Record<string, ToolText> = LOCAL): T & { textLang: string } {
  const text = table[tool.id];
  if (locale === "en" || !text || toolTextProblem(tool, text)) return { ...tool, textLang: "en" };
  return { ...tool, ...text, priceNote: localizePrice(text.priceNote, locale), textLang: locale === "pt" ? "pt-BR" : "es" };
}

export { TOOLS_PT, TOOLS_ES };
