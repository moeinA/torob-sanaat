# Product Requirements Document: TorobSanaat (ترب‌صنعت)

**Version:** 1.0  
**Status:** Approved for Phase 2 Implementation  
**Target Audience:** Torob Hiring Committee — AI Product Engineer Challenge (`jobs.torob.com/ai-product-engineer`)  
**Product Language:** 100% Persian (RTL)  

---

## 1. Executive Summary & Strategic Fit with Torob

Everyone in tech thinks of Torob for consumer electronics, flights, cars, or real estate. **TorobSanaat (ترب‌صنعت)** asks a simple question: ***"Did you know this massive, messy manufacturing market also exists right outside every major Iranian city—and a Torob-style search engine can fix it?"***

Right outside Tehran (شمس‌آباد، عباس‌آباد، چهاردانگه، شادآباد) and across Karaj, Isfahan, Tabriz, and Mashhad, **thousands of workshops run the exact same standard operations** (CNC milling, fiber laser cutting, sheet metal bending, 200-ton plastic injection, powder coating), competing on **quality, precision, and pricing**—yet finding and comparing them still depends on walking industrial towns or scrolling Instagram.

Torob built its moat in consumer e-commerce by remaining **asset-light**: normalizing chaotic merchant listings into fast, trustworthy discovery without taking inventory custody. TorobSanaat brings that same superpower to custom manufacturing across three connected pillars:
1. **Direct Capability & Machine Search (`جستجوی مستقیم کارگاه و ماشین‌آلات`):** Torob-style structured discovery and comparison of workshops by manufacturing process, machine inventory, material support, MOQ, and industrial zone—leading directly to price inquiry and contact.
2. **AI Manufacturing Advisor (`مشاور هوشمند ساخت`):** A grounded, practical guide: *"You want to make X → you need A and B → here are the exact places to find A and B."* When an idea is concrete, it generates a step-by-step **Manufacturing Recipe (`مسیر پیشنهادی ساخت`)** linked to filtered workshop search; when an idea is too vague, it stays honest, breaks down high-level subsystems, asks 2–3 clarifying questions, and recommends a paid consultant rather than inventing unrealistic specs.
3. **Paid Industrial Consulting (`منتورینگ و مشاوره تخصصی پولی`):** A directory of vetted mechanical engineers and veteran workshop masters (`استادکارها`) offering paid DFM, blueprint review, and mold-design consulting—giving both workshops and experts a real channel to win paying clients.

---

## 2. Problem Statement (`مسئله‌ای که پیدا کردی`)

Finding a capable manufacturing workshop in Iran is slow, opaque, and error-prone across four dimensions:

### 2.1 A Huge Torob-Shaped Market Hiding in Plain Sight
Unlike bespoke art, most industrial jobs are **repeatable capability commodities**: dozens of workshops in Shamsabad or Abbasabad perform the same 3-axis CNC milling, 6mm stainless laser cutting, or 200-ton ABS injection—with real differences in **quality, tolerances, lead time, and pricing**. Because supply is completely unindexed, buyers cannot compare similar shops side-by-side.

### 2.2 The "Unknown-SKU Gap"
On consumer Torob, the query is concrete (`گوشی سامسونگ A55`). In manufacturing, a founder, hardware startup, or small business often starts with an outcome, not a process:
> *"می‌خوام ۵۰ عدد قاب آلومینیومی ضدآب برای دستگاه اینترنت اشیا بسازم"*

Without manufacturing knowledge, searching *"ساخت قاب"* on Google or Instagram returns irrelevant plastic box resellers, high-MOQ injection molders who refuse 50-unit orders, or generalist brokers.

### 2.3 Unstructured, Unsearchable Supply
Real Iranian workshops exist across industrial zones—**شمس‌آباد، عباس‌آباد، شادآباد، چهاردانگه، خاوران، کمال‌شهر و سیمین‌دشت کرج، شهرک صنعتی جی اصفهان، و تبریز**—but their digital footprint is unstructured text like:
> *"خدمات تراش و فرز سی‌ان‌سی ۳ و ۴ محور، برش لیزر فایبر تا ۱۰ میل، قبول سفارش تکی و تیراژ، شمس‌آباد"*

