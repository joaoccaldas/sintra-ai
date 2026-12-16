import test from "node:test";
import assert from "node:assert/strict";
import { GUIDES } from "../../src/lib/guidesData";
import { GUIDES_PT } from "../../src/lib/guides-pt";
import { localizeGuide, translationProblem } from "../../src/lib/guidesI18n";

test("every guide has a PT-BR translation that matches its source section for section", () => {
  for (const guide of GUIDES) {
    const text = GUIDES_PT[guide.slug];
    assert.ok(text, `missing PT-BR translation for ${guide.slug}`);
    assert.equal(translationProblem(guide, text), null);
    assert.notEqual(text.title, guide.title, `${guide.slug}: title left in English`);
  }
  assert.deepEqual(Object.keys(GUIDES_PT).sort(), GUIDES.map(g => g.slug).sort(), "no translations for unknown slugs");
});

test("a translation that drifts from its source falls back to English and says so", () => {
  const guide = GUIDES[0];
  const broken = { ...GUIDES_PT[guide.slug], sections: GUIDES_PT[guide.slug].sections.slice(1) };
  assert.match(translationProblem(guide, broken) ?? "", /sections/);
  const pt = localizeGuide(guide, "pt");
  assert.equal(pt.translated, true);
  assert.equal(pt.textLang, "pt-BR");
  assert.equal(pt.slug, guide.slug);
  assert.equal(pt.relatedLinks?.[0].href, guide.relatedLinks?.[0].href, "links keep their targets");
  const es = localizeGuide(guide, "es");
  assert.equal(es.translated, false, "no ES text yet: must be marked as untranslated");
  assert.equal(es.textLang, "en");
  assert.equal(es.title, guide.title);
});
