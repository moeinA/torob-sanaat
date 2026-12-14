# Product Requirements Document: TorobSanaat (ترب‌صنعت)

**Version:** 1.0  
**Status:** Approved for Phase 2 Implementation  
**Target Audience:** Torob Hiring Committee — AI Product Engineer Challenge (`jobs.torob.com/ai-product-engineer`)  
**Product Language:** 100% Persian (RTL)  

---

## 1. Executive Summary & Strategic Fit with Torob

**TorobSanaat (ترب‌صنعت)** applies Torob's core product superpower—**indexing fragmented, messy supply and turning it into fast, trustworthy, high-intent search**—to Iran's custom manufacturing and industrial workshop market.

Torob built a defensible moat in consumer e-commerce by remaining **asset-light**: instead of holding inventory or managing fulfillment, Torob normalized chaotic merchant listings into clean product pages and sent high-intent buyers directly to sellers.

Iran's B2B/maker manufacturing sector suffers from the exact same fragmentation—only worse:
- Workshops rarely have standardized websites or catalogs.
- Capabilities are buried inside messy Instagram captions, static directory listings, or word-of-mouth referrals inside industrial towns (`شهرک‌های صنعتی`).
- Worse, unlike buying an iPhone, **buyers frequently do not know the "SKU" (manufacturing method or machine spec) they need** before they start searching.

TorobSanaat bridges this gap with three tightly integrated pillars:
1. **Direct Capability & Machine Search (`جستجوی مستقیم کارگاه و ماشین‌آلات`):** Torob-style structured discovery and comparison of workshops by manufacturing process, machine inventory, material support, minimum order quantity (MOQ), and industrial zone—leading to direct contact (phone / WhatsApp / location).
2. **AI Manufacturing Advisor (`مشاور هوشمند ساخت`):** A plain-Persian guided flow where buyers describe *what* they want to make and *how many* they need. The advisor translates intent into a concrete **Manufacturing Recipe (`مسیر پیشنهادی ساخت`)**, explains why alternative processes don't fit, and links each step straight into pre-filtered workshop search results.
3. **Industrial Mentorship Directory (`منتورینگ و راهنمای صنعتی`):** A directory of vetted mechanical engineers and veteran workshop masters (`استادکارها`) for human DFM (Design for Manufacturing), blueprint review, and mold/tolerance consultation when AI guidance isn't enough.

---

## 2. Problem Statement (`مسئله‌ای که پیدا کردی`)

Finding a capable manufacturing workshop in Iran is slow, opaque, and error-prone across three dimensions:

### 2.1 The "Unknown-SKU Gap"
On consumer Torob, the query is concrete (`گوشی سامسونگ A55`). In manufacturing, a founder, hardware startup, or small business often starts with an outcome, not a process:
> *"می‌خوام ۵۰ عدد قاب آلومینیومی ضدآب برای دستگاه اینترنت اشیا بسازم"*

Without manufacturing knowledge, searching *"ساخت قاب"* on Google or Instagram returns irrelevant plastic box resellers, high-MOQ injection molders who refuse 50-unit orders, or generalist brokers.

### 2.2 Unstructured, Unsearchable Supply
Real Iranian workshops exist across industrial zones—**شمس‌آباد، عباس‌آباد، شادآباد، چهاردانگه، خاوران، کمال‌شهر و سیمین‌دشت کرج، شهرک صنعتی جی اصفهان، و تبریز**—but their digital footprint is unstructured text like:
> *"خدمات تراش و فرز سی‌ان‌سی ۳ و ۴ محور، برش لیزر فایبر تا ۱۰ میل، قبول سفارش تکی و تیراژ، شمس‌آباد"*

Buyers cannot filter this data by **machine envelope, number of axes, laser wattage, tonnage, supported alloys (آلومینیوم ۶۰۶۱/۷۰۷۵، استیل ۳۰۴، فولاد CK45), or minimum batch size**.

