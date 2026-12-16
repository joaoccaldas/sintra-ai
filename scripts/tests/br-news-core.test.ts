import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { BRAZIL_SOURCES, titleIsAiNews, titleHasBrazilImpact } from "../br-news-sources.mjs";
import { extractRssItems, selectBrazilNews } from "../br-news-core.mjs";

const canaltech = BRAZIL_SOURCES[0];
const rss = `<?xml version="1.0"?>
<rss version="2.0"><channel>
  <item>
    <title><![CDATA[Brasil lança programa de inteligência artificial para escolas]]></title>
    <link>https://canaltech.com.br/inteligencia-artificial/programa-brasil?utm_source=email</link>
    <description><![CDATA[Detalhes sobre o programa &amp; escolas.]]></description>
    <pubDate>Fri, 23 Oct 2026 10:00:00 GMT</pubDate>
  </item>
  <item>
    <title>OpenAI anuncia nova ferramenta para agentes</title>
    <link>https://canaltech.com.br/inteligencia-artificial/novo-agente</link>
    <pubDate>Fri, 23 Oct 2026 09:00:00 GMT</pubDate>
  </item>
  <item>
    <title>História do futebol brasileiro</title>
    <link>https://canaltech.com.br/futebol/futebol</link>
    <pubDate>Fri, 23 Oct 2026 09:00:00 GMT</pubDate>
  </item>
  <item>
    <title>Inteligência artificial no site errado</title>
    <link>https://attacker.example.net/redirect</link>
    <pubDate>Fri, 23 Oct 2026 09:00:00 GMT</pubDate>
  </item>
</channel></rss>`;

test("Brazil source registry uses HTTPS known publisher hosts, not user supplied feed URLs", () => {
  assert.ok(BRAZIL_SOURCES.length >= 12, "radar should carry a plural set of Brazilian publishers");
  assert.equal(new Set(BRAZIL_SOURCES.map(source => source.id)).size, BRAZIL_SOURCES.length);
  for (const source of BRAZIL_SOURCES) {
    assert.ok(source.feedUrl.startsWith("https://"));
    assert.equal(source.coverageRegion, "BR");
    assert.equal(source.language, "pt-BR");
    assert.ok(source.publisherHost);
  }
});

test("publisher subdomains and declared sister hosts pass; look-alike hosts do not", () => {
  const folha = BRAZIL_SOURCES.find(source => source.id === "folha");
  const tecmundo = BRAZIL_SOURCES.find(source => source.id === "tecmundo");
  assert.ok(folha && tecmundo);
  const item = (link: string) => `<rss><channel><item><title>IA no Brasil</title><link>${link}</link>
    <pubDate>Fri, 23 Oct 2026 10:00:00 GMT</pubDate></item></channel></rss>`;
  const one = (link: string, source = folha) => extractRssItems(item(link), source)[0].url;
  // Folha's click-counter wrapper is unwrapped to the real article.
  assert.equal(one("https://redir.folha.com.br/redir/online/tec/rss091/*https://www1.folha.uol.com.br/tec/2026/10/ia.shtml"),
    "https://www1.folha.uol.com.br/tec/2026/10/ia.shtml");
  assert.equal(one("https://c-level.folha.uol.com.br/ia/2026/10/x.shtml"), "https://c-level.folha.uol.com.br/ia/2026/10/x.shtml");
  // A wrapper pointing off-publisher, or a look-alike domain, is dropped.
  assert.equal(one("https://redir.folha.com.br/redir/online/tec/rss091/*https://evil.example/ia"), null);
  assert.equal(one("https://folha.uol.com.br.evil.example/ia"), null);
  assert.equal(one("https://notfolha.uol.com.br/ia"), null);
  assert.equal(one("https://www.estadao.com.br/tecmundo/ia/", tecmundo), "https://www.estadao.com.br/tecmundo/ia/");
});

test("no single publisher can fill the radar", () => {
  const rows = Array.from({ length: 10 }, (_, i) => ({
    title: "Nova IA " + i, url: "https://canaltech.com.br/ia/" + i, providerExcerpt: "",
    publishedAt: "2026-10-23T0" + (i % 10) + ":00:00Z", sourceId: "canaltech", source: "Canaltech",
  }));
  const other = { ...rows[0], url: "https://tecnoblog.net/ia/1", sourceId: "tecnoblog", source: "Tecnoblog" };
  const list = selectBrazilNews([...rows, other], { now: new Date("2026-10-23T11:00:00Z") });
  assert.equal(list.filter(item => item.sourceId === "canaltech").length, 4);
  assert.equal(list.filter(item => item.sourceId === "tecnoblog").length, 1);
});

test("filters a proper Portuguese AI term, not substring 'ia' inside unrelated words", () => {
  assert.equal(titleIsAiNews("História dos computadores"), false);
  assert.equal(titleIsAiNews("Nova IA brasileira"), true);
  assert.equal(titleIsAiNews("OpenAI publica pesquisa"), true);
  assert.equal(titleHasBrazilImpact("IA no Brasil"), true);
  assert.equal(titleHasBrazilImpact("OpenAI in global market"), false);
});

