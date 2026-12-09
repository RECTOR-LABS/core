---
title: "OpenCode Go, Ranked: 30 Models, One Intelligence Index, and the Quota Column I Read Backwards"
slug: opencode-go-models-ranked-2026
date: 2026-12-09
summary: "OpenCode's $10 Go plan ships 30 models and no real answer to 'which one should I code with?' I scored every model against Artificial Analysis' Intelligence Index, sorted them ascending, then weighed the top of the list against the coding benchmarks and the plan's quotas — and caught myself reading the allowance table upside down. Full ranking, the value pick, and two traps in the data."
tags: [ai, llms, benchmarks, opencode, artificial-analysis]
draft: false
---

![OpenCode Go's 25 scored models ranked by Artificial Analysis Intelligence Index, ascending from Kimi K3 at 17.4 to Gemini 4 Argon at 50.5, with Kimi K3.1 Pro highlighted as best value for coding](/images/opencode-go-ranked.svg)

"Which model should I actually use on OpenCode Go?" The plan is $10 a month for 30 models, and the pricing page doesn't answer it — it lists models and request allowances, not how good any of them are. So I pulled the numbers myself: every Go model scored against the Artificial Analysis Intelligence Index, sorted ascending, then weighed against the coding benchmarks and the plan's quotas.

> **TL;DR** — Ceiling: **Gemini 4 Argon** at 50.5. Best value for daily coding: **Kimi K3.1 Pro** — the top agentic-coding score on the plan and four times the baseline monthly allowance. Five of the 30 models have no AA score at all.

## How I got the numbers

- **Model list** — straight from OpenCode's Go page: 30 models, shared between Go ($10/mo) and Go Plus ($40/mo), usable in OpenCode, Claude Code, Codex and Pi.
- **Scores** — from the dataset Artificial Analysis embeds in every page (a Next.js RSC flight payload). One catch: the `/models` leaderboard ships only **30 of the ~130 models AA has evaluated**, one tier per family. For every Go model missing from it, I fetched its own model page and merged.
- **Cross-checks** — every value matched against the page's own narrative ("X scores N on the Intelligence Index"), and every "not on AA" claim checked against AA's full 553-release index instead of guessed URLs.

## The full ranking

All 25 scored Go models, **ascending**. Intelligence Index v5.0.2 is a 0–100 composite of nine evaluations; higher is better. "AA entry" links the exact variant AA measured, at its headline effort — Max wherever the model has effort levels; the link names the effort when it isn't. OpenCode doesn't publish which effort level it serves.

| # | Go model | AA entry | Index |
|---|---|---|---:|
| 1 | Kimi K3 | [Kimi K3 (Low)](https://artificialanalysis.ai/models/kimi-k3) | 17.4 |
| 2 | Beam | [Beam 1.0](https://artificialanalysis.ai/models/reflection-beam) | 17.7 |
| 3 | MiniMax-M3 | [MiniMax-M3](https://artificialanalysis.ai/models/minimax-m3) | 19.0 |
| 4 | DeepSeek V4 Pro | [V4 Pro 0813](https://artificialanalysis.ai/models/deepseek-v4-pro) | 23.1 |
| 5 | GPT-5.6 Luna | [GPT-5.6 Luna](https://artificialanalysis.ai/models/gpt-5-6-luna) | 23.8 |
| 6 | Hy4 flash | [Tencent Hy4 Flash](https://artificialanalysis.ai/models/tencent-hy4-flash) | 24.3 |
| 7 | MiMo-V2.6-Flash | [MiMo-V2.6-Flash](https://artificialanalysis.ai/models/mimo-v2-6-flash) | 26.8 |
| 8 | GLM-5.3-Flash | [GLM-5.3-Flash](https://artificialanalysis.ai/models/glm-5-3-flash) | 27.7 |
| 9 | GPT-6 Luna | [GPT-6 Luna](https://artificialanalysis.ai/models/gpt-6-luna) | 27.9 |
| 10 | Qwen3.8 Flash | [Qwen3.8-Flash-Next](https://artificialanalysis.ai/models/qwen3-8-flash-next) | 28.5 |
| 11 | MiniMax M3.1 Flash | [MiniMax-M3.1-Flash](https://artificialanalysis.ai/models/minimax-m3-1-flash) | 29.1 |
| 12 | MiMo-V2.6-Pro | [MiMo-V2.6-Pro](https://artificialanalysis.ai/models/mimo-v2-6-pro) | 29.9 |
| 13 | GLM-5.3 | [GLM-5.3](https://artificialanalysis.ai/models/glm-5-3) | 31.6 |
| 14 | DeepSeek V4.1 Flash 1017 | [V4.1 Flash 1017](https://artificialanalysis.ai/models/deepseek-v4-1-flash-1017) | 32.4 |
| 15 | Qwen3.8 Max | [Qwen3.8 Max (0902)](https://artificialanalysis.ai/models/qwen3-8-max) | 33.7 |
| 16 | Hy4 | [Tencent Hy4](https://artificialanalysis.ai/models/tencent-hy4) | 34.6 |
| 17 | Grok 4.7 | [Grok 4.7 (Xhigh)](https://artificialanalysis.ai/models/grok-4-7) | 35.4 |
| 18 | Claude Haiku 5.5 | [Claude Haiku 5.5](https://artificialanalysis.ai/models/claude-haiku-5-5) | 36.5 |
| 19 | Muse Spark 1.3 | [Muse Spark 1.3](https://artificialanalysis.ai/models/muse-spark-1-3) | 36.6 |
| 20 | Step 5 | [Step 5](https://artificialanalysis.ai/models/step-5) | 40.4 |
| 21 | GLM-5.4 | [GLM-5.4](https://artificialanalysis.ai/models/glm-5-4) | 41.7 |
| 22 | Qwen4 Max | [Qwen4 Max](https://artificialanalysis.ai/models/qwen4-max) | 42.8 |
| 23 | Kimi K3.1 Pro | [Kimi K3.1 Pro](https://artificialanalysis.ai/models/kimi-k3-1-pro) | 46.6 |
| 24 | MiniMax M4 | [MiniMax-M4](https://artificialanalysis.ai/models/minimax-m4) | 46.7 |
| 25 | Gemini 4 Argon | [Gemini 4 Argon (High)](https://artificialanalysis.ai/models/gemini-4-argon) | 50.5 |

Three rows need a footnote:

- **Kimi K3** — only its Low effort is measured. Max is null on AA, and null is not zero.
- **Beam** — Go lists no version; mapped to AA's Beam 1.0.
- **Qwen3.8 Flash** — AA's release index has no exact match. Flash-Next is its only scored Qwen3.8 Flash-type entry, so that's the proxy.

**The five without a score:**

| Go model | Status on AA |
|---|---|
| Qwen3.7 Plus | Listed, Intelligence Index N/A |
| Muse Spark 1.2 | Listed, deprecated, N/A |
| LongCat-2.5 | No matching release — AA's LongCat 2.0 and Flash Lite are both N/A too |
| Iceman | Absent from the 553-release index |
| SubQ Savant 1.4 | Absent from the 553-release index |

## Best value for daily coding

The Intelligence Index is a general composite. Coding inside an agent loop is a narrower job, so I pulled the coding benchmarks for the same models and lined them up with what Go actually lets you use. **TB** is Terminal-Bench 4.1 (agentic terminal tasks), **FC** is FrontierCode-AA 2.0, **Eng** is the Engineering Index and **II** is the Intelligence Index. The last two figures are Go's requests per 5 hours and its monthly allowance.

- **Kimi K3.1 Pro** — TB **68.2%** · FC 25.5% · Eng 51.0 · II 46.6 · 588 req / 5 hr · **$60**
- **MiniMax M4** — TB 56.1% · FC 32.9% · Eng 50.7 · II 46.7 · 790 req / 5 hr · $15
- **Qwen4 Max** — TB 47.5% · FC 26.5% · Eng 50.0 · II 42.8 · 463 req / 5 hr · $15
- **GLM-5.4** — TB 46.5% · FC 28.2% · Eng 48.5 · II 41.7 · 198 req / 5 hr · $15
- **Step 5** — no coding benchmarks on AA · II 40.4 · 1,700 req / 5 hr · $60
- **Hy4** — TB 37.9% · FC 31.2% · Eng 41.1 · II 34.6 · 2,710 req / 5 hr · $60
- **Claude Haiku 5.5** — TB 33.3% · FC **34.9%** · Eng 42.6 · II 36.5 · 3,850 req / 5 hr · $15
- **DeepSeek V4.1 Flash 1017** — TB 32.3% · FC 28.2% · Eng 37.5 · II 32.4 · 43,300 req / 5 hr · **$100**
- **Gemini 4 Argon** — no coding benchmarks on AA · II 50.5 · 142 req / 5 hr · $15

Below this tier, Go's cheap seats are weak at terminal work: Grok 4.7 at 24.2%, GPT-6 Luna at 12.6% and Beam at 3.0% on Terminal-Bench. Fine for chat, not for an agent loop.

Read the last two figures as a pair. Go meters every model on shared 5-hour, weekly and monthly limits, and the monthly figure is a **dollar-denominated usage allowance** — higher is more generous, and Go Plus raises every one of them.

**The pick: Kimi K3.1 Pro.** It posts the best Terminal-Bench score on the plan — 68.2%, top of AA's leaderboard and level with Gemini 4 Carbon, Gemini 4 Neon and Claude Sonnet 5.5 — in the same Intelligence Index class as MiniMax M4 (46.6 vs 46.7) and with four times its monthly allowance. FrontierCode is the one crack in the case: there it's mid-pack at 25.5%, behind Haiku 5.5 (34.9%) and M4 (32.9%). Terminal-Bench is closer to what an agent loop does all day, so it gets my weight — but M4 is the hedge if that split worries you. M4's requests are also about 25% cheaper, which is where its higher burst rate comes from (790 vs 588 per 5 hours), yet at equal daily volume the $60 allowance sustains roughly three times M4's usage before either limit binds. The exact crossover needs per-request pricing OpenCode doesn't publish.

- **MiniMax M4** — the hedge: same intelligence class, faster burst, $15 monthly allowance.
- **Step 5** — long sessions: 1,700 requests per 5 hours at $0.69 per Intelligence Index task on AA.
- **Gemini 4 Argon** — escalation only: 142 requests per 5 hours at $7.06–8.63 per task.
- **DeepSeek V4.1 Flash 1017** — the firehose: 43,300 requests per 5 hours on a $100 allowance.
- **Beam** — free and unlimited. Don't burn Go quota on throwaway tasks.

## Two traps in the data

**I read the quota column backwards.** My first pass called MiniMax M4's $15 "the cheapest cap," as if a small allowance were a perk. It's the opposite — and the tell was on the same page: Go Plus raises every figure and is sold as "higher limits and fewer interruptions." Fixing the direction flipped the verdict from M4 to K3.1 Pro. Rule: before calling a small number an advantage, check which way the upsold tier moves it.

**The extraction script failed silently.** AA's model pages embed two arrays: the global leaderboard (about 32 rows) and the model's own cluster (2 rows). My script picks the highest-scoring array, so a per-model fetch returned the generic leaderboard — exit code 0, JSON written, wrong data. Forcing it to list its candidates exposed the cluster, and the fix is filed. Rule: a silent wrong answer is worse than a crash.

## The short version

- Daily driver: **Kimi K3.1 Pro**
- Burst or overflow: **MiniMax M4**
- Long sessions: **Step 5**
- Hard problems, rarely: **Gemini 4 Argon**
- Throwaway tasks: **Beam** (free)

Same lesson as the audit work: a leaderboard is a starting point, not a source of truth. Check what the column means before you rank by it.

---

*Method: one extraction pass over Artificial Analysis' page payloads, every value cross-checked against the page narrative and the full release index. Scores and allowances current as of December 9, 2026 — AA re-runs benchmarks every six hours and OpenCode rotates models, so both move. Intelligence Index data: [Artificial Analysis](https://artificialanalysis.ai/models). Allowances: [OpenCode Go](https://opencode.ai/console/go).*
