import test from "node:test";
import assert from "node:assert/strict";
import rawData from "../../src/data/useCases.json";
import { slugify } from "../../src/lib/constants";
import { PROMPTS_PT } from "../../src/lib/prompts-i18n/pt";
import { PROMPTS_ES } from "../../src/lib/prompts-i18n/es";
import { promptText, promptTranslationProblem, type PromptSource } from "../../src/lib/promptsI18n";

type Raw = { title: string; prompt: string; inputs?: { label: string }[]; region?: string };
const SOURCES = new Map<string, PromptSource>(
  (rawData as Raw[]).map(r => [slugify(r.title), { title: r.title, prompt: r.prompt, inputs: r.inputs || [], region: r.region }]),
);

for (const [name, table] of [["PT-BR", PROMPTS_PT], ["ES", PROMPTS_ES]] as const) {
  test(`all 50 ${name} prompt translations match their English source`, () => {
    assert.equal(Object.keys(table).length, 50);
    for (const [slug, text] of Object.entries(table)) {
      const source = SOURCES.get(slug);
      assert.ok(source, `${slug}: no prompt with this slug`);
      assert.equal(promptTranslationProblem(source, text), null, slug);
      assert.notEqual(text.title, source.title, `${slug}: title left in English`);
    }
  });
}

test("PT and ES translate the same prompts", () => {
  assert.deepEqual(Object.keys(PROMPTS_PT).sort(), Object.keys(PROMPTS_ES).sort());
});

test("a prompt whose placeholders drift falls back to its source text", () => {
  const [slug, text] = Object.entries(PROMPTS_PT).find(([, t]) => t.inputs.length > 0)!;
  const source = SOURCES.get(slug)!;
  const broken = { ...text, prompt: text.prompt.replaceAll(`[${text.inputs[0]}]`, "[x]") };
  assert.match(promptTranslationProblem(source, broken) ?? "", /missing/);
  assert.equal(promptText(slug, source, "pt").textLang, "pt-BR");
  assert.equal(promptText(slug, source, "es").textLang, "es");
  const en = promptText(slug, source, "en");
  assert.equal(en.text, null);
  assert.equal(en.textLang, "en");
});
