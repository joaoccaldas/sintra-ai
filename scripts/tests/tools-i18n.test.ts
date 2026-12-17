import test from "node:test";
import assert from "node:assert/strict";
import { SOURCE_TOOLS as AI_TOOLS } from "../../src/lib/toolsData";
import { TOOLS_PT, TOOLS_ES, toolTextProblem, localizePrice, localizeTool, USD_BRL, PT_INTERFACE } from "../../src/lib/toolsI18n";

for (const [name, table] of [["PT-BR", TOOLS_PT], ["ES", TOOLS_ES]] as const) {
  test(`every tool has a ${name} translation with the same prices as its source`, () => {
    const ids = AI_TOOLS.map(t => t.id).sort();
    assert.deepEqual(Object.keys(table).sort(), ids, "one translation per tool, no strays");
    for (const tool of AI_TOOLS) assert.equal(toolTextProblem(tool, table[tool.id]), null, tool.id);
  });
}

test("PT prices show US$ with an approximate R$ value at the stated rate; ES keeps US$", () => {
  assert.equal(USD_BRL.date, "16/12/2026");
  assert.equal(localizePrice("$20/mês Pro", "pt"), `US$ 20 (≈ R$ ${Math.round(20 * USD_BRL.rate)})/mês Pro`);
  assert.equal(localizePrice("$16,000 o hardware", "pt"), "US$ 16.000 (≈ R$ 92.306) o hardware");
  assert.equal(localizePrice("$103.50/mes Team", "es"), "US$ 103,50/mes Team");
  assert.equal(localizePrice("€14.99/mês Pro", "pt"), "€14.99/mês Pro", "euro prices are left alone");
  assert.equal(localizePrice("$20/mo", "en"), "$20/mo");
});

test("a tool whose translated prices drift falls back to English", () => {
  const tool = AI_TOOLS.find(t => t.id === "claude")!;
  const source = { ...tool, ...{ tagline: "x" } };
  const broken = { ...TOOLS_PT.claude, priceNote: "Plano gratuito · $21/mês Pro · $25/mês Team" };
  assert.match(toolTextProblem(source, broken) ?? "", /price amounts differ/);
  assert.equal(localizeTool(source, "pt", { claude: broken }).textLang, "en");
  assert.equal(localizeTool(source, "es", TOOLS_ES).textLang, "es");
});

test("the Portuguese-interface list only names real tools", () => {
  for (const id of PT_INTERFACE) assert.ok(AI_TOOLS.some(t => t.id === id), id);
});