### 2.3 High Cost of Wrong Process Decisions
Picking the wrong process or contacting mismatched shops leads to:
- **Wasted tooling capital:** Paying for an injection or die-casting mold before product-market fit.
- **Repeated DFM rejections:** Sending drawings to workshops whose machines lack the required tolerance or bed size.
- **Broker markups:** Relying on middlemen simply because direct workshop discovery is too painful.

---

## 3. Target Personas & Jobs-to-be-Done (JTBD)

| Persona | Profile | Core Pain | Job-to-be-Done (JTBD) |
| :--- | :--- | :--- | :--- |
| **1. Hardware Maker / Startup Founder** | Building prototypes or small batches (1–200 units); knows product requirements, not machining nuances | Doesn't know which manufacturing process or alloy fits budget & volume | *"Help me turn my product idea into the right manufacturing steps, check DFM pitfalls, and connect me directly with workshops that accept small batches."* |
| **2. Mechanical Engineer / Procurement Lead** | Experienced buyer with CAD/drawings; knows exact machine specs | Spends days calling shops in industrial zones to check machine availability and bed size | *"Let me filter workshops by exact process, machine specs (e.g. 5-axis CNC, 4kW fiber laser), alloy, and industrial town—and explain why top matches fit."* |
| **3. Workshop Owner (`مدیر کارگاه`)** | Owns 2–15 machines in a shahrak-e sanaati; relies on referrals | Wastes time answering unqualified calls (e.g. single prototypes for a mass-production press shop) | *"Showcase my exact machines, materials, and free capacity so only qualified buyers contact me directly."* |
| **4. Industrial Mentor (`منتور / استادکار`)** | Senior manufacturing engineer or retired master machinist | Expertise is under-monetized and inaccessible to younger makers | *"Offer structured DFM, material, and mold-design consultations to prevent costly production mistakes."* |

---

## 4. Core Product Pillars & Functional Requirements

### Unified Entry & Query Routing Experience
Consistent with Torob's single-box clarity, the homepage (`/`) centers on **one unified smart search bar** with three subtle mode tabs: **`همه / هوشمند`** (default) | **`کارگاه و دستگاه`** | **`منتور صنعتی`**.
- **Plain-Persian Idea / Problem Queries** (e.g., *«می‌خوام ۵۰ عدد قاب آلومینیومی ضدآب بسازم»*): Automatically route to the **AI Manufacturing Advisor** experience (`مسیر پیشنهادی ساخت`), immediately paired with matched workshops for each step and relevant industrial mentors.
- **Direct Machine / Process / Zone Queries** (e.g., *«فرز CNC ۵ محور شمس‌آباد»* or *«برش لیزر استیل ۶ میل»*): Route straight to ranked workshop results with removable **`برداشت جستجو`** intent chips, alongside a strip of relevant mentors for that manufacturing domain.
- **Mentor Queries or Mode Selection:** Surface matching industrial mentors immediately from the smart bar, while also preserving a dedicated **`/mentors`** directory for open browsing and filtering.

### Pillar 1: Direct Capability & Machine Search (`جستجوی مستقیم کارگاه و ماشین‌آلات`)
**Goal:** Deliver a Torob-grade search and comparison experience tailored to manufacturing capabilities.

1. **Live Persian Intent Parser & Editable `برداشت جستجو` Chips**
   - Supports natural queries mixing Persian and English technical terms (e.g. `فرز CNC 5 محور شمس‌آباد`, `برش لیزر استیل 6 میل تیراژ ۵۰`, `تزریق پلاستیک ۲۰۰ تن`).
   - Extracts structured constraints directly from free text (method, material, axes/kW/tonnage/sheet thickness, quantity, industrial zone) and displays them as **removable `برداشت جستجو` chips** above the results so users can refine or clear any inferred constraint in one click.
   - Instant autocomplete suggestions for processes, machines, materials, and industrial zones.