Buyers cannot filter this data by **machine envelope, number of axes, laser wattage, tonnage, supported alloys (آلومینیوم ۶۰۶۱/۷۰۷۵، استیل ۳۰۴، فولاد CK45), or minimum batch size**.

### 2.4 High Cost of Wrong Process Decisions
Picking the wrong process or contacting mismatched shops leads to:
- **Wasted tooling capital:** Paying for an injection or die-casting mold before product-market fit.
- **Repeated DFM rejections:** Sending drawings to workshops whose machines lack the required tolerance or bed size.
- **Broker markups:** Relying on middlemen simply because direct workshop discovery is too painful.

### 2.5 Competitive Landscape in Iran & TorobSanaat's White Space
Adjacent platforms already validate real demand for online manufacturing services in Iran, but the market is fragmented into three disconnected buckets:

| Category | Iranian Examples | Model | Gap vs. TorobSanaat |
| :--- | :--- | :--- | :--- |
| **Managed Online CNC Portals (Xometry-style)** | **WiserCam** (`wisercam.com`), **3Nezam** (`3nezam.com`), **Pakilon** (`pakilon.com`) | Upload a 3D CAD file (`STEP`/`IGES`/`SLDPRT`) for automated quoting and managed fulfillment | Closed brokers that assume the buyer **already knows the method and has a finished CAD file**; no direct search/comparison across workshops, machines, or industrial zones |
| **B2B Tender & Virtual Exhibition Portals** | **Pakilancer** (`pakilancer.com`), **Shamsta** (`shamsta.com`), **SanatCom** (`sanatcom.com`) | Project-bidding marketplaces with escrow or enterprise B2B procurement directories | Built for slow tender/procurement workflows rather than fast Torob-style search and instant capability filtering |
| **Unstructured Classifieds** | **Divar**, **Sheypoor**, **Iran-Tejarat** (`iran-tejarat.com`) | Free-text workshop listings mixed into general service ads | Messy, unnormalized text with no structured machine specs (axes, laser kW, tonnage, MOQ) or manufacturing taxonomy |

**Bottom Line:** The market is clearly real (startups like WiserCam and Pakilancer validate demand), but it is split between **messy classifieds (Divar)** and **closed CAD-only brokers (WiserCam)**. Nobody owns:
1. **Normalized, Torob-style search** across workshops, machines, methods, and industrial zones.
2. **The pre-CAD gap** — helping someone who only has an idea or rough requirement figure out *how* to make it (AI guidance + paid industrial mentors) and then connecting them directly to the right workshops.

---

## 3. Target Personas & Jobs-to-be-Done (JTBD)

| Persona | Profile | Core Pain | Job-to-be-Done (JTBD) |
| :--- | :--- | :--- | :--- |
| **1. Hardware Maker / Startup Founder** | Building prototypes or small batches (1–200 units); knows product requirements, not machining nuances | Doesn't know which manufacturing process or alloy fits budget & volume | *"Tell me clearly what processes I need, warn me if my idea is still too vague, connect me with a paid consultant if needed, and show me matching workshops."* |
| **2. Mechanical Engineer / Procurement Lead** | Experienced buyer with CAD/drawings; knows exact machine specs | Spends days calling shops in industrial zones to check machine availability and bed size | *"Let me filter workshops by exact process, machine specs (e.g. 5-axis CNC, 4kW fiber laser), alloy, and industrial town—and compare candidates side-by-side."* |
| **3. Workshop Owner (`مدیر کارگاه`)** | Owns 2–15 machines in a shahrak-e sanaati; relies on referrals | Wastes time answering unqualified calls (e.g. single prototypes for a mass-production press shop) | *"Win qualified paying clients who match my exact machines and materials—without giving away unverified guesswork."* |
| **4. Industrial Mentor (`منتور / مشاور صنعتی`)** | Senior manufacturing engineer or retired master machinist | Expertise is under-monetized and wasted on casual unpaid DMs | *"Offer structured, paid DFM, material, and mold-design consulting sessions and acquire real engineering clients."* |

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
4. **Phase 1 Honest Empty States & CTAs for Price and Quality**
   - **No Fake Prices in Phase 1:** In Phase 1, real Iranian workshops do not expose standardized public prices yet. Instead of inventing fake price tags, cards and comparison cells display a clean **Phase 1 Price Inquiry CTA (`استعلام قیمت مستقیم`)** that opens a direct Call / pre-filled WhatsApp inquiry flow. Indicative pricing & rate comparisons unlock in **Phase 2** once workshops claim profiles and respond to outreach.
   - **No Fake Ratings in Phase 1:** Cards and workshop profiles show an honest **Reviews & Quality Empty State** (*«نظرات و امتیاز کیفیت در فاز ۲ با ثبت بازخورد خریداران فعال می‌شود»*), keeping v1 completely free of fabricated 5-star ratings.
