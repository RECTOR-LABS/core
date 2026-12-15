<img src="src/app/icon.png" width="72" alt="CORE icon" align="left">

# CORE

*The Next.js platform powering the complete [rectorspace.com](https://rectorspace.com) ecosystem.*

[![Live](https://img.shields.io/badge/live-rectorspace.com-41CFFF?style=flat-square)](https://rectorspace.com)
[![CI](https://github.com/RECTOR-LABS/core/actions/workflows/ci.yml/badge.svg?style=flat-square)](https://github.com/RECTOR-LABS/core/actions/workflows/ci.yml)
[![Next.js](https://img.shields.io/badge/Next.js_16-black?style=flat-square&logo=nextdotjs&logoColor=white)](https://nextjs.org)
[![React](https://img.shields.io/badge/React_19-20232A?style=flat-square&logo=react&logoColor=61DAFB)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Node.js](https://img.shields.io/badge/Node.js-%3E%3D20-3c873a?style=flat-square)](https://nodejs.org)

[Overview](#overview) • [Sections](#sections) • [Get started](#get-started) • [Architecture](#architecture) • [Development](#development) • [Resources](#resources)

## Overview

CORE is a single platform serving as the complete digital presence for RECTOR — portfolio, writings, CVs, and (planned) developer resources under one domain. Content lives in git, deploys are publishes: there is no database, no CMS, and no background workers.

The stack is deliberately lean: Next.js 16 (App Router, RSC, SSG/ISR), React 19, TypeScript, Tailwind CSS v4 with CSS-first `@theme` tokens, and self-hosted JetBrains Mono. Live GitHub data (repos, contributions) is fetched through the GitHub API and cached with hourly ISR, degrading gracefully without a token.

> [!TIP]
> New to the codebase? Start with [`AGENTS.md`](AGENTS.md) — it maps every key file and the non-standard Next.js 16 conventions this repo relies on.

## Sections

One domain, route-based sections. Every new section follows the same file-based content + loader pattern — mirror [`src/lib/content/posts.ts`](src/lib/content/posts.ts) over `content/<section>/*.md`.

| Section | Route | Purpose | Status |
|---|---|---|---|
| Homepage | `/` | Identity hub & project showcase | **Live** |
| Work | `/work`, `/work/:slug` | Story-driven project narratives | **Live** |
| Journal | `/journal`, `/journal/:slug` | File-based markdown blog | **Live** |
| Apply | `/apply/*` | Targeted CVs (noindex) | **Live** |
| Labs | `/labs` | Experiments & learning projects | Planned |
| Cheatsheet | `/cheatsheet` | Developer reference & notes | Planned |
| Dakwa / Quran | `/dakwa`, `/quran` | Da'wah & Quranic resources | Planned |

## Get started

Prerequisites: Node.js 20+ (22 recommended) and git. An optional GitHub token enables live repo/contribution data on the homepage.

```bash
git clone https://github.com/RECTOR-LABS/core.git
cd core
npm install
```

Optional — GitHub data for the homepage (read-only public scope):

```bash
echo "GITHUB_TOKEN=ghp_xxx" > .env.local
npm run dev        # http://localhost:3000
```

> [!NOTE]
> Without `GITHUB_TOKEN` the homepage still renders — repo and contribution data degrade gracefully. This behavior is unit-tested.

### Commands

| Command | Purpose |
|---|---|
| `npm run dev` | Dev server (Turbopack) |
| `npm run build` | Production build (set `GITHUB_TOKEN` for live repo data) |
| `npm run start` | Serve the production build |
| `npm test` | Vitest suite |
| `npm run test:watch` | Vitest in watch mode |
| `npm run lint` | ESLint |
| `npx tsc --noEmit` | Typecheck |
| `npm run resume:pdf` | Render the resume PDF |

CI runs lint, typecheck, test, and build on every push (`.github/workflows/ci.yml`).

## Architecture

```
src/
  app/                    # App Router routes (RSC by default; client islands opt in with "use client")
    layout.tsx            # Root metadata (metadataBase = SITE_URL) + fonts + VersionFooter
    page.tsx              # Homepage — RSC + ISR, revalidate 3600
    globals.css           # Tailwind v4 @theme tokens + component CSS
    og-image.png/route.ts # OG image route handler (Satori)
    sitemap.ts, robots.ts # Indexable routes (/apply excluded)
    work/ journal/ apply/
  lib/
    site.ts               # SITE_URL — single source of truth
    seo.ts                # pageMetadata(): shared title/canonical/OG/Twitter
    og/render.tsx         # Satori OG composition
    content/              # File loaders: posts, works, achievements, hackathons, resume, superteam
    github/               # repos, contributions, tech-stack (needs GITHUB_TOKEN)
    version.ts format.ts repo-time.ts
  components/
    home/ islands/ ui/ Markdown/ VersionFooter/
content/{work,journal}/*.md   # YAML front matter + markdown body
data/*.yml                    # achievements, hackathons, resume
scripts/                      # gen-version.mjs, generate-resume-pdf.mjs
```

Key design decisions:

- **File-based content, no CMS.** Work stories and journal posts are markdown with YAML front matter, loaded by framework-agnostic loaders in `src/lib/content/`. Publishing = commit + deploy. `process.cwd()` at build/runtime is the repo root; loaders read `content/`, `data/`, and `public/` from there.
- **Live GitHub data via ISR.** `src/lib/github/` fetches repos and contributions; the homepage and `/work` index revalidate hourly. No cron, no workers — and a missing token degrades gracefully.
- **SEO parity by construction.** `src/lib/seo.ts` single-sources every page's title, canonical, Open Graph, and Twitter card; the OG image is generated with `next/og` at `/og-image.png`, with `sitemap.ts` and `robots.ts` completing the picture.
- **Design system in CSS.** Warm NFT-inspired theme via Tailwind v4 `@theme` tokens in `globals.css` — Soft Cream `#FFF7E1`, Deep Brown `#3B2C22`, Sky `#41CFFF` — with WCAG-AA darkened text tokens. Full spec: [`docs/DESIGN_SYSTEM.md`](docs/DESIGN_SYSTEM.md).
- **Next.js 16 specifics.** Dynamic route `params` is an awaited Promise, metadata merges layout → page, Tailwind v4 is CSS-first with no `tailwind.config.js`, and `next.config.ts` enables `experimental.inlineCss` to cut render-blocking CSS. Read `node_modules/next/dist/docs/` before writing Next-specific code.

> [!IMPORTANT]
> This is Next.js 16 — APIs and conventions differ from older releases. Check the bundled docs in `node_modules/next/dist/docs/` before writing framework code.

## Development

Testing is co-located: loaders, SEO helpers, and components carry their own `*.test.ts(x)` files (Vitest + Testing Library), with Playwright available for browser flows. Keep CI green with:

```bash
npm run lint && npx tsc --noEmit && npm test && npm run build
```

Branches follow `feat/…`, `fix/…`, `docs/…`; commits are atomic (`<type>: <description>`).

More documentation lives in [`docs/`](docs/) — deployment, DNS, the CV system, and the design system.

## Resources

- [rectorspace.com](https://rectorspace.com) — the live site
- [Project story](https://rectorspace.com/work/core) — how CORE was built
- [RECTOR LABS](https://github.com/RECTOR-LABS) — the organization
- [Next.js documentation](https://nextjs.org/docs) · [Tailwind CSS v4](https://tailwindcss.com) · [Vercel](https://vercel.com/docs)

---

CORE began as a Rails 8 monolith (Nov 2025) and was rewritten as a Next.js 16 app on Vercel in June 2026 — parity-first, zero downtime. Built with Bismillah, with Ihsan (excellence) and Amanah (responsibility).
