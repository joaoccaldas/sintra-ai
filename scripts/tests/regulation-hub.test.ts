import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { AI_NEWS } from "../../src/lib/newsData";

const page = readFileSync(new URL("../../src/app/regulation/page.tsx", import.meta.url), "utf8");

test("regulation hub has the same comparison rows in PT, EN and ES", () => {
  const blocks = page.split(/\n  (?:pt|en|es): \{/).slice(1);
  assert.equal(blocks.length, 3);
  const rowCounts = blocks.map(b => (b.split("] as Row[]")[0].match(/^      \["/gm) ?? []).length);
  assert.deepEqual(rowCounts, [10, 10, 10]);
});

test("regulation hub cites the Câmara record and the consolidated AI Act", () => {
  assert.match(page, /idProposicao=2487262/);
  assert.match(page, /02024R1689-20260727/);
});

test("no news item claims PL 2338 was passed by the Chamber", () => {
  const bad = AI_NEWS.filter(n => /2338/.test(n.title + n.summary) && /\b(passed|passes|clears final|passage of)\b/i.test(n.title + n.summary) && !/^Correction/.test(n.title));
  assert.deepEqual(bad.map(n => n.id), []);
});
