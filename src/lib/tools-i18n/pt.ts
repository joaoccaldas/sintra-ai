import type { ToolText } from "../toolsI18n";
import { PT_1 } from "./pt-1";
import { PT_2 } from "./pt-2";
import { PT_3 } from "./pt-3";
import { PT_4 } from "./pt-4";

/** PT-BR text for all tool pages. Translated 2026-12-17; native review still recommended. */
export const TOOLS_PT: Record<string, ToolText> = { ...PT_1, ...PT_2, ...PT_3, ...PT_4 };
