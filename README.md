# ترب‌صنعت | TorobSanaat

**AI-powered manufacturing answer engine, real Iranian workshop & industrial-zone directory, and industrial mentorship platform.**

- **Live Product:** [https://torob-sanaat.moeinabolhasanib.workers.dev](https://torob-sanaat.moeinabolhasanib.workers.dev)
- **Challenge:** [Torob AI Product Engineer Challenge](https://jobs.torob.com/ai-product-engineer) (`ترب ... رو بساز`)

---

## Why Manufacturing?

On **Torob**, shoppers search for a known, standardized consumer SKU (e.g., *iPhone 15 128GB*) and compare **price and seller trust**.

In Iran's manufacturing ecosystem, that model breaks down immediately—because **there is no SKU**:
1. **Messy, fragmented supply:** Thousands of capable workshops across industrial towns (شمس‌آباد، عباس‌آباد، پایتخت، پرند، نصیرآباد، شادآباد، چهاردانگه، خاوران، سیمین‌دشت، اشتهارد، جی، مورچه‌خورت، شهید سلیمی تبریز، توس مشهد، بزرگ شیراز) advertise on Instagram, Divar, static yellow pages, or word-of-mouth—without structured machine specs, tolerances, or batch limits.
2. **The Unknown-SKU Gap:** Product designers, hardware startups, and small manufacturers often have a *part or idea* (e.g., *"۵۰ قاب آلومینیومی ضدآب برای دستگاه الکترونیکی"*) rather than a machine name. Choosing the wrong manufacturing method (e.g., ordering an injection mold for 50 aluminum units instead of CNC + anodizing) wastes tens of millions of Tomans.
3. **Pure Discovery Fits Better Than Heavy Middlemen:** Buyers and workshop masters (`استادکارها`) in Iran prefer direct negotiation over phone/WhatsApp after verifying machine capabilities. What is missing is **fast, structured discovery, grounded AI manufacturing guidance, and direct handoff**.

---

## What Is Built & Live

**TorobSanaat (ترب‌صنعت)** combines three connected layers in a Persian RTL web app deployed on **Cloudflare Workers + Workers AI + Cloudflare D1**:

1. **Single-Page AI Answer Engine (`/` & `/mentors`):**
   - Full-height expandable chat powered by **Cloudflare Workers AI (`@cf/meta/llama-3.3-70b-instruct-fp8-fast`)** with automatic fallback (`llama-3.1-8b-instruct-fast` + client-side deterministic engine).
   - Retrieves top-K matching workshops live from **Cloudflare D1 (`torob-sanaat-db`)** so the LLM is strictly grounded in real catalog records—never hallucinating fake workshops, prices, or contacts.
   - Returns descriptive 3–4 sentence Persian engineering guidance (process selection, pre-order DFM tips, mentor advice) alongside **both** matching workshop cards and matching mentor cards (plus industrial zone cards when asked).
   - Enforces strict **city/zone filtering**, **off-topic guardrails** (politely rejects unrelated prompts like cooking/weather with zero cards), and **anti-prompt-injection** protections.
2. **Real Industrial Zones & Workshop Directory (`/workshops` & `/zones/[zoneId]`):**
   - **15 verified Iranian industrial zones** with real ISIPO area (hectares), exact GPS coordinates, highway access routes, sandboxed OpenStreetMap embeds, and 1-click routing to Neshan, Balad, and Google Maps.
   - **28 real Iranian workshops** stored in **Cloudflare D1** across all **9 manufacturing methods** (CNC Machining, Fiber Laser Cutting, Sheet Metal & Press Brake, Injection Molding, Industrial 3D Printing, Casting & Die-Cast, Surface Finishing & Anodizing, Wire EDM & Mold Making, Tube & Profile Bending).
   - Divar-style static right filter sidebar on desktop + slide-over mobile filter drawer (`فیلترها`), city chips, and portaled Workshop PDP modals with machines, materials, address, direct call/copy, and official website links.
3. **Industrial Mentorship (`/mentors`):**
   - Connects directly to the live Workers AI + D1 chat advisor at the top, followed by a filterable mentor directory with transparent Toman consultation fees and an interactive booking modal.
4. **Visual Polish & Edge Security:**
   - **3×3 Apple-minimal expanding bento grid** with 9 custom studio macro renders, **20×20 Torob-style pixel-art mechanical gear logo & favicon**, self-hosted **PelakFA** Persian typography, uniform `1px` non-scaling icon strokes, and **system-default Dark Mode** with a header toggle.
   - Hardened edge API: `Origin` allowlist (`403`), per-IP sliding-window rate limiter (`20 req/min`, `429`), `8 KB` payload cap (`413`), and full HTTP security headers (`HSTS`, `CSP`, `X-Frame-Options: DENY`, `nosniff`, `Referrer-Policy`, `Permissions-Policy`).

---

## Architecture & Tech Stack

| Layer | Implementation |
| :--- | :--- |
| **Frontend** | Next.js 15 (App Router, `output: "export"`, 27 static/SSG routes), TypeScript, Tailwind CSS v4, native Persian RTL (`PelakFA`), system-default Dark Mode |
| **Edge Runtime** | Cloudflare Workers ([worker/index.mjs](worker/index.mjs)) serving static assets (`env.ASSETS`) and API routes (`/api/chat`, `/api/workshops`) |
| **LLM & RAG** | Cloudflare Workers AI (`env.AI` — Llama 3.3 70B FP8 Fast + Llama 3.1 8B fallback) with Top-K D1 workshop retrieval and deterministic client fallback |
| **Database** | Cloudflare D1 Serverless SQLite (`env.DB` — `torob-sanaat-db`, schema in [db/schema.sql](db/schema.sql), seeded via [db/seed.sql](db/seed.sql)) |
| **Security** | Origin allowlist, per-IP rate limiting, body-size cap, anti-prompt-injection + off-topic guardrails, CSP/HSTS headers ([public/_headers](public/_headers)), sandboxed map iframes |

---

## Mapping to Torob's AI Product Engineer Challenge

| Challenge Step | TorobSanaat Implementation |
| :--- | :--- |
| **1. `find the real problem`** | [docs/PRD.md](docs/PRD.md) — Unknown-SKU gap + fragmented Iranian manufacturing workshop supply |
| **2. `crawl & collect real supply`** | 15 real verified Iranian industrial zones + 28 real Iranian workshops stored in Cloudflare D1 ([db/seed.sql](db/seed.sql)) |
| **3. `normalize messy data`** | Structured machine specs, methods, materials, MOQ, lead times, and websites ([src/lib/workshops.ts](src/lib/workshops.ts), [docs/DATA_AND_SEARCH_SPEC.md](docs/DATA_AND_SEARCH_SPEC.md)) |
| **4. `rank by user intent`** | Persian intent normalization + Top-K D1 retrieval + strict city/zone matching ([worker/index.mjs](worker/index.mjs), [src/lib/answerEngine.ts](src/lib/answerEngine.ts)) |
| **5. `explain the best choice`** | Grounded 3–4 sentence Persian engineering answers (process + DFM tip + mentor escalation) paired with verified workshop & mentor cards |
| **6. `deploy`** | Live production deployment on **Cloudflare Workers + Workers AI + D1**: [torob-sanaat.moeinabolhasanib.workers.dev](https://torob-sanaat.moeinabolhasanib.workers.dev) |
| **7. `present & decisions`** | [docs/DECISIONS_AND_TRADEOFFS.md](docs/DECISIONS_AND_TRADEOFFS.md) & [docs/PRESENTATION.md](docs/PRESENTATION.md) |

---

## Documentation Index

- **[Presentation Deck & Walkthrough Script (`docs/PRESENTATION.md`)](docs/PRESENTATION.md)** — Slide-by-slide pitch deck covering the problem, research, design process, engineering decisions, security/guardrails, and live product demo script.
- **[Product Requirements Document (`docs/PRD.md`)](docs/PRD.md)** — Vision, market research (including Iranian competitive landscape), 3-phase roadmap, functional specs, and metrics.
- **[Product Decisions & Tradeoffs (`docs/DECISIONS_AND_TRADEOFFS.md`)](docs/DECISIONS_AND_TRADEOFFS.md)** — Key product, UX, AI, data, and security judgment calls (`تصمیم‌هایی که گرفتی`).
- **[Data, Search & AI Specification (`docs/DATA_AND_SEARCH_SPEC.md`)](docs/DATA_AND_SEARCH_SPEC.md)** — Taxonomy, schemas, normalization, ranking, and AI grounding architecture.
- **[UX & Wireframes Specification (`docs/WIREFRAMES.md`)](docs/WIREFRAMES.md)** — Design system, flows, and screen blueprints.
- **[Demo Scope & Storyboard (`docs/DEMO_SCOPE.md`)](docs/DEMO_SCOPE.md)** — Implemented routes, dataset summary, and 5-minute video demo storyboard.

---

## Local Development & Deployment

```bash
# Run locally (Next.js dev server)
npm run dev

# Build static export + Cloudflare Worker bundle (.cloudflare/output/)
npm run build:cf

# Deploy to Cloudflare Workers (with env.DB, env.AI, env.ASSETS)
npm run deploy:cf

# Regenerate D1 seed SQL from src/lib/workshops.ts
node scripts/generate-d1-seed.mjs
```
