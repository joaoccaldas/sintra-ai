import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { USE_CASES } from "../../src/lib/data";
import { GUIDES_REVIEWED_AT } from "../../src/lib/guidesData";

// Model names that were current in 2024–mid 2026 and must not be presented as
// today's recommendation. Historical mentions belong in concepts/timeline, not here.
const STALE = /GPT-4o|GPT-4\.1|Gemini 1\.5|Gemini 2\.0|Llama 3\b|Mistral Nemo|Claude (?:3|Haiku 4|Sonnet 4|Opus 4)|\bo3\b|o4-mini/;

test("guides (English source and PT-BR) recommend no outdated models", () => {
  const files = ["src/lib/guidesData.ts", ...readdirSync("src/lib/guides-pt").map(f => `src/lib/guides-pt/${f}`)];
  for (const file of files) {
    const hit = readFileSync(file, "utf8").match(STALE);
    assert.equal(hit, null, `${file} mentions ${hit?.[0]}`);
  }
  assert.match(GUIDES_REVIEWED_AT, /^\d{4}-\d{2}-\d{2}$/);
});

test("every prompt's suggested model is from the current line-up", () => {
  for (const useCase of USE_CASES) {
    assert.doesNotMatch(useCase.best_llm, STALE, `${useCase.slug}: ${useCase.best_llm}`);
  }
});

test("Brazilian prompts don't pin official amounts to a year nobody re-checked", () => {
  for (const useCase of USE_CASES.filter(u => u.region === "brazil")) {
    const text = `${useCase.prompt}\n${useCase.sample_output}`;
    assert.doesNotMatch(text, /R\$ ?75,90|R\$ ?56\.000|\b(?:valor|ROL ANS|Banco Central) 2026\b/, useCase.slug);
  }
});
