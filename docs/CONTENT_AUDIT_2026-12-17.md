# Content audit — 17 Dec 2026 (phase 2c)

Scope: prompt library (`src/data/useCases.json`, 262 prompts), Brazilian tax and legal figures, tool and model facts. This records what was checked, what changed, and what was left for the owner on purpose.

## 1. Prompts that recommend old models

| Check | Result |
|---|---|
| `best_llm` values | Only Claude Opus 5.5 (17) and Claude Sonnet 5.5 (11); the other 234 prompts name no model. The phase 2a refresh had already replaced the old recommendations. |
| Old model names in any prompt field | 1 left: a diagram in *AI-Powered Financial Analysis Pipeline* said "Claude / GPT-4". **Changed** to "Claude / GPT". |

The "21 prompts with old models" figure from the critical evaluation predates the phase 2a refresh. It no longer holds.

## 2. Brazilian tax and legal figures

Sources checked 17/12/2026. The secondary sources agree with each other. Confirm against gov.br or Receita Federal before quoting a figure as final.

| Figure on the site | Status | Basis |
|---|---|---|
| MEI annual limit R$ 81.000 (*Guia de Abertura de MEI*) | Correct for 2026. The sample already says to confirm it on the Portal do Empreendedor. | [Contmatic](https://simplifique.contmatic.com.br/blogs/mei-2026-limite-faturamento-o-que-muda), [Patrimo](https://www.patrimo.app/tabelas/mei-das-2026) |
| MEI DAS = 5% of the minimum wage + R$ 5 ISS / R$ 1 ICMS | Correct. That is R$ 81,05 on a minimum wage of R$ 1.621, so a DAS of R$ 82,05–87,05. The site states the rule, not a fixed amount, so no change. | same |
| IRPF prompt: headed "IRPF 2025", no mention of the 2026 reform, `last_verified` 2026-05-24 | **Updated.** The heading is now "IRPF 2026 (ano-base 2025)" and the "solteiro" vs "dois filhos" contradiction is fixed. Added a note on Lei 15.270/2025: income up to R$ 5.000/month exempt from Jan 2026, partial reduction up to R$ 7.350, which affects the 2027 return. Source and `last_verified` updated. The deduction limits shown (R$ 2.275,08 per dependent, R$ 3.561,50 education, 12% PGBL) are unchanged. | [Trivium](https://triviumcontabil.com.br/irpf-2026-nova-tabela-isencao-ate-r-5-mil-e-o-que-muda-para-empreendedores/), [Patrimo](https://www.patrimo.app/tabelas/imposto-de-renda-2026), [Icatu](https://blog.icatuseguros.com.br/meu-dinheiro/imposto-de-renda/tabela-imposto-de-renda-2026/) |
| Juizado Especial: 40 minimum wages, no lawyer up to 20 | Correct. **Added the source**: Lei 9.099/1995, arts. 3 and 9. | statute |
| NFS-e: ISS in São Paulo 2–5% | Correct. The prompt already says to check the rate for the specific service code. | — |
| Pix night-time limit R$ 1.000 for individuals | Matches the BCB rule. Already sourced. | — |

## 3. Sources for unsourced prompts

129 of 262 prompts have no `source`. **No sources were added, on purpose.** Two reasons:

- "Most viewed" needs the Plausible dashboard (`src/app/layout.tsx` loads plausible.io), which isn't readable from the repo, so traffic couldn't be used to pick prompts. The 50 prompts translated first were chosen by category coverage. Export the top pages from Plausible to prioritise.
- The unsourced prompts are generic templates (*Meeting Prep*, *Email Templates*, *Slide Content*…) added in the initial commits without attribution. There is no external source to cite, and inventing one would be worse than leaving the field empty.

**Owner decision needed:** if these were written in-house, label them "Praça IA — prompt original", as *Organizador da DASN-SIMEI* already is. If any were adapted from a course, a video or a newsletter, credit that instead. 36 of them are among the first 50 translated prompts.

## 4. Stale tool and model facts (noted, not changed)

| Where | Issue | Suggested action |
|---|---|---|
| `modelsData.ts`: GPT-4o, GPT-4o mini, Mistral Large 2 | Listed as `available`, `lastVerified` 2026-05-01, and still in the comparison table. | Re-check each provider's deprecation page. Mark as `deprecated` or move to a "legacy" group. |
| `toolsData.ts`: Le Chat description names Mistral Large 2; Midjourney names v6.1 | Older model names in descriptions. | Refresh at the next tool review. The PT/ES translations follow the English text. |
| `toolsData.ts`: Qwen | The English text says "expected June 2026". The PT/ES text now says "announced for mid-2026, check the current status". | Update the English source once the release status is confirmed. |
| `newsData.ts`, `researchData.ts`, `timelineData.ts` | Mention older models. | No change: these are dated historical entries. |

## 5. Tool prices in reais

The PT edition shows US$ prices with an approximate R$ value, using the BCB PTAX selling rate of 16/12/2026 (R$ 5,7691, [source](https://www.piranot.com.br/2026/12/16/noticias/economia/dolar-ptax-fecha-em-r-57691-nesta-quarta-feira-16-12-2026-veja-a/)). The rate and date live in `USD_BRL` in `src/lib/toolsI18n.ts`; update both together. The note on the page says IOF and taxes are not included.

The "Interface em português" badge covers 9 tools. The list comes from the editor's knowledge of each product's language settings and was **not re-checked live**. Add a tool only after confirming it in that tool's settings menu.

## 6. Correction: false "PL 2338 passed" news items

Three news items in `src/lib/newsData.ts` said the Câmara **passed** PL 2338 on 27 May 2026 and that it was heading for presidential signature. A fourth framed expert warnings as coming "after the Chamber vote". The Câmara's official record ([ficha de tramitação](https://www.camara.leg.br/proposicoesWeb/fichadetramitacao?idProposicao=2487262)) shows no vote on the merits. Plenary urgency was approved on 16/12/2026, and the merits vote was still pending at review time. The cited sources were law-firm and press previews of a vote *scheduled* for 27 May.

Corrected in place (ids kept so links still work, `checkedAt: 2026-12-17`):

- `brazil-marco-legal-ia-camara-approved-may2026`
- `brazil-ai-law-2338-passed-chamber`
- `brazil-ai-law-final-legislative-stage-2026`

All three are retitled "Correction: …", downgraded from landmark to notable, re-sourced to the Câmara record, and their recommendations to act on an "approved" law were removed. `brazil-ai-startup-chilling-effect-warnings` is reworded to "ahead of the vote then scheduled". The pre-correction file is kept outside the repo, and `scripts/tests/regulation-hub.test.ts` now fails if a news item claims passage again.

**Process gap:** these items appear to come from automated news ingestion that took "vote scheduled" for "vote held". Before ingesting legislative items, compare them against the official record.

## 7. Open: tool detail pages carry the directory's JS (~250 KB)

Diagnosed 17/12/2026 in phase 2d, not fixed. In `.next/server/app/tools/[slug]/page_client-reference-manifest.js` the shared `Header` client module is mapped to the chunk list of the `/tools/` directory page: framer-motion, the full tool table and `app/tools/page`. Next merges the client-reference manifests of routes under one path segment, so every `/tools/<id>/` page loads those chunks. The build manifest itself lists only 6 small chunks for that route.

Tried, with no effect, and reverted:
- moving the directory into a route group `(directory)/tools`;
- loading `ToolsDirectoryPage` with `next/dynamic`.

Options to evaluate:
- make the directory client component lighter, e.g. pass tool data as props from the server page instead of importing `toolsData` in client components;
- check whether a newer Next version changes the merge.

Measured impact: the live tool page is ~704 KB of JS, against ~470 KB on pages without the issue.

## 8. Console error "An unknown error occurred when fetching the script"

Not a site bug. It comes from service-worker registration in the Claude app's embedded browser: the same page fetches `/sintra-ai/sw.js` fine (200, `application/javascript`), but registration fails in that browser. `ServiceWorkerRegister` already catches the rejection; Chromium logs it anyway. Re-check in a regular Chrome if it ever shows up in real-user reports.
