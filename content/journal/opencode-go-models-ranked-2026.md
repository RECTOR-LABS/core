---
title: "OpenCode Go, Ranked: 30 Models, One Intelligence Index, and the Quota Column I Read Backwards"
slug: opencode-go-models-ranked-2026
date: 2026-12-09
summary: "OpenCode's $10 Go plan ships 30 models and no real answer to 'which one should I code with?' I scored every model Artificial Analysis has evaluated — 25 of the 30 — against its Intelligence Index, sorted them ascending, then weighed the top of the list against the coding benchmarks and the plan's quotas — and caught myself reading the allowance table upside down. Full ranking, the value pick, and three traps in the data."
tags: [ai, llms, benchmarks, opencode, artificial-analysis]
draft: false
---

![OpenCode Go's 25 scored models ranked by Artificial Analysis Intelligence Index, ascending from Kimi K3 at 17.4 to Gemini 4 Argon at 50.5, with Kimi K3.1 Pro and MiniMax M4 highlighted](/images/opencode-go-ranked.svg)

"Which model should I actually use on OpenCode Go?" The plan is $10 a month for 30 models, and the pricing page doesn't answer it — it lists models and request allowances, not how good any of them are. So I pulled the numbers myself: every Go model AA has evaluated, scored against the Artificial Analysis (AA) Intelligence Index and sorted ascending, then weighed against the coding benchmarks and the plan's quotas.

> **TL;DR** — Ceiling: **Gemini 4 Argon** at 50.5. Best value for a daily driver: **Kimi K3.1 Pro** — first on Terminal-Bench 4.1 and four times the baseline monthly allowance. **MiniMax M4** if you'd rather have the better repository-coding score. Five of the 30 models have no AA score at all.

## How I got the numbers

- **Model list** — straight from OpenCode's Go page: 30 models, shared between Go ($10/mo) and Go Plus ($40/mo), usable in OpenCode, Claude Code, Codex and Pi.
- **Scores** — from the dataset Artificial Analysis embeds in every page (a Next.js RSC flight payload). One catch: the `/models` leaderboard ships only **30 of the ~130 models AA has evaluated**, one tier per family. For every Go model missing from it, I fetched its own model page and merged.
- **Cross-checks** — every Intelligence Index value matched against the headline on the model's own page ("X scores N on the Intelligence Index"), every coding score against that model's benchmark list, and every "not on AA" claim checked against AA's full 553-release index instead of guessed URLs.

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

The Intelligence Index is a general composite. Coding inside an agent loop is a narrower job, so I pulled AA's two agentic coding benchmarks for the same models and lined them up with what Go actually lets you use. Terminal-Bench 4.1 is 66 terminal tasks across software, machine learning, science, operations, security, hardware and media. FrontierCode-AA 2.0 is Cognition's benchmark of 132 changes to real open-source repositories, graded on whether a maintainer would merge them. Sorted by Terminal-Bench score — the rows are the six models above 40 on the Intelligence Index, the plan's top three on FrontierCode, and two volume picks: GLM-5.3 for the plan's largest allowance, and DeepSeek V4.1 Flash 1017 for pairing a $100 allowance with 43,300 requests per 5 hours.

| Model | Terminal-Bench 4.1 | FrontierCode 2.0 | Engineering | Index | Req / 5h | Monthly allowance |
|---|---:|---:|---:|---:|---:|---:|
| **Kimi K3.1 Pro** | **68.2%** | 25.5% | 51.0 | 46.6 | 588 | **$60** |
| Gemini 4 Argon | 58.1% | 25.7% | 57.4 | 50.5 | 142 | $15 |
| MiniMax M4 | 56.1% | 32.9% | 50.7 | 46.7 | 790 | $15 |
| Qwen4 Max | 47.5% | 26.5% | 50.0 | 42.8 | 463 | $15 |
| GLM-5.4 | 46.5% | 28.2% | 48.5 | 41.7 | 198 | $15 |
| Step 5 | 44.4% | 25.1% | 47.8 | 40.4 | 1,700 | $60 |
| GLM-5.3 | 40.9% | 21.6% | 37.5 | 31.6 | 2,640 | **$200** |
| Hy4 | 37.9% | 31.2% | 41.1 | 34.6 | 2,710 | $60 |
| Claude Haiku 5.5 | 33.3% | **34.9%** | 42.6 | 36.5 | 3,850 | $15 |
| DeepSeek V4.1 Flash 1017 | 32.3% | 28.2% | 37.5 | 32.4 | 43,300 | $100 |

None of Go's 30,000-plus-request seats breaks 34% on Terminal-Bench: Hy4 flash at 17.2%, MiMo-V2.6-Flash at 23.7%, Beam at 3.0%. Fine for chat, not for an agent loop.

Read the last two columns as a pair. Go meters every model on shared 5-hour, weekly and monthly limits, and the monthly figure is a **dollar-denominated usage allowance** — higher is more generous, and Go Plus raises every one of them. Which limit bites first depends on per-request pricing OpenCode doesn't publish, so I won't pretend to compute it.

**My pick for a daily driver: Kimi K3.1 Pro — on the strength of its allowance, not a clean coding win.** The plan's top two split the coding benchmarks. K3.1 Pro is first on AA's whole Terminal-Bench 4.1 leaderboard at 68.2%, two points clear of GPT-6.2 Astra and Gemini 4 Carbon and twelve ahead of M4. M4 is the better repository coder: 32.9% on FrontierCode, second on the plan to Claude Haiku 5.5, where K3.1 Pro's 25.5% is tenth of the 25 — nine Go models score higher. The two sit in the same Intelligence and Engineering class. For sustained daily use, four times the monthly allowance decides it for me. If your work is mostly repository changes, or your usage is bursty and light, take M4.

- **MiniMax M4** — the repository-coding pick, and the burst alternative: same class as K3.1 Pro, faster burst, $15 monthly allowance.
- **Step 5** — long sessions: 1,700 requests per 5 hours at $0.69 per Intelligence Index task on AA.
- **Gemini 4 Argon** — escalation only: second on Go for Terminal-Bench, but 142 requests per 5 hours at $7.06–8.63 per task.
- **DeepSeek V4.1 Flash 1017** — volume with respectable coding scores: 43,300 requests per 5 hours on a $100 allowance.
- **GLM-5.3** — the volume play: the plan's largest allowance, for long grinding runs at a lower intelligence tier.
- **Beam** — free and unlimited. Don't burn Go quota on throwaway tasks.

## Three traps in the data

**I read the quota column backwards.** My first pass called MiniMax M4's $15 "the cheapest cap," as if a small allowance were a perk. It's the opposite — and the tell was on the same page: Go Plus raises every figure and is sold as "higher limits and fewer interruptions." Fixing the direction flipped the verdict from M4 to K3.1 Pro. Rule: before calling a small number an advantage, check which way the upsold tier moves it.

**The leaderboard is a subset, and I trusted it twice.** `/models` keeps one tier per family, and every model page embeds the global leaderboard next to a two-row cluster of its own. My script picked the bigger array, so per-model fetches returned the generic leaderboard — exit code 0, JSON written, wrong data. And two models I'd written off as having "no coding benchmarks," Step 5 and Argon, had them on their own pages the whole time. Forcing the script to list its candidates exposed the cluster; the bug is filed. Rule: absence on a subset isn't absence, and a silent wrong answer is worse than a crash.

**I weighted the wrong benchmark.** My first verdict leaned on Terminal-Bench as "closer to an agent loop." The methodology says otherwise: it's general terminal work across seven domains, while FrontierCode is merge-graded changes to real repositories. K3.1 Pro's lead is real, but it's a terminal lead. Rule: read what a benchmark measures before you rank by it.

## The short version

- Daily driver: **Kimi K3.1 Pro**
- Repository work or bursty use: **MiniMax M4**
- Long sessions: **Step 5**
- Hard problems, rarely: **Gemini 4 Argon**
- Throwaway tasks: **Beam** (free)

Same lesson as the audit work: a leaderboard is a starting point, not a source of truth. Check what the column means, and what the benchmark measures, before you rank by it.

---

*Method: one extraction pass over Artificial Analysis' page payloads; every Intelligence Index value checked against the headline on its model page, every coding score against that model's benchmark list. Scores and allowances current as of December 9, 2026 — AA re-runs benchmarks every six hours and OpenCode rotates models, so both move. Intelligence Index data: [Artificial Analysis](https://artificialanalysis.ai/models). Allowances: [OpenCode Go](https://opencode.ai/console/go).*