5. **Side-by-Side Workshop Comparison (`مقایسه کارگاه‌ها`)**
   - Users can pin 2–3 workshops into a sticky comparison drawer comparing machines, supported materials, tolerances, MOQ, typical lead time, and Phase 1 price-inquiry / review status.
6. **Workshop Profile Page (`/workshops/[slug]`)**
   - Structured **Machine Inventory Table** (machine name, model/brand, key spec, working area, tolerance — displaying `ثبت نشده` where absent in source data).
   - Capabilities matrix (materials, surface finishes, CAD formats accepted).
   - **Phase 1 Pricing & Verified Reviews Empty State Card:** Direct `استعلام قیمت` CTA + clear note on Phase 2 buyer reviews & quality benchmarks.
   - Data provenance & freshness indicator (sourced from real public listing, with rule-inferred fields transparently tagged in `/pipeline`).
   - **Pure Search Handoff (No Heavy Escrow):** Direct **Call (`تماس مستقیم`)**, **WhatsApp with pre-filled inquiry summary (`ارسال پیام واتساپ با خلاصه نیاز`)**, and **Industrial Zone Address**.

---

### Pillar 2: AI Manufacturing Advisor (`مشاور هوشمند ساخت`)
**Goal:** Eliminate the Unknown-SKU Gap with practical, grounded guidance—*"you want to make X → you need A and B → here are the places to find A and B"*—without hallucinating impossible specs.

1. **Structured + Free-Text Input**
   - Free-text Persian description (e.g., *"می‌خوام ۵۰ عدد قاب آلومینیومی ضدآب برای برد الکترونیکی بسازم"* or a vague idea like *"می‌خوام یه دستگاه بسته‌بندی کوچک بسازم"*).
   - Optional quick selectors: **Batch Quantity (`تیراژ تقریبی`)**, **Priority (`اولویت: هزینه پایین / دقت بالا / سرعت تحویل`)**.
   - Curated 1-click example prompts (covering both concrete parts and a vague idea).
2. **Concrete Idea Output: Practical Manufacturing Recipe (`مسیر پیشنهادی ساخت`)**
   - **Part & Constraint Interpretation (`تحلیل نیاز شما`):** Shows extracted material, volume tier, and critical engineering constraints (e.g. IP sealing groove, tolerance needs).
   - **Recommended Production Pipeline (`زنجیره مراحل ساخت`):** Ordered steps (e.g., `گام ۱: ماشین‌کاری فرز CNC آلومینیوم ۶۰۶۱` → `گام ۲: آبکاری آنودایز سخت`).
   - **Why This Route & Rejected Alternatives (`چرا روش‌های دیگر مناسب نیستند؟`):** Explicitly explains why alternatives fail for this batch/spec (e.g., *"دایکست در تیراژ ۵۰ عدد به دلیل هزینه ساخت قالب توجیه اقتصادی ندارد"*).
   - **DFM Checklist & Workshop Questions (`نکات طراحی و سوالات کلیدی از کارگاه`):** Practical guidelines (corner radii, O-ring groove tolerances, wall thickness).
   - **Direct Search Bridge (`جستجوی کارگاه مناسب این مرحله`):** Each pipeline step has a button opening `/search` pre-filtered to that exact method, material, and batch tier.
