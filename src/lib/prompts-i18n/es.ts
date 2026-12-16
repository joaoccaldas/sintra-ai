import type { PromptText } from "../promptsI18n";
import { ES_1 } from "./es-1";
import { ES_2 } from "./es-2";
import { ES_3 } from "./es-3";
import { ES_4 } from "./es-4";
import { ES_5 } from "./es-5";

/**
 * Spanish text for the same 50 prompts as PROMPTS_PT. Translated on 2026-12-16;
 * a native-speaker review is still recommended. Prompts not listed here show
 * their source text.
 */
export const PROMPTS_ES: Record<string, PromptText> = { ...ES_1, ...ES_2, ...ES_3, ...ES_4, ...ES_5 };