2. **Domain-Specific Faceted Filters**
   - **Manufacturing Method (`روش تولید`):** CNC Machining, Laser Cutting, Sheet Metal Bending/Punching, Plastic Injection Molding, Industrial 3D Printing, Casting, Surface Finishing (Anodizing/Powder Coating/Plating), Wire EDM & Mold Making.
   - **Machine Specs (`مشخصات دستگاه`):** Axes (`۳ محور / ۴ محور / ۵ محور`), Laser Power (`kW`), Sheet Thickness (`mm`), Injection Tonnage (`تن`), Working Envelope (`طول × عرض`).
   - **Material (`متریال`):** Aluminum (6061/7075), Mild Steel (ST37), Alloy Steel (CK45/MO40), Stainless Steel (304/316), Brass/Copper, ABS/PC/PA/Teflon/Plexiglass.
   - **Batch Size / MOQ (`تیراژ`):** Prototype (`تکی / نمونه‌سازی`), Low Volume (`۱۰ تا ۱۰۰ عدد`), Medium (`۱۰۰ تا ۱۰۰۰`), Mass Production (`۱۰۰۰+`).
   - **Location (`شهر و شهرک صنعتی`):** Fast industrial-zone (`شهرک صنعتی`) filter chips covering Tehran zones (شمس‌آباد، عباس‌آباد، چهاردانگه، شادآباد، خاوران، خرمدشت), Alborz/Karaj, Isfahan, Tabriz, Mashhad. *(External map tiles are intentionally omitted in v1 for speed and resilience in Iran.)*
   - **Capacity & Trust (`ظرفیت و اعتبار`):** Available capacity (`ظرفیت آزاد فوری`), Verified machinery (`تأییدشده`), Sample portfolio available.
3. **Intent-Based Ranking & Match Explanations (`چرا این کارگاه؟`)**
   - Every search result displays a transparent match score and 2–4 concise Persian badges explaining *why* it ranked there (e.g., `✓ فرز ۵ محور فعال`, `✓ قبول تیراژ زیر ۵۰ عدد`, `✓ مستقر در شمس‌آباد`).
   - **Strict Data Honesty (No Fabrication):** Missing attributes from real crawled workshops are never guessed or invented; they render honestly as **`ثبت نشده`**, while workshops with richer structured data rank higher via `completeness_score`.
4. **Side-by-Side Workshop Comparison (`مقایسه کارگاه‌ها`)**
   - Users can pin 2–3 workshops into a sticky comparison drawer comparing machines, supported materials, tolerances, MOQ, typical lead time, and capacity status.
5. **Workshop Profile Page (`/workshops/[slug]`)**
   - Structured **Machine Inventory Table** (machine name, model/brand, key spec, working area, tolerance — displaying `ثبت نشده` where absent in source data).
   - Capabilities matrix (materials, surface finishes, CAD formats accepted).
   - Data provenance & freshness indicator (sourced from real public listing, with rule-inferred fields transparently tagged in `/pipeline`).
   - **Pure Search Handoff (No Heavy Escrow):** Direct **Call (`تماس مستقیم`)**, **WhatsApp with pre-filled inquiry summary (`ارسال پیام واتساپ با خلاصه نیاز`)**, and **Industrial Zone Address**.

---

### Pillar 2: AI Manufacturing Advisor (`مشاور هوشمند ساخت`)
**Goal:** Eliminate the Unknown-SKU Gap by converting plain-Persian product descriptions into an actionable manufacturing plan connected directly to live search.

1. **Structured + Free-Text Input**
   - Free-text Persian description (e.g., *"می‌خوام ۵۰ عدد قاب آلومینیومی ضدآب برای برد الکترونیکی بسازم"*).
   - Optional quick selectors: **Batch Quantity (`تیراژ تقریبی`)**, **Priority (`اولویت: هزینه پایین / دقت بالا / سرعت تحویل`)**, and **Environment/Constraint cues**.
   - Curated 1-click example prompts for instant exploration.