3. **Graceful Vague-Idea Handling (Grounded AI Boundaries)**
   - When the user's description is **too broad or underspecified** (e.g., an entire machine, multi-part consumer device, or missing material/volume/dimensions), the AI **refuses to give a "too good to be true" recipe**. Instead, it outputs:
     - **Honest Scope Notice:** Explains why a single manufacturing method cannot cover the whole idea yet.
     - **High-Level Subsystems (`بخش‌های اصلی ساخت`):** Breaks the idea into understandable building blocks (e.g. chassis/sheet metal, precision moving parts, plastic cover) with links to explore workshops for each.
     - **2–3 Interactive Clarifying Questions (`برای پیشنهاد دقیق‌تر مشخص کنید`):** Quick clickable chips (approximate volume, main material, whether CAD drawings exist) that immediately refine the prompt.
     - **Paid Mentor Recommendation:** Prominent escalation to book a paid Industrial Mentor to scope the BOM and DFM before contacting workshops.
4. **Architecture: 100% Client-Side Scripted+Dynamic Engine with Clean LLM Boundary**
   - **v1 (Static Export / Cloudflare Pages):** Runs **100% client-side** (`ScriptedHybridAdvisor`) with zero backend API routes, combining high-precision showcase scenarios with a dynamic Persian intent parser (including specificity/vagueness detection). Every prompt yields a coherent, reliable response instantly with zero latency or network/API key failure risk.
   - **Future v2 (LLM Drop-In):** Behind the clean TypeScript `AdvisorProvider` interface (`analyzeNeed(input) -> ManufacturingRecipe`), an `LLMAdvisor` backend route (Gemini / OpenAI structured JSON output) can be added in Phase 2 with automatic fallback to `ScriptedHybridAdvisor`.

---

### Pillar 3: Paid Industrial Consulting (`منتورینگ و مشاوره تخصصی پولی`)
**Goal:** Give makers paid access to human engineering judgment when AI guidance isn't enough—while giving senior engineers and `استادکارها` a real client-acquisition and revenue channel (not casual unpaid Q&A).

1. **Dual Discovery: Unified Search Bar + Dedicated `/mentors` Directory**
   - Users can reach consultants either directly through the **unified homepage/search bar** (automatically surfaced for `منتور صنعتی` queries and alongside AI Advisor / Workshop results) or by browsing the dedicated **`/mentors`** directory.
   - Filterable by specialty (`طراحی قالب تزریق`, `DFM ماشین‌کاری CNC`, `متالورژی و انتخاب آلیاژ`, `طراحی ورق‌کاری و خم`), years of experience, and consultation format (online / drawing review).
   - Every mentor card displays a **transparent paid consulting rate** (e.g. `مشاوره ۴۵ دقیقه‌ای • ۱,۲۰۰,۰۰۰ تومان`) alongside an honest demo badge (`پروفایل نمونه دمو`) in v1.
2. **Contextual Escalation from AI Advisor**
   - When the AI Advisor detects **vague multi-part ideas** or high-risk specs (tight tolerances, multi-cavity molds, watertight enclosures, or high-capex tooling), it surfaces matched paid consultants and a **"رزرو جلسه مشاوره تخصصی با منتور"** escalation action.
3. **Pre-Filled Paid Consultation Request Flow**
   - Lightweight Persian modal allowing users to review session scope & fee and submit their question/part summary—automatically pre-populated from their AI Advisor recipe or search intent—to generate a structured consultation brief.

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

## 6. Product Phasing Roadmap (Phase 1 → Phase 2 → Phase 3)

TorobSanaat intentionally sequences trust and data transparency across three clear phases so Phase 1 launches cleanly without fabricating prices or quality claims:

