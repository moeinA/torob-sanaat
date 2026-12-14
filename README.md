# ترب‌صنعت | TorobSanaat

**Torob-style capability search engine, AI manufacturing advisor, and industrial mentorship platform for Iran's manufacturing ecosystem.**

Built as a product and engineering submission for the **[Torob AI Product Engineer Challenge](https://jobs.torob.com/ai-product-engineer)** (`ترب ... رو بساز`).

---

## Why Manufacturing?

On **Torob**, shoppers search for a known, standardized consumer SKU (e.g., *iPhone 15 128GB*) and compare **price and seller trust**.

In Iran's manufacturing ecosystem, that model breaks down immediately—because **there is no SKU**:
1. **Messy, fragmented supply:** Thousands of capable workshops across industrial towns (شمس‌آباد، عباس‌آباد، شادآباد، چهاردانگه، خاوران، کرج، اصفهان، تبریز) advertise on Instagram, Divar, static yellow pages, or word-of-mouth—without structured machine specs, tolerances, or batch limits.
2. **The Unknown-SKU Gap:** Product designers, startups, and small manufacturers often have a *part or idea* (e.g., *"50 waterproof aluminum enclosures for an IoT sensor"*) rather than a machine name. Choosing the wrong manufacturing method (e.g., ordering an injection mold for 50 units instead of CNC + anodizing) wastes tens of millions of Tomans.
3. **Pure Search Fits Better Than Heavy Middlemen:** Buyers and workshop masters in Iran prefer direct negotiation over phone/WhatsApp after verifying machine capabilities. What is missing is **fast, structured discovery, intent-aware ranking, and upfront manufacturing guidance**.

**TorobSanaat (ترب‌صنعت)** solves this through one unified Torob-style smart bar across three connected pillars:
- **جستجوی مستقیم کارگاه و ماشین‌آلات (Direct Capability & Machine Search):** Live Persian intent parsing (with removable `برداشت جستجو` chips) lets buyers filter workshops by manufacturing process, machine specs (axes, tonnage, laser power, thickness), material, MOQ, industrial zone (`شهرک صنعتی`), and real workshop data—then compare shops side-by-side.
- **مشاور هوشمند ساخت (AI Manufacturing Advisor):** Translates plain-Persian intent into a step-by-step **Manufacturing Recipe (`مسیر پیشنهادی ساخت`)** with rejected alternatives, DFM tips, and 1-click links into pre-filtered workshop search and matched mentors.
- **منتورینگ و راهنمای صنعتی (Industrial Mentorship):** Accessible both directly from the unified search bar alongside workshop/AI results and via the dedicated `/mentors` directory—connecting makers with manufacturing engineers and veteran workshop masters (`استادکارها و مشاوران ساخت`) for DFM and blueprint review.

---

## Mapping to Torob's AI Product Engineer Challenge

The [Torob AI Product Engineer](https://jobs.torob.com/ai-product-engineer) challenge evaluates end-to-end product execution across a 7-step loop. Here is how TorobSanaat addresses each step:

| Challenge Step | What It Requires | TorobSanaat Artifact / Planned Module |
| :--- | :--- | :--- |
| **1. `find the real problem`** | Identify a high-friction market where search is broken | `docs/PRD.md` (§2 Problem Statement) — Unknown-SKU gap + unstructured workshop supply |
| **2. `crawl offers`** | Collect real, messy market supply | `docs/DATA_AND_SEARCH_SPEC.md` (§3) + planned `scripts/crawl/` pipeline collecting 30–50 real Iranian workshops across all 8 methods into `data/raw/` |
| **3. `normalize messy data`** | Turn noisy Persian listings into structured specs | `docs/DATA_AND_SEARCH_SPEC.md` (§1–3) + planned `scripts/normalize/` producing `data/normalized/workshops.json` with strict no-fabrication honesty (`ثبت نشده` for missing specs), transparent `inferred_fields`, and completeness scores |
| **4. `rank by user intent`** | Rank supply by capability, constraints, and trust | `docs/DATA_AND_SEARCH_SPEC.md` (§4) — Live Persian intent parser (`برداشت جستجو` chips) + 5-factor weighted composite scoring across method, machine specs, material/MOQ, industrial zone, and completeness |
| **5. `explain the best choice`** | Make recommendations transparent and actionable | `docs/DATA_AND_SEARCH_SPEC.md` (§4–5) — Per-card `چرا این کارگاه؟` match badges + AI Manufacturing Recipe explaining chosen & rejected methods + matched mentors |
| **6. `deploy`** | Ship a fast, usable web product | `docs/DEMO_SCOPE.md` — 100% client-side Persian RTL Next.js static export (`output: 'export'`) on **Cloudflare Pages**, "Torob Industrial" UI with self-hosted Vazirmatn font + live `/pipeline` inspector |
| **7. `ship demo.mp4` & Decisions** | ≤ 5-minute demo + clear judgment & tradeoffs | `docs/DECISIONS_AND_TRADEOFFS.md` + `docs/DEMO_SCOPE.md` (§4 5-minute storyboard) |

---

## Documentation Index

- **[Product Requirements Document (`docs/PRD.md`)](docs/PRD.md)** — Vision, Torob strategic fit, problem framing, personas, functional specs across all 3 pillars, UX direction, monetization, metrics, and risks.
- **[Data, Search & AI Specification (`docs/DATA_AND_SEARCH_SPEC.md`)](docs/DATA_AND_SEARCH_SPEC.md)** — Manufacturing taxonomy, TypeScript/JSON data schemas, crawl & Persian normalization pipeline, intent-based ranking formula, explainability rules, and the `AdvisorProvider` architecture (scripted+dynamic v1 with drop-in LLM support).
- **[Product Decisions & Tradeoffs (`docs/DECISIONS_AND_TRADEOFFS.md`)](docs/DECISIONS_AND_TRADEOFFS.md)** — Explicit engineering and product judgment calls (`تصمیم‌هایی که گرفتی`) and intentional v1 non-goals.
- **[Demo Scope & Storyboard (`docs/DEMO_SCOPE.md`)](docs/DEMO_SCOPE.md)** — Frontend architecture, screen-by-screen blueprint, interactive "data & ranking inspector", and 5-minute video demo script.

---

## Project Status & Roadmap

- [x] **Phase 1 — Product Definition, Architecture & Specs** (`PRD.md`, `DATA_AND_SEARCH_SPEC.md`, `DECISIONS_AND_TRADEOFFS.md`, `DEMO_SCOPE.md`)
- [ ] **Phase 2 — Real Data Crawl & Persian Normalization Pipeline** (Collect real public Iranian workshop listings, extract machine specs, score completeness)
- [ ] **Phase 3 — Persian RTL Demo Web App & Deployment** (Next.js App Router, Torob-inspired UI, search/advisor/mentors/pipeline inspector)
- [ ] **Phase 4 — 5-Minute Challenge Demo Video & Submission**
