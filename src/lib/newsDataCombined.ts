import { KNOWLEDGE } from "./knowledgeData";
import { CURRENT_CLAUDE_MODELS } from "./modelsData";
import { AI_NEWS as HISTORICAL_AI_NEWS, type NewsItem } from "./newsData";
import { LATEST_AI_NEWS } from "./newsLatestData";
import { LIVE_ITEMS, type LiveFeedItem } from "./liveFeedData";
import varianceReceipt from "../data/holdingCoVariance.receipt.json";
import { VARIANCE_COMMENTARY } from "./varianceWorkflow";
import { composeNewsItems } from "./newsIdentity";

/**
 * Unified read model for lab, source-linked knowledge/model announcements,
 * curated editorial records, historical records, and build-time provider
 * signals (in that explicit precedence order).
 *
 * Identity is deterministic: same ID or canonical source URL collapses to the
 * first record; identical headlines at different sources remain visible and
 * are flagged for editorial review. Aggregated origin never means source-
 * verified. No source is rewritten or silently promoted through this merge.
 */

const MONTH_ABBR = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

/**
 * Only higher-signal categories are promoted into the editorial /news surface.
 * Research (arXiv firehose) and Community (Hacker News) stay in the live-signals
 * ticker but would dilute the news archive, so they're excluded here.
 */
const LIVE_NEWS_CATEGORIES = new Set(["Labs", "Press", "Open Source", "Practitioner"]);
const LIVE_NEWS_MAX = 18; // cap promoted live items so the archive stays curated-feeling

const slugify = (s: string): string =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 64);

function liveItemToNews(it: LiveFeedItem): NewsItem | null {
  if (!it.title || !it.url || !it.publishedAt) return null;
  const d = new Date(it.publishedAt);
  if (Number.isNaN(d.getTime())) return null;
  const year = d.getUTCFullYear();
  const month = d.getUTCMonth() + 1;
  const day = d.getUTCDate();
  return {
    id: `live-${slugify(it.title)}`,
    date: `${MONTH_ABBR[month - 1]} ${year}`,
    dateNum: year * 100 + month,
    dateDay: day,
    title: it.title,
    summary: it.summary || `${it.source} — ${it.category}`,
    tags: Array.from(new Set([it.source, it.category, "Live"])),
    significance: "notable",
    provider: it.source,
    providerColor: it.color || "#6366f1",
    url: it.url,
  };
}

const liveNews: NewsItem[] = LIVE_ITEMS
  .filter((it) => LIVE_NEWS_CATEGORIES.has(it.category))
  .map(liveItemToNews)
  .filter((x): x is NewsItem => x !== null)
  .sort((a, b) => b.dateNum - a.dateNum || (b.dateDay ?? 0) - (a.dateDay ?? 0))
  .slice(0, LIVE_NEWS_MAX);

// Source-checked updates are derived from the same records as the briefs/model
// reference, avoiding a second hand-maintained copy of current capabilities.
const primaryNews: NewsItem[] = [
  ...KNOWLEDGE.filter(item => item.news).map(item => ({
    id: [...LATEST_AI_NEWS, ...HISTORICAL_AI_NEWS].find(existing => existing.url === item.sources[0].url)?.id ?? `knowledge-${item.id}`,
    title: [...LATEST_AI_NEWS, ...HISTORICAL_AI_NEWS].find(existing => existing.url === item.sources[0].url)?.title ?? item.title,
    summary: item.facts.map(f => f.text).join(" "),
    publishedAt: item.news!.publishedAt, tags: item.tags, provider: item.news!.provider,
    providerColor: item.news!.providerColor, url: item.sources[0].url,
    checkedAt: item.reviewedAt, knowledgeId: item.id,
  })),
  ...CURRENT_CLAUDE_MODELS.map(model => ({
    id: `model-${model.id}`, title: `${model.name}: current API specifications`,
    summary: `API ID ${model.apiId}; ${model.contextWindow / 1000}M context and up to ${model.outputLimit}K output. ${model.priceNote} Read the provider specifications for account and platform availability.`,
    publishedAt: model.releaseDateIso!, tags: ["Anthropic", "Claude", "Model Release"],
    provider: model.provider, providerColor: model.providerColor, url: model.docsUrl, checkedAt: model.lastVerified,
  })),
].map(item => {
  const [year, month, day] = item.publishedAt.split("-").map(Number);
  return { ...item, date: `${MONTH_ABBR[month - 1]} ${year}`, dateNum: year * 100 + month, dateDay: day,
    significance: "major" as const, origin: "primary-checked" as const };
});

