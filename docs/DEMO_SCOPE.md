# Demo Website Scope & 5-Minute Video Storyboard

This document defines the exact scope for the **TorobSanaat (ترب‌صنعت)** live Persian RTL demo web app and the 5-minute video walkthrough for the Torob AI Product Engineer challenge.

**UX-First Build Sequence:**
1. `PRD & Specs` (`docs/PRD.md`, `docs/DATA_AND_SEARCH_SPEC.md`, `docs/DECISIONS_AND_TRADEOFFS.md`)
2. `Full UX & Wireframes` (`docs/WIREFRAMES.md`)
3. `Interactive Persian RTL Frontend Experience` (build and polish UX flows first)
4. `Real Data Crawling & Persian Normalization Backend` (`scripts/crawl/`, `scripts/normalize/`, `data/`)
5. `Cloudflare Pages Deployment & 5-Minute Demo Video`

---

## 1. Technical Stack (Demo Implementation Blueprint)

- **Framework:** Next.js (App Router, `output: 'export'` static build) + TypeScript
- **Styling, Visual System & RTL:** Tailwind CSS with native `dir="rtl"` and `lang="fa"`, **self-hosted Vazirmatn** font (no external CDN dependencies), **"Torob Industrial"** palette (Torob Crimson `#D73948` + Industrial Slate `#1E293B` / `#475569` + crisp `#F8FAFC` surfaces).
- **Data Pipeline:** Python/Node scripts (`scripts/crawl/`, `scripts/normalize/`) generating versioned static JSON (`data/raw/` → `data/normalized/workshops.json`) so the deployed web app runs instantaneously with zero external database latency.
- **Search & AI:** 100% client-side TypeScript Persian intent parser + 5-factor ranking engine (`lib/ranking.ts`) + `ScriptedHybridAdvisor` (`lib/advisor/`) behind the `AdvisorProvider` interface (zero backend API routes in v1).
- **Deployment Target:** **Cloudflare Pages** (live public static URL for Torob reviewers to test directly, paired with `https://github.com/moeinA/torob-sanaat`).

---

## 2. Core Screens & Interactive Flows

### Screen 1: Homepage (`/`)
- **Unified Torob-Style Smart Bar:**
  - Clean header with `ترب‌صنعت` badge and navigation (`جستجوی کارگاه‌ها`، `مشاور هوشمند ساخت`، `منتورهای صنعتی`، `پشت‌صحنه داده`).
  - One unified search bar with subtle mode tabs: **`همه / هوشمند`** | **`کارگاه و دستگاه`** | **`منتور صنعتی`**.
  - Plain-Persian ideas automatically route into the AI Recipe + matched workshops + matched mentors flow; direct machine/process queries route straight to ranked workshop search + relevant mentors; mentor queries route to matched mentors.
  - Instant search suggestions (`فرز CNC ۵ محور شمس‌آباد`، `برش لیزر استیل ۶ میل`، `۵۰ عدد قاب آلومینیومی ضدآب`).
- **Quick Method Tiles:** 8 manufacturing methods with real workshop counts and clean industrial iconography.
- **Industrial Zone Shortcuts:** Quick pills for شمس‌آباد، عباس‌آباد، شادآباد، چهاردانگه، کرج، اصفهان، تبریز.

### Screen 2: Capability Search & Compare (`/search`)
- **Live Persian Intent Parser & Removable `برداشت جستجو` Chips:** Parses query text into editable constraint chips above the results (`روش: برش لیزر ×`, `متریال: استیل ×`, `ضخامت: ۶ میل ×`, `منطقه: شمس‌آباد ×`, `تیراژ: ۵۰ عدد ×`).
- **Filter Rail (RTL right side):** Method, Material, Batch Tier (`تیراژ`), Industrial-Zone (`شهرک صنعتی`) chips, Machine Specs (Axes / Laser kW / Thickness / Tonnage), `فقط کارگاه‌های تأییدشده`, `دارای ظرفیت آزاد فوری`. *(No external map tiles in v1.)*
- **Sort Controls:** بهترین تطابق با نیاز شما (Intent Match), بالاترین کامل‌بودن پروفایل, فوری‌ترین زمان تحویل.
- **Workshop Result Cards:**
  - Workshop name, city & industrial zone, verified badge, capacity pill (showing `ثبت نشده` honestly where source data omits capacity/MOQ).
  - Top 2–3 key machines as clean technical badges (`فرز CNC ۵ محور • کورس 650×500mm`, `تراش CNC`).
  - **Phase 1 Pricing & Reviews Slots:** Clean **`استعلام قیمت مستقیم`** CTA (no fake prices) + subtle **`نظرات و امتیاز کیفیت (فاز ۲)`** empty-state badge (no fake ratings).
  - **«چرا این کارگاه؟»** green match-reason pills explaining why the ranker selected it.
  - Actions: `مشاهده مشخصات و تماس` + checkbox `افزودن به مقایسه`.