2. **Generated Output: Manufacturing Recipe (`مسیر پیشنهادی ساخت`)**
   - **Part & Constraint Interpretation (`تحلیل نیاز شما`):** Shows extracted material, volume tier, and critical engineering constraints (e.g. IP sealing groove, tolerance needs).
   - **Recommended Production Pipeline (`زنجیره مراحل ساخت`):** Ordered steps (e.g., `گام ۱: ماشین‌کاری فرز CNC آلومینیوم ۶۰۶۱` → `گام ۲: آبکاری آنودایز سخت`).
   - **Why This Route & Rejected Alternatives (`چرا روش‌های دیگر مناسب نیستند؟`):** Explicitly explains why alternatives fail for this batch/spec (e.g., *"دایکست در تیراژ ۵۰ عدد به دلیل هزینه ساخت قالب توجیه اقتصادی ندارد"*).
   - **DFM Checklist & Workshop Questions (`نکات طراحی و سوالات کلیدی از کارگاه`):** Practical guidelines (corner radii, O-ring groove tolerances, wall thickness).
   - **Direct Search Bridge (`جستجوی کارگاه مناسب این مرحله`):** Each pipeline step has a button opening `/search` pre-filtered to that exact method, material, and batch tier.
3. **Architecture: 100% Client-Side Scripted+Dynamic Engine with Clean LLM Boundary**
   - **v1 (Static Export / Cloudflare Pages):** Runs **100% client-side** (`ScriptedHybridAdvisor`) with zero backend API routes, combining high-precision showcase scenarios with a dynamic Persian intent parser (extracting part categories, alloys/plastics, quantity brackets, and surface/sealing requirements). Every prompt yields a coherent, reliable recipe instantly with zero latency or network/API key failure risk.
   - **Future v2 (LLM Drop-In):** Behind the clean TypeScript `AdvisorProvider` interface (`analyzeNeed(input) -> ManufacturingRecipe`), an `LLMAdvisor` backend route (Gemini / OpenAI structured JSON output) can be added in a later phase with automatic fallback to `ScriptedHybridAdvisor`.

---

### Pillar 3: Industrial Mentorship (`منتورینگ و راهنمای صنعتی`)
**Goal:** Provide human engineering judgment where AI advice is not sufficient.

1. **Dual Discovery: Unified Search Bar + Dedicated `/mentors` Directory**
   - Users can reach mentors either directly through the **unified homepage/search bar** (automatically surfaced for `منتور صنعتی` queries and alongside AI Advisor / Workshop results) or by browsing the dedicated **`/mentors`** directory.
   - Filterable by specialty (`طراحی قالب تزریق`, `DFM ماشین‌کاری CNC`, `متالورژی و انتخاب آلیاژ`, `طراحی ورق‌کاری و خم`), years of experience, and consultation format (online / drawing review).
   - Illustrative mentor profiles in the v1 demo are honestly labeled as sample/demo profiles (`پروفایل نمونه دمو`).
2. **Contextual Escalation from AI Advisor**
   - When the AI Advisor detects high-risk specs (tight tolerances, multi-cavity molds, watertight enclosures, or high-capex tooling), it surfaces matched mentors and a **"نیاز به بررسی نقشه توسط منتور دارید؟"** escalation action.
3. **Pre-Filled Consultation Request Flow**
   - Lightweight Persian modal allowing users to submit their question/part summary—automatically pre-populated from their AI Advisor recipe or search intent—to generate a ready-to-send consultation brief.

---

## 5. UX & Brand Direction