| Phase | Core Focus | Pricing & Quality Transparency | AI & Supply Operations |
| :--- | :--- | :--- | :--- |
| **Phase 1 (Current Demo & Launch)** | Structured capability search across 30–50 real crawled workshops, unified smart bar, grounded AI Advisor (concrete + vague ideas), paid consultant directory | **Honest empty states & CTAs:** `استعلام قیمت مستقیم` CTA on cards/profiles; clear Phase 2 empty state for buyer reviews & quality scores (zero fake numbers) | Automated public crawl + Persian normalization; 100% client-side `ScriptedHybridAdvisor` on Cloudflare Pages |
| **Phase 2 (Transparency, Reviews & Live LLM)** | Workshop onboarding & outreach; full Torob-style apples-to-apples comparison across similar shops | **Indicative rates & verified reviews:** Claimed workshops publish hourly CNC / per-meter laser / press rates; verified buyer comments & quality ratings unlock | Workshop self-serve profile claiming; live `LLMAdvisor` via `AdvisorProvider` with deterministic fallback; paid consulting booking checkout |
| **Phase 3 (Scale & B2B Workflow)** | Multi-step production coordination & fintech synergy | Historical benchmark pricing bands by material/tolerance + real-time free machine capacity feeds | Bundled multi-workshop inquiries (e.g. CNC + Anodizing) + **TorobPay B2B** milestone/tooling financing |

---

## 7. Business Model & Torob Ecosystem Alignment

Consistent with Torob's asset-light philosophy, TorobSanaat avoids taking custody of parts, QC liability, or escrow complexity in Phase 1:

| Revenue Stream | Mechanism | Why It Fits Torob |
| :--- | :--- | :--- |
| **1. Cost-Per-Lead / Click (CPL / CPC)** | Workshops win **paying production clients** and pay for high-intent contact clicks (phone reveal / WhatsApp spec handoff) or promoted placement on relevant spec searches | Direct mirror of Torob's core merchant click monetization, with higher B2B ticket value |
| **2. Paid Consulting Commission (`مشاوره پولی`)** | Platform commission (15–20%) on paid DFM, blueprint review, and mold-design consulting sessions booked with Industrial Mentors | Gives senior experts real financial incentive to participate and prevents buyer mistakes before production |
| **3. Verified Workshop Subscription (`نشان کارگاه تأییدشده`)** | Annual/monthly fee (scaling in Phase 2) for machine verification, capacity badge, and rich sample gallery | Solves quality asymmetry while funding supply verification |
| **4. Future Ecosystem Synergy (TorobPay B2B)** | Phase 3 milestone or installment financing for mold tooling and batch production | Connects directly to Torob's broader fintech roadmap |

---

## 8. Success Metrics & North Star

- **North Star Metric:** **Weekly Qualified Workshop Connections (QWCs)** — number of searches or AI advisor sessions resulting in a direct workshop contact (Call/WhatsApp) where the workshop matches the user's method, material, and MOQ constraints.
- **Discovery & Search Quality:**
  - Search-to-Contact CTR (%)
  - Zero-Result Rate (< 3% target via query normalization & fallback suggestions)
  - Normalization Coverage (% of crawled workshops with structured machine & material specs)
- **AI Advisor & Consulting Funnel:**
  - Advisor-to-Search Conversion Rate (% of AI recipe users clicking into filtered workshop results)
  - Paid Consulting Request Rate (healthy target: 10–20% on vague or high-capex recipes)

---

## 9. Key Risks & Mitigations

| Risk | Impact | Mitigation |
| :--- | :--- | :--- |
| **Stale Workshop Capacity / Outdated Machines** | Buyer calls a shop whose machine is broken or booked for months | Display `last_verified` timestamps; rank fresh/verified profiles higher; provide 1-tap capacity confirmation links for workshop owners |
| **AI Hallucinating Impossible Tolerances or Processes** | Buyer requests unachievable specs and loses trust | Ground v1 recommendations in deterministic engineering rules/constraints; attach clear DFM caveats and escalate high-risk jobs to human mentors |
| **Cold-Start Supply Fragmentation** | Sparse results in niche cities or rare processes | Seed initial index by crawling public Iranian industrial directories and workshop sites; normalize unstructured text into searchable tags before inviting workshops to claim profiles |
| **Disintermediation (Bypassing Platform After First Call)** | Loss of repeat fee if structured as a commission marketplace | Do **not** build a heavy transaction-tax marketplace; monetize upfront high-intent discovery (CPC/CPL) and verification badges just like Torob |
