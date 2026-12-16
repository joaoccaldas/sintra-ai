import { createHash } from "node:crypto";
import { titleIsAiNews, titleHasBrazilImpact } from "./br-news-sources.mjs";

// A small deterministic entity set for Brazilian-language publisher RSS.
// React escapes the resulting text: source HTML is never rendered as markup.
// The parser is deliberately NOT a general-purpose HTML document interpreter.
const TEXT_ENTITIES = Object.freeze({
  amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ",
  aacute: "á", Aacute: "Á", agrave: "à", Agrave: "À",
  acirc: "â", Acirc: "Â", atilde: "ã", Atilde: "Ã",
  eacute: "é", Eacute: "É", ecirc: "ê", Ecirc: "Ê",
  iacute: "í", Iacute: "Í", oacute: "ó", Oacute: "Ó",
  ocirc: "ô", Ocirc: "Ô", otilde: "õ", Otilde: "Õ",
  uacute: "ú", Uacute: "Ú", ccedil: "ç", Ccedil: "Ç",
  uml: "¨", ndash: "–", mdash: "—", hellip: "…",
  lsquo: "‘", rsquo: "’", ldquo: "“", rdquo: "”",
  bull: "•", middot: "·", trade: "™", reg: "®", copy: "©",
  euro: "€", pound: "£",
});

function decodeEntities(text) {
  const decode = (input) => input.replace(/&(#x[\da-fA-F]+|#\d+|[a-zA-Z]+);/g, (match, entity) => {
    if (entity.startsWith("#")) {
      const hex = /^#x/i.test(entity);
      const code = Number.parseInt(entity.slice(hex ? 2 : 1), hex ? 16 : 10);
      if (!Number.isFinite(code) || code < 0 || code > 0x10ffff || (code >= 0xd800 && code <= 0xdfff)) return "�";
      return String.fromCodePoint(code);
    }
    return Object.prototype.hasOwnProperty.call(TEXT_ENTITIES, entity) ? TEXT_ENTITIES[entity] : match;
  });
  // Handles feeds with common nested escaping such as &amp;ccedil;.
  return decode(decode(text));
}

const strip = (value = "") => decodeEntities(String(value)
  .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
  .replace(/<[^>]*>/g, " "))
  .replace(/\s+/g, " ").trim();

function tag(block, name) {
  const match = block.match(new RegExp("<" + name + "(?:\\s[^>]*)?>([\\s\\S]*?)<\\/" + name + ">", "i"));
  return match ? match[1].trim() : "";
}

/** The publisher's own host or one of its subdomains (www1., c-level., …). */
function hostAllowed(hostname, source) {
  const hosts = [source.publisherHost, ...(source.extraHosts || [])];
  return hosts.some(host => hostname === host || hostname.endsWith("." + host));
}

function sourceUrl(raw, source) {
  try {
    let text = strip(raw);
    // Some publishers (Folha) wrap links in a click-counter: ".../redir/...*https://real-url".
    // Only the part after the marker is used, and it must still be on the publisher's host.
    if (source.unwrapAfter && text.includes(source.unwrapAfter + "https://")) {
      text = text.slice(text.indexOf(source.unwrapAfter + "https://") + source.unwrapAfter.length);
    }
    const url = new URL(text);
    const normalizedHost = url.hostname.toLowerCase().replace(/^www\./, "");
    if (url.protocol !== "https:" || !hostAllowed(normalizedHost, source)) return null;
    url.hash = "";
    for (const name of [...url.searchParams.keys()]) {
      if (/^utm_/i.test(name) || ["fbclid", "gclid"].includes(name.toLowerCase())) url.searchParams.delete(name);
    }
    return url.toString();
  } catch { return null; }
}

function publishedDate(raw) {
  const millis = Date.parse(strip(raw));
  return Number.isFinite(millis) ? new Date(millis).toISOString() : null;
}

/**
 * Minimal RSS 2.0 reader for the fixed publisher registry in br-news-sources.mjs.
 * No arbitrary user URL input, no XML entity expansion, no HTML rendering.
 * This is intentionally not a general-purpose document XML parser.
 */
export function extractRssItems(xml, source) {
  if (typeof xml !== "string" || xml.length > 2_000_000) throw new Error("RSS exceeds 2 MB text limit");
  return [...xml.matchAll(/<item(?:\s[^>]*)?>([\s\S]*?)<\/item>/gi)].slice(0, 120).map(([, part]) => ({
    title: strip(tag(part, "title")).slice(0, 230),
    url: sourceUrl(tag(part, "link"), source),
    providerExcerpt: strip(tag(part, "description")).slice(0, 320),
    publishedAt: publishedDate(tag(part, "pubDate") || tag(part, "dc:date")),
    sourceId: source.id,
    source: source.name,
    language: source.language,
    country: source.coverageRegion,
  }));
}

export function selectBrazilNews(rows, { now = new Date(), maxItems = 30, maxAgeDays = 21, maxPerSource = 4 } = {}) {
  const asOf = new Date(now).getTime();
  if (!Number.isFinite(asOf)) throw new Error("Invalid reference date");
  const seen = new Set();
  const items = [];
  for (const row of rows) {
    if (!row || !row.url || !row.publishedAt || !titleIsAiNews(row.title)) continue;
    const published = Date.parse(row.publishedAt);
    const age = asOf - published;
    if (!Number.isFinite(published) || age < -3_600_000 || age > maxAgeDays * 86_400_000) continue;
    const canonical = row.url.replace(/\/$/, "");
    if (seen.has(canonical)) continue;
    seen.add(canonical);
    items.push({
      id: "br-" + createHash("sha256").update(canonical).digest("hex").slice(0, 20),
      title: row.title,
      url: row.url,
      source: row.source,
      sourceId: row.sourceId,
      providerExcerpt: row.providerExcerpt,
      publishedAt: row.publishedAt,
      language: "pt-BR",
      coverageRegion: "BR",
      brazilImpact: titleHasBrazilImpact(row.title),
      editorialStatus: "aggregated-unverified",
    });
  }
  items.sort((a, b) => Number(b.brazilImpact) - Number(a.brazilImpact) ||
    Date.parse(b.publishedAt) - Date.parse(a.publishedAt) || a.id.localeCompare(b.id));
  // Keep the radar plural: no single publisher may fill it.
  const perSource = new Map();
  const balanced = items.filter(item => {
    const count = perSource.get(item.sourceId) || 0;
    perSource.set(item.sourceId, count + 1);
    return count < maxPerSource;
  });
  return balanced.slice(0, maxItems);
}