// A Praça IA lab publication, not a newly dated Microsoft announcement. Identity
// stays stable across daily rebuilds and links to the existing variance brief.
const [labYear, labMonth, labDay] = varianceReceipt.labResult.created_at.slice(0, 10).split("-").map(Number);
const labNews: NewsItem = {
  id: "lab-fpna-01-variance", title: "Praça IA Lab: a reproducible Power BI variance example",
  date: `${MONTH_ABBR[labMonth - 1]} ${labYear}`, dateNum: labYear * 100 + labMonth, dateDay: labDay,
  summary: `${VARIANCE_COMMENTARY[0].claim} Download the synthetic data, query and HoldingCo cross-check. Tenant and DAX execution remain untested.`,
  tags: ["Power BI", "Finance", "Tested example"], provider: "Praça IA Lab", providerColor: "#ae5a38",
  significance: "notable", origin: "lab-tested", knowledgeId: "power-bi-variance-review",
  url: "https://joaoccaldas.github.io/sintra-ai/knowledge/power-bi-variance-review/",
};
const newsComposition = composeNewsItems([
  labNews,
  ...primaryNews,
  ...LATEST_AI_NEWS.map(item => ({ ...item, origin: "editorial" as const })),
  ...HISTORICAL_AI_NEWS.map(item => ({ ...item, origin: "editorial" as const })),
  ...liveNews.map(item => ({ ...item, origin: "aggregated" as const })),
]);

export const AI_NEWS: NewsItem[] = newsComposition.items;

/** Diagnostic-only summary: never describe heuristic title matches as duplicates. */
export const NEWS_IDENTITY_AUDIT = {
  inputs: newsComposition.inputCount,
  published: AI_NEWS.length,
  exactSuppressed: newsComposition.suppressed,
  possibleRelatedStories: newsComposition.reviewCandidates,
};
export type { NewsItem } from "./newsData";

/** Alias kept for component compatibility. */
export const NEWS_ITEMS = AI_NEWS;

export const NEWS_TAGS: string[] = Array.from(
  new Set(AI_NEWS.flatMap((item) => item.tags))
).sort();

export const MONTH_NAMES = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

/** Formatted date of the most recent item, e.g. "23 Jun 2026". */
export function getLatestNewsDate(): string {
  const latest = [...AI_NEWS].sort(
    (a, b) => b.dateNum - a.dateNum || (b.dateDay ?? 0) - (a.dateDay ?? 0)
  )[0];
  if (!latest) return "";
  if (!latest.dateDay) return latest.date;
  const month = MONTH_NAMES[(latest.dateNum % 100) - 1];
  const year = Math.floor(latest.dateNum / 100);
  return `${latest.dateDay} ${month} ${year}`;
}

export function monthLabel(dateNum: number): string {
  const month = MONTH_NAMES[(dateNum % 100) - 1];
  const year = Math.floor(dateNum / 100);
  return `${month} ${year}`;
}

export function monthSlug(dateNum: number): string {
  const year = Math.floor(dateNum / 100);
  const month = String(dateNum % 100).padStart(2, "0");
  return `${year}-${month}`;
}

export function monthFromSlug(slug: string): number {
  const [year, month] = slug.split("-").map(Number);
  return year * 100 + month;
}

export const CURRENT_MONTH_NUM = Math.max(...AI_NEWS.map((item) => item.dateNum));
export const CURRENT_MONTH_LABEL = monthLabel(CURRENT_MONTH_NUM);

export const CURRENT_MONTH_NEWS: NewsItem[] = AI_NEWS
  .filter((item) => item.dateNum === CURRENT_MONTH_NUM)
  .sort((a, b) => (b.dateDay ?? 1) - (a.dateDay ?? 1));

export interface ArchiveMonth {
  dateNum: number;
  slug: string;
  label: string;
  count: number;
}

export const ARCHIVE_MONTHS: ArchiveMonth[] = (() => {
  const counts = new Map<number, number>();
  AI_NEWS.forEach((item) => {
    if (item.dateNum !== CURRENT_MONTH_NUM) {
      counts.set(item.dateNum, (counts.get(item.dateNum) ?? 0) + 1);
    }
  });
  return [...counts.entries()]
    .sort((a, b) => b[0] - a[0])
    .map(([dateNum, count]) => ({
      dateNum,
      slug: monthSlug(dateNum),
      label: monthLabel(dateNum),
      count,
    }));
})();

export function getNewsForMonth(dateNum: number): NewsItem[] {
  return AI_NEWS
    .filter((item) => item.dateNum === dateNum)
    .sort((a, b) => (b.dateDay ?? 1) - (a.dateDay ?? 1));
}
