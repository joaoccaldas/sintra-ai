import type { PromptText } from "../promptsI18n";
import { PT_1 } from "./pt-1";
import { PT_2 } from "./pt-2";
import { PT_3 } from "./pt-3";
import { PT_4 } from "./pt-4";
import { PT_5 } from "./pt-5";

/**
 * PT-BR text for the 50 most-used non-Brazil prompts (selection: beginner first,
 * then shortest, with quotas per domain). Translated on 2026-12-16; a native
 * review is still recommended. Prompts not listed here show their source text.
 */
export const PROMPTS_PT: Record<string, PromptText> = { ...PT_1, ...PT_2, ...PT_3, ...PT_4, ...PT_5 };