- **Matched Mentors Strip (`منتورهای مرتبط با این جستجو`):** Surfaces 1–2 relevant domain mentors (with transparent paid session fees) alongside search results with direct consultation modal access.
- **Sticky Comparison Bar & Drawer (`مقایسه کارگاه‌ها`):** Compare up to 3 workshops side-by-side on machines, materials, MOQ, lead time, capacity, and Phase 1 price-inquiry / review status.

### Screen 3: Workshop Detail (`/workshops/[slug]`)
- **Header:** Workshop name, industrial zone, verification badge, capacity status, completeness meter (`امتیاز تکمیل پروفایل: ۸۴/۱۰۰`).
- **Machine Inventory Table:** Structured table of machines (`نام دستگاه`, `مدل`, `مشخصات فنی / محور / تناژ`, `ابعاد کارگیر`, `دقت` — displaying `ثبت نشده` for missing fields).
- **Capabilities & Sample Works:** Supported alloys/polymers, MOQ range, lead time, sample project descriptions.
- **Phase 1 Pricing & Reviews Panel:** Clear empty states explaining Phase 1 inquiry-only pricing (with direct Call / pre-filled WhatsApp CTA) and Phase 2 buyer quality reviews.
- **Direct Contact Handoff:**
  - Phone number reveal + click-to-call.
  - **«ارسال مشخصات در واتساپ»:** Generates a ready-to-send Persian inquiry message summarizing the user's method, material, and quantity.
- **Source Provenance Footer:** Shows original public source link, crawl timestamp, and `inferred_fields`.

### Screen 4: AI Manufacturing Advisor (`/advisor`)
- **Input Panel:**
  - Free-text Persian description + Quantity input + Priority selector (`تعادل`, `کمترین هزینه`, `بالاترین دقت`, `تحویل فوری`).
  - 5 instant **Example Chips** covering 4 concrete scenarios (waterproof aluminum IoT enclosure, 2,000 plastic housings, 30 stainless brackets, 1 broken steel gear) + **1 vague idea** (`می‌خوام یه دستگاه بسته‌بندی کوچک بسازم`).
- **Concrete Idea Recipe Output (`مسیر پیشنهادی ساخت`):**
  - Summary banner of what the AI understood (`تحلیل نیاز شما`).
  - **Step-by-Step Pipeline Cards:** Each step shows method, recommended material, spec notes, lead time, and a prominent crimson CTA: **`مشاهده کارگاه‌های مناسب این مرحله (X کارگاه)`** → links directly to `/search` with pre-applied filters!
  - **Rejected Alternatives Panel (`چرا روش‌های دیگر پیشنهاد نشد؟`)**: Builds trust through economic & technical reasoning.
  - **DFM Tips & Questions to Ask (`نکات طراحی و سوالات کلیدی`)**.
  - **Matched Paid Mentors & Escalation Card:** Surfaces relevant domain mentors inline and links to `/mentors` with pre-filled recipe context.
- **Vague Idea Output (Honest AI Boundary State):**
  - Honest scope notice explaining why a full single recipe isn't realistic yet.
  - High-level subsystem cards linking into initial workshop exploration.
  - 2–3 clickable **clarifying question chips** (volume, material, CAD readiness) that refine the search/prompt.
  - Prominent **Paid Industrial Consulting** card recommending a scoping session before spending money on production.

