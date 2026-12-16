import { BUILD_LOCALE } from "./constants";
import type { Locale } from "./i18n";
import { PROMPTS_PT } from "./prompts-i18n/pt";
import { PROMPTS_ES } from "./prompts-i18n/es";

/**
 * Translated text for one prompt, laid over the English record in
 * src/data/useCases.json. URLs (slugs) always come from the English title, so a
 * prompt keeps the same address in every edition.
 */
export interface PromptText {
  title: string;
  /** Who it is for (the card description). */
  desc: string;
  outcome: string;
  prompt: string;
  sample_output: string;
  /** One label per source input, same order; each must appear as [label] in prompt. */
  inputs: string[];
  est_time?: string;
}

export interface PromptSource {
  title: string;
  prompt: string;
  inputs: { label: string }[];
  region?: string;
}

const TRANSLATIONS: Partial<Record<Locale, Record<string, PromptText>>> = { pt: PROMPTS_PT, es: PROMPTS_ES };
const TEXT_LANG: Record<Locale, string> = { pt: "pt-BR", en: "en", es: "es" };

/** Why a translation can't be trusted to match its source, or null if it can. */
export function promptTranslationProblem(source: PromptSource, text: PromptText): string | null {
  if (!text.title.trim() || !text.prompt.trim()) return "empty title or prompt";
  if (text.inputs.length !== source.inputs.length) return `inputs: ${text.inputs.length} vs ${source.inputs.length}`;
  for (let i = 0; i < source.inputs.length; i++) {
    const usedInSource = source.prompt.includes(`[${source.inputs[i].label}]`);
    if (usedInSource && !text.prompt.includes(`[${text.inputs[i]}]`)) return `placeholder [${text.inputs[i]}] missing from prompt`;
  }
  return null;
}

/** The language a prompt's text is written in when no translation applies. */
export function sourceLang(source: PromptSource): string {
  return source.region === "brazil" ? "pt-BR" : "en";
}

export function promptText(slug: string, source: PromptSource, locale: Locale = BUILD_LOCALE): { text: PromptText | null; textLang: string } {
  const text = TRANSLATIONS[locale]?.[slug];
  if (!text || promptTranslationProblem(source, text)) return { text: null, textLang: sourceLang(source) };
  return { text, textLang: TEXT_LANG[locale] };
}

export const TRANSLATED_PROMPT_SLUGS: Record<Locale, string[]> = {
  pt: Object.keys(PROMPTS_PT),
  en: [],
  es: Object.keys(PROMPTS_ES),
};

const PROMPT_UI_ALL = {
  pt: {
    back: "Voltar para a Praça IA",
    home: "Início",
    titleSuffix: "Prompt de IA | Praça IA",
    bestModel: "Melhor modelo",
    difficulty: "Dificuldade",
    time: "Tempo estimado",
    recommendedModel: "Modelo recomendado",
    fillIn: "O que você precisa preencher",
    tools: "Ferramentas usadas",
    thePrompt: "O prompt",
    save: "Salvar",
    saved: "Salvo",
    sample: "Exemplo de resultado",
    tryWith: "Experimente com estas ferramentas",
    moreIn: "Mais em",
    share: "Compartilhar",
    copiedLink: "Link copiado",
    copy: "Copiar prompt",
    copied: "Copiado!",
    openIn: "Abrir no",
    confidence: { high: "confiança alta", medium: "confiança média", low: "confiança baixa" },
    verified: "verificado em",
    levels: { beginner: "iniciante", intermediate: "intermediário", advanced: "avançado", expert: "especialista" },
    untranslated: "Este prompt ainda não foi traduzido e aparece no original em inglês.",
    provide: (label: string) => `Informe: ${label}`,
    copyStep: "Copie o prompt e cole no seu assistente de IA.",
    copyName: "Copiar o prompt",
  },
  en: {
    back: "Back to Praça IA",
    home: "Home",
    titleSuffix: "AI Prompt | Praça IA",
    bestModel: "Best model",
    difficulty: "Difficulty",
    time: "Est. time",
    recommendedModel: "Recommended model",
    fillIn: "What you need to fill in",
    tools: "Tools used",
    thePrompt: "The prompt",
    save: "Save",
    saved: "Saved",
    sample: "Sample output",
    tryWith: "Try with these tools",
    moreIn: "More in",
    share: "Share",
    copiedLink: "Copied link",
    copy: "Copy prompt",
    copied: "Copied!",
    openIn: "Open in",
    confidence: { high: "high confidence", medium: "medium confidence", low: "low confidence" },
    verified: "verified",
    levels: { beginner: "beginner", intermediate: "intermediate", advanced: "advanced", expert: "expert" },
    untranslated: "",
    provide: (label: string) => `Provide: ${label}`,
    copyStep: "Copy the prompt and paste it into your AI assistant.",
    copyName: "Copy prompt",
  },
  es: {
    back: "Volver a Praça IA",
    home: "Inicio",
    titleSuffix: "Prompt de IA | Praça IA",
    bestModel: "Mejor modelo",
    difficulty: "Dificultad",
    time: "Tiempo estimado",
    recommendedModel: "Modelo recomendado",
    fillIn: "Lo que tienes que completar",
    tools: "Herramientas usadas",
    thePrompt: "El prompt",
    save: "Guardar",
    saved: "Guardado",
    sample: "Ejemplo de resultado",
    tryWith: "Pruébalo con estas herramientas",
    moreIn: "Más en",
    share: "Compartir",
    copiedLink: "Enlace copiado",
    copy: "Copiar prompt",
    copied: "¡Copiado!",
    openIn: "Abrir en",
    confidence: { high: "confianza alta", medium: "confianza media", low: "confianza baja" },
    verified: "verificado el",
    levels: { beginner: "principiante", intermediate: "intermedio", advanced: "avanzado", expert: "experto" },
    untranslated: "Este prompt aún no está traducido y aparece en su idioma original.",
    provide: (label: string) => `Indica: ${label}`,
    copyStep: "Copia el prompt y pégalo en tu asistente de IA.",
    copyName: "Copiar el prompt",
  },
};

export const PROMPT_UI = PROMPT_UI_ALL[BUILD_LOCALE];
