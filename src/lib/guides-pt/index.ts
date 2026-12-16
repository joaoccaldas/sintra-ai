import type { GuideText } from "../guidesI18n";
import { PART1 } from "./part1";
import { PART2 } from "./part2";
import { PART3 } from "./part3";
import { PART4 } from "./part4";
import { PART5 } from "./part5";

/**
 * PT-BR text of the guides, keyed by slug. Translated from guidesData.ts on
 * 2026-12-16; a native-speaker review is still recommended before promotion.
 */
export const GUIDES_PT: Record<string, GuideText> = { ...PART1, ...PART2, ...PART3, ...PART4, ...PART5 };