- **Identity ("Torob Industrial"):** Crisp white/off-white Torob search-first clarity blended with industrial slate tones, technical spec badges, and `1px` engineering borders—never heavy or cluttered.
- **Language, Typography & Resilience:** 100% Persian RTL (`dir="rtl"`), using **self-hosted Vazirmatn** (zero external font CDN dependency so pages render immediately in Iran) and tabular numerals for specs.
- **Deployment Architecture:** Next.js static export (`output: 'export'`) hosted live on **Cloudflare Pages** alongside the public GitHub repository.
- **Color System:**
  - Primary Brand Accent: **Torob Crimson (`#D73948`)** for primary CTAs, active search highlights, and brand continuity.
  - Industrial Foundation: **Slate Navy (`#1E293B`)**, **Steel Gray (`#475569`)**, crisp off-white surfaces (`#F8FAFC`), and `1px` technical borders (`#E2E8F0`).
  - Status & Match Accents: Emerald (`#059669`) for match reasons and free capacity; Amber (`#D97706`) for medium lead-time/cautions.

---

## 6. Business Model & Torob Ecosystem Alignment

Consistent with Torob's asset-light philosophy, TorobSanaat avoids taking custody of parts, QC liability, or escrow complexity in v1:

| Revenue Stream | Mechanism | Why It Fits Torob |
| :--- | :--- | :--- |
| **1. Cost-Per-Lead / Click (CPL / CPC)** | Workshops pay for verified high-intent contact clicks (phone reveal / WhatsApp spec handoff) or promoted placement on relevant spec searches | Direct mirror of Torob's core merchant click monetization, with higher B2B ticket value |
| **2. Verified Workshop Subscription (`نشان کارگاه تأییدشده`)** | Annual/monthly fee for on-site or video verification of machine inventory, capacity badge, and rich sample gallery | Solves trust asymmetry while funding supply verification |
| **3. Mentorship Commission** | Platform fee (15–20%) on paid DFM / mold-design / blueprint review sessions | High-margin value-add that prevents buyer churn before production |
| **4. Future Ecosystem Synergy (TorobPay B2B)** | Milestone or installment financing for mold tooling and batch production once transaction volume matures | Connects directly to Torob's broader fintech roadmap |

---

## 7. Success Metrics & North Star

- **North Star Metric:** **Weekly Qualified Workshop Connections (QWCs)** — number of searches or AI advisor sessions resulting in a direct workshop contact (Call/WhatsApp) where the workshop matches the user's method, material, and MOQ constraints.
- **Discovery & Search Quality:**
  - Search-to-Contact CTR (%)
  - Zero-Result Rate (< 3% target via query normalization & fallback suggestions)
  - Normalization Coverage (% of crawled workshops with structured machine & material specs)
- **AI Advisor Funnel:**
  - Advisor-to-Search Conversion Rate (% of AI recipe users clicking into filtered workshop results)
  - Advisor-to-Mentor Escalation Rate (healthy target: 10–20% for complex/high-capex recipes)

---

## 8. Key Risks & Mitigations

| Risk | Impact | Mitigation |
| :--- | :--- | :--- |
| **Stale Workshop Capacity / Outdated Machines** | Buyer calls a shop whose machine is broken or booked for months | Display `last_verified` timestamps; rank fresh/verified profiles higher; provide 1-tap capacity confirmation links for workshop owners |
| **AI Hallucinating Impossible Tolerances or Processes** | Buyer requests unachievable specs and loses trust | Ground v1 recommendations in deterministic engineering rules/constraints; attach clear DFM caveats and escalate high-risk jobs to human mentors |
| **Cold-Start Supply Fragmentation** | Sparse results in niche cities or rare processes | Seed initial index by crawling public Iranian industrial directories and workshop sites; normalize unstructured text into searchable tags before inviting workshops to claim profiles |
| **Disintermediation (Bypassing Platform After First Call)** | Loss of repeat fee if structured as a commission marketplace | Do **not** build a heavy transaction-tax marketplace; monetize upfront high-intent discovery (CPC/CPL) and verification badges just like Torob |