test("RSS reader extracts bounded, attributed excerpts, with no off-publisher links", () => {
  const entries = extractRssItems(rss, canaltech);
  assert.equal(entries.length, 4);
  assert.equal(entries[0].source, "Canaltech");
  assert.equal(entries[0].title, "Brasil lança programa de inteligência artificial para escolas");
  assert.equal(entries[0].url, "https://canaltech.com.br/inteligencia-artificial/programa-brasil");
  assert.equal(entries[0].providerExcerpt, "Detalhes sobre o programa & escolas.");
  assert.equal(entries[3].url, null);
});

test("Brazil-first ranking selects local impact before global coverage, and never invents stories", () => {
  const entries = extractRssItems(rss, canaltech);
  const list = selectBrazilNews(entries, { now: new Date("2026-10-23T11:00:00Z") });
  assert.equal(list.length, 2);
  assert.equal(list[0].brazilImpact, true);
  assert.equal(list[1].brazilImpact, false);
  for (const item of list) {
    assert.equal(item.editorialStatus, "aggregated-unverified");
    assert.equal(item.language, "pt-BR");
    assert.ok(item.url.startsWith("https://canaltech.com.br/"));
  }
});

test("duplicate source URL collapses; stale/future publication dates fail closed", () => {
  const [entry] = extractRssItems(rss, canaltech);
  const cases = [entry, { ...entry }, { ...entry, publishedAt: "2026-08-01T00:00:00Z" }, { ...entry, publishedAt: "2026-10-27T00:00:00Z" }];
  const list = selectBrazilNews(cases, { now: new Date("2026-10-23T11:00:00Z") });
  assert.equal(list.length, 1);
  assert.equal(selectBrazilNews([], { now: new Date("2026-10-23T11:00:00Z") }).length, 0);
});

test("Brazilian RSS excerpts render accented Portuguese, numeric and nested entities safely", () => {
  const xml = `<rss><channel><item>
    <title>Intelig&amp;ecirc;ncia artificial: revis&amp;atilde;o do usu&amp;aacute;rio</title>
    <link>https://canaltech.com.br/inteligencia-artificial/exemplo</link>
    <description>O Google come&amp;ccedil;ou a transi&amp;ccedil;&amp;atilde;o com IA &amp;mdash; pesquisa &amp;#xE9; &amp;#231;.</description>
    <pubDate>Fri, 23 Oct 2026 10:00:00 GMT</pubDate>
  </item></channel></rss>`;
  const [item] = extractRssItems(xml, canaltech);
  assert.equal(item.title, "Inteligência artificial: revisão do usuário");
  assert.equal(item.providerExcerpt, "O Google começou a transição com IA — pesquisa é ç.");
  assert.equal(item.providerExcerpt.includes("&amp;"), false);
});

test("unbounded RSS input fails rather than exhausting memory during parsing", () => {
  assert.throws(() => extractRssItems("x".repeat(2_000_001), canaltech), /2 MB/);
});

test("homepage actually renders Brazil radar before the international feed", () => {
  const page = readFileSync("src/app/page.tsx", "utf8");
  assert.ok(page.indexOf("<BrazilRadar />") > page.indexOf("<BrazilFirstHero />"));
  assert.ok(page.indexOf("<BrazilRadar />") < page.indexOf("<HomeEditorialSections />"));
  const br = readFileSync("src/components/BrazilRadar.tsx", "utf8");
  assert.match(br, /editorialStatus|NÃO REVISADOS PELA REDAÇÃO|agregado|NÃO REVISADOS/);
  assert.match(br, /BRAZIL_NEWS_SIGNALS\.slice\(0, 3\)/);
  const styles = readFileSync("src/components/BrazilRadar.module.css", "utf8");
  assert.match(styles, /story:not\(:first-child\) \.excerpt/);
});

test("Portuguese-first default remains reversible by explicitly switching language", () => {
  // pt-BR is the root edition; /en and /es are separate exported editions.
  const constants = readFileSync("src/lib/constants.ts", "utf8");
  assert.match(constants, /: "pt";/);
  assert.match(constants, /LOCALE_PREFIX[^=]*= \{ pt: "", en: "\/en", es: "\/es" \}/);
  assert.match(constants, /HTML_LANG[^=]*= \{ pt: "pt-BR"/);
  const ctx = readFileSync("src/context/LanguageContext.tsx", "utf8");
  assert.match(ctx, /switchTo/);
  assert.match(ctx, /editionPath\(window\.location\.pathname, target\)/);
  assert.match(readFileSync("src/app/layout.tsx", "utf8"), /lang=\{HTML_LANG\[BUILD_LOCALE\]\}/);
});

test("feed builder runs before pages and standalone collector writes only declared JSON", () => {
  const pkg = JSON.parse(readFileSync("package.json","utf8"));
  assert.ok(pkg.scripts.prebuild.includes("node scripts/collect-br-news.mjs"));
  const code = readFileSync("scripts/collect-br-news.mjs","utf8");
  assert.match(code, /BRAZIL_SOURCES/);
  assert.doesNotMatch(code, /ANTHROPIC_API_KEY|OPENAI_API_KEY|sendMail|sendEmail/);
});
