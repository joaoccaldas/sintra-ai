import type { GuideText } from "../guidesI18n";
import { PART1 } from "./part1";
import { PART2 } from "./part2";
import { PART3 } from "./part3";
import { PART4 } from "./part4";
import { PART5 } from "./part5";

/**
 * Spanish (neutral, LatAm-friendly) text of the guides, keyed by slug.
 * Translated on 2026-12-16 from the PT-BR edition (itself checked against
 * guidesData.ts); Brazil-specific regulators were generalised for a Spanish-
 * speaking audience. A native-speaker review is still recommended.
 */
export const GUIDES_ES: Record<string, GuideText> = { ...PART1, ...PART2, ...PART3, ...PART4, ...PART5 };
