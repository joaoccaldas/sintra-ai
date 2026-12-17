import rawData from "@/data/useCases.json";
import { promptText } from "./promptsI18n";
import { slugify, type Category, type Difficulty, type OutputKind, type UseCase } from "./constants";
import { UI } from "./uiText";

export * from "./constants";

// Model names refreshed 2026-12-16 against the Models page (Claude line checked 2026-10-18).
// Model quality shifts quarterly; treat recommendations as starting points.
const LLM_MAP: Record<string, Record<string, { model: string; reason: string }>> = {
  "quick-wins": {
    beginner:     { model: "Claude Haiku 5.5",  reason: "Instant responses for simple, high-frequency tasks" },
    intermediate: { model: "Claude Haiku 5.5",  reason: "Fast and cost-effective for everyday productivity" },
    advanced:     { model: "Claude Sonnet 5.5", reason: "More nuance for complex quick-win workflows" },
    expert:       { model: "Claude Sonnet 5.5", reason: "Full context handling for multi-step daily tasks" },
  },
  "productivity": {
    beginner:     { model: "Claude Haiku 5.5",  reason: "Snappy responses for note-taking and scheduling" },
    intermediate: { model: "Claude Sonnet 5.5", reason: "Balances speed with structured planning output" },
    advanced:     { model: "Claude Sonnet 5.5", reason: "Long context for complex workflow automation" },
    expert:       { model: "Claude Opus 5.5",   reason: "Deep reasoning for intricate operational systems" },
  },
  "writing": {
    beginner:     { model: "Claude Haiku 5.5",  reason: "Fast, fluent copy generation for everyday tasks" },
    intermediate: { model: "Claude Sonnet 5.5", reason: "Superior tone control and long-form writing quality" },
    advanced:     { model: "Claude Sonnet 5.5", reason: "Best-in-class writing with deep contextual nuance" },
    expert:       { model: "Claude Opus 5.5",   reason: "Campaign-level strategic thinking plus brilliant prose" },
  },
  "research": {
    beginner:     { model: "Perplexity",        reason: "Real-time web synthesis for quick research questions" },
    intermediate: { model: "Claude Sonnet 5.5", reason: "Long context; excels at multi-source synthesis" },
    advanced:     { model: "Claude Sonnet 5.5", reason: "Deep literature synthesis with citation precision" },
    expert:       { model: "Claude Opus 5.5",   reason: "Most rigorous reasoning for complex research" },
  },
  "finance": {
    beginner:     { model: "GPT-5.5 Instant",           reason: "Strong at spreadsheets and structured financial data" },
    intermediate: { model: "GPT-5.5 Instant",           reason: "Excellent tabular logic and financial model structuring" },
    advanced:     { model: "Claude Sonnet 5.5", reason: "Long context for multi-document FP&A analysis" },
    expert:       { model: "Claude Opus 5.5",   reason: "Complex cross-functional modeling and strategic trade-offs" },
  },
  "data-analytics": {
    beginner:     { model: "GPT-5.5 Instant",           reason: "Strong data reasoning and chart interpretation" },
    intermediate: { model: "Claude Sonnet 5.5", reason: "Handles complex queries across large datasets" },
    advanced:     { model: "Claude Sonnet 5.5", reason: "Deep BI workflow design and data pipeline reasoning" },
    expert:       { model: "Claude Opus 5.5",   reason: "Autonomous analytics reasoning for enterprise-scale systems" },
  },
  "coding": {
    beginner:     { model: "Claude Haiku 5.5",  reason: "Quick snippets and boilerplate at low latency" },
    intermediate: { model: "Claude Sonnet 5.5", reason: "Strong multi-file coding at mid-tier cost" },
    advanced:     { model: "Claude Sonnet 5.5", reason: "Reliable on complex refactors at mid-tier cost" },
    expert:       { model: "Claude Opus 5.5",   reason: "Deepest architectural reasoning for system design" },
  },
  "creative-ai": {
    beginner:     { model: "GPT-5.5 Instant",           reason: "Multimodal; understands and generates visual briefs" },
    intermediate: { model: "GPT-5.5 Instant",           reason: "Best visual reasoning for creative direction" },
    advanced:     { model: "Claude Sonnet 5.5", reason: "Detailed prompt engineering for generative models" },
    expert:       { model: "Claude Opus 5.5",   reason: "Deep aesthetic reasoning and brand-level thinking" },
  },
  "game-advanced": {
    beginner:     { model: "Claude Sonnet 5.5", reason: "Clear game design explanations and basic scripts" },
    intermediate: { model: "Claude Sonnet 5.5", reason: "Game logic, dialogue systems, and level design" },
    advanced:     { model: "Claude Sonnet 5.5", reason: "Complex game mechanics and AI agent workflows" },
    expert:       { model: "Claude Opus 5.5",   reason: "Deep systems design for advanced game architecture" },
  },
  "security": {
    beginner:     { model: "Claude Sonnet 5.5", reason: "Clear, structured guidance for vendor risk and process questions" },
    intermediate: { model: "Claude Sonnet 5.5", reason: "Strong at structured triage and checklist-driven analysis" },
    advanced:     { model: "Claude Opus 5.5",   reason: "Deep reasoning for incident triage and adversarial scenarios" },
    expert:       { model: "Claude Opus 5.5",   reason: "Most rigorous reasoning for high-stakes security judgment calls" },
  },
};