### Screen 5: Paid Industrial Mentors (`/mentors`)
- Reachable directly from the unified search bar (`منتور صنعتی`), inline escalations, or top navigation.
- Filterable grid of 6–8 realistic industrial mentor profiles (CNC DFM Specialist, Injection Mold Designer, Sheet Metal & Laser Veteran, Metallurgy/Anodizing Advisor), showing **transparent paid session fees in Tomans** (e.g., `مشاوره ۴۵ دقیقه‌ای • ۱,۲۰۰,۰۰۰ تومان`) and honestly labeled as illustrative demo profiles (`پروفایل نمونه دمو`).
- Profile details: Years of experience, industrial background, specialties, review format (`بررسی نقشه / مشاوره ۴۵ دقیقه‌ای`).
- Interactive **«رزرو و درخواست مشاوره»** modal pre-populated with the user's AI recipe or search intent.

### Screen 6: Data & Ranking Inspector (`/pipeline`) — *Engineering Showcase*
- Built specifically so Torob reviewers can inspect how the sausage is made:
  - **Raw vs. Normalized Split View:** Select any real workshop and view its messy scraped Persian text side-by-side with the strictly honest normalized JSON (`null` / `ثبت نشده` fields, `inferred_fields`, `completeness_score`).
  - **Live Score Breakdown Tester:** Enter any query and see the parsed `برداشت جستجو` tokens plus the exact 5-component weighted score (`Method 35% + Machine 25% + Material/MOQ 20% + Location 10% + Trust 10%`) for the top results.

---

## 3. Dataset Targets for Demo Launch (Phase 2)

- **30–50 Real Normalized Workshops:** Crawled from public Iranian industrial listings across all 8 methods (CNC, laser cutting, sheet metal, injection molding, 3D printing, casting, finishing, and wire EDM) across Tehran/Alborz/Isfahan/Tabriz.
- **6–8 Industrial Mentors:** Illustrative demo profiles covering DFM, mold making, sheet metal, and surface finishing.
- **4 Curated AI Advisor Scenarios + Dynamic Persian Fallback Parser.**

---

## 4. 5-Minute Challenge Video Storyboard (`demo.mp4`)

Torob's challenge specifies a **maximum 5-minute video** covering the problem, product demo, and key decisions:

| Time | Segment | What Happens on Screen |
| :--- | :--- | :--- |
| **0:00 – 0:45** | **1. The Real Problem ("Did You Know This Market Exists?")** | Open with the pitch hook: everyone thinks of Torob for flights, cars, and real estate—yet right outside Tehran, thousands of workshops run identical industrial operations with different quality and pricing. Explain the Unknown-SKU gap and the Phase 1 (discovery + honest empty states) → Phase 2 (pricing & quality transparency) roadmap. |
| **0:45 – 1:55** | **2. Direct Search & Compare Flow** | Start on `/` (Persian RTL unified bar). Search `فرز CNC ۵ محور آلومینیوم شمس‌آباد`. Show live `برداشت جستجو` chips, `چرا این کارگاه؟` explanations, side-by-side comparison (with Phase 1 `استعلام قیمت` CTAs & review empty states), and WhatsApp spec handoff on `/workshops/[slug]`. |
| **1:55 – 3:20** | **3. Grounded AI Advisor (Concrete + Vague) & Paid Mentors** | First test a concrete prompt (*"۵۰ عدد قاب آلومینیومی ضدآب"*) → 2-step recipe + 1-click filtered workshop search. Next test a **vague prompt** (*"می‌خوام یه دستگاه بسته‌بندی کوچک بسازم"*) → show honest AI boundaries, clarifying questions, and booking a **paid Industrial Mentor** on `/mentors`. |
| **3:20 – 4:15** | **4. Under the Hood (`/pipeline`)** | Show `crawl -> normalize -> rank`: inspect raw messy Persian text vs. strictly honest normalized JSON (`ثبت نشده`, `inferred_fields`), plus the 5-factor intent ranking breakdown and `AdvisorProvider` seam. |
| **4:15 – 5:00** | **5. Key Decisions & Phase 2 Vision** | Summarize why pure discovery + paid consulting fits Iran in Phase 1, why refusing to fake Phase 1 prices/reviews builds real workshop trust, and how Phase 2 unlocks full price & quality comparison. |