const DOMAIN_MAP: Record<string, Exclude<Category, "all">> = {
  "Quick Wins":              "quick-wins",
  "Personal Productivity":   "productivity",
  "Communication & Writing": "writing",
  "Research & Analysis":     "research",
  "Finance & FP&A":          "finance",
  "Data & Analytics":        "data-analytics",
  "Software Development":    "coding",
  "Creative AI":             "creative-ai",
  "Design & Creative":       "creative-ai",
  "Game Development":        "game-advanced",
  "Security & Risk":         "security",
};

export const USE_CASES: UseCase[] = (rawData as any[])
  .map((item, idx) => {
    const cat   = DOMAIN_MAP[item.domain] ?? "productivity";
    const skill = (item.skill_level as string).toLowerCase();
    const llmRec = LLM_MAP[cat]?.[skill] ?? { model: "Claude Sonnet 5.5", reason: "Best overall balance of capability and speed" };
    const slug = slugify(item.title); // always from the English title: same URL in every edition
    const { text: local, textLang } = promptText(slug, { title: item.title, prompt: item.prompt, inputs: item.inputs || [], region: item.region });
    return {
      id: idx + 1,
      slug,
      textLang,
      title: local?.title ?? item.title,
      desc: local?.desc ?? (item.best_for || item.outcome || ""),
      category: cat,
      difficulty: skill as UseCase["difficulty"],
      tags: (item.tags as string[]).slice(0, 4),
      prompt: local?.prompt ?? item.prompt,
      source: item.source,
      dateAdded: item.dateAdded ?? "2025-01-01",
      outcome: local?.outcome ?? (item.outcome || ""),
      inputs: local ? local.inputs.map(label => ({ label })) : (item.inputs || []),
      tools: item.tools || [],
      est_time: local?.est_time ?? (item.est_time || ""),
      output_kind: (item.output_kind as OutputKind) || "analysis",
      sample_output: local?.sample_output ?? (item.sample_output || ""),
      best_llm:   item.best_llm   ?? llmRec.model,
      llm_reason: item.llm_reason ?? llmRec.reason,
      confidence:    item.confidence,
      region:        item.region,
      last_verified: item.last_verified,
      related_tools: item.related_tools || [],
    };
  })
  .sort((a, b) => b.dateAdded.localeCompare(a.dateAdded));

export const CATEGORIES: { id: Category; label: string }[] = [
  { id: "all",            label: UI.categories["all"] },
  { id: "quick-wins",     label: UI.categories["quick-wins"] },
  { id: "productivity",   label: UI.categories["productivity"] },
  { id: "writing",        label: UI.categories["writing"] },
  { id: "research",       label: UI.categories["research"] },
  { id: "finance",        label: UI.categories["finance"] },
  { id: "data-analytics", label: UI.categories["data-analytics"] },
  { id: "coding",         label: UI.categories["coding"] },
  { id: "creative-ai",    label: UI.categories["creative-ai"] },
  { id: "game-advanced",  label: UI.categories["game-advanced"] },
  { id: "security",       label: UI.categories["security"] },
];

export const DIFFICULTIES: { id: Difficulty; label: string; color: string }[] = [
  { id: "all",          label: UI.difficulties["all"],          color: "" },
  { id: "beginner",     label: UI.difficulties["beginner"],     color: "#F26D6D" },
  { id: "intermediate", label: UI.difficulties["intermediate"], color: "#F2C46D" },
  { id: "advanced",     label: UI.difficulties["advanced"],     color: "#8FE3D2" },
  { id: "expert",       label: UI.difficulties["expert"],       color: "#9F8CFF" },
];

export const DISCIPLINES = [
  { id: "quick-wins",     label: UI.categories["quick-wins"],        essence: UI.essence["quick-wins"] },
  { id: "productivity",   label: UI.categories["productivity"],       essence: UI.essence["productivity"] },
  { id: "writing",        label: UI.categories["writing"],     essence: UI.essence["writing"] },
  { id: "research",       label: UI.categories["research"],           essence: UI.essence["research"] },
  { id: "finance",        label: UI.categories["finance"],     essence: UI.essence["finance"] },
  { id: "data-analytics", label: UI.categories["data-analytics"],   essence: UI.essence["data-analytics"] },
  { id: "coding",         label: UI.categories["coding"],  essence: UI.essence["coding"] },
  { id: "creative-ai",    label: UI.categories["creative-ai"],  essence: UI.essence["creative-ai"] },
  { id: "game-advanced",  label: UI.categories["game-advanced"],    essence: UI.essence["game-advanced"] },
];

export const DISC_COUNTS: Record<string, number> = Object.fromEntries(
  DISCIPLINES.map(d => [
    d.id,
    USE_CASES.filter(u => u.category === d.id).length,
  ])
);
