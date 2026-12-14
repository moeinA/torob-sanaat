# Demo Website Scope & 5-Minute Video Storyboard

This document defines the exact scope for the **TorobSanaat (ترب‌صنعت)** live Persian RTL demo web app and the 5-minute video walkthrough for the Torob AI Product Engineer challenge.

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
  - **«چرا این کارگاه؟»** green match-reason pills explaining why the ranker selected it.
  - Actions: `مشاهده مشخصات و تماس` + checkbox `افزودن به مقایسه`.
- **Matched Mentors Strip (`منتورهای مرتبط با این جستجو`):** Surfaces 1–2 relevant domain mentors alongside search results with direct consultation modal access.
- **Sticky Comparison Bar & Drawer (`مقایسه کارگاه‌ها`):** Compare up to 3 workshops side-by-side on machines, materials, MOQ, lead time, and capacity.

### Screen 3: Workshop Detail (`/workshops/[slug]`)
- **Header:** Workshop name, industrial zone, verification badge, capacity status, completeness meter (`امتیاز تکمیل پروفایل: ۸۴/۱۰۰`).
- **Machine Inventory Table:** Structured table of machines (`نام دستگاه`, `مدل`, `مشخصات فنی / محور / تناژ`, `ابعاد کارگیر`, `دقت` — displaying `ثبت نشده` for missing fields).
- **Capabilities & Sample Works:** Supported alloys/polymers, MOQ range, lead time, sample project descriptions.
- **Direct Contact Handoff:**
  - Phone number reveal + click-to-call.
  - **«ارسال مشخصات در واتساپ»:** Generates a ready-to-send Persian inquiry message summarizing the user's method, material, and quantity.
- **Source Provenance Footer:** Shows original public source link, crawl timestamp, and `inferred_fields`.

### Screen 4: AI Manufacturing Advisor (`/advisor`)
- **Input Panel:**
  - Free-text Persian description + Quantity input + Priority selector (`تعادل`, `کمترین هزینه`, `بالاترین دقت`, `تحویل فوری`).
  - 4 instant **Example Chips** covering diverse scenarios (waterproof aluminum IoT enclosure, 2,000 plastic housings, 30 stainless brackets, 1 broken steel gear).
- **Interactive Recipe Output (`مسیر پیشنهادی ساخت`):**
  - Summary banner of what the AI understood (`تحلیل نیاز شما`).
  - **Step-by-Step Pipeline Cards:** Each step shows method, recommended material, spec notes, lead time, and a prominent crimson CTA: **`مشاهده کارگاه‌های مناسب این مرحله (X کارگاه)`** → links directly to `/search` with pre-applied filters!
  - **Rejected Alternatives Panel (`چرا روش‌های دیگر پیشنهاد نشد؟`)**: Builds trust through economic & technical reasoning.
  - **DFM Tips & Questions to Ask (`نکات طراحی و سوالات کلیدی`)**.
  - **Matched Mentors & Escalation Card:** Surfaces relevant domain mentors inline and links to `/mentors` with pre-filled recipe context.

### Screen 5: Industrial Mentors (`/mentors`)
- Reachable directly from the unified search bar (`منتور صنعتی`), inline escalations, or top navigation.
- Filterable grid of 6–8 realistic industrial mentor profiles (CNC DFM Specialist, Injection Mold Designer, Sheet Metal & Laser Veteran, Metallurgy/Anodizing Advisor), honestly labeled as illustrative demo profiles (`پروفایل نمونه دمو`).
- Profile details: Years of experience, industrial background, specialties, review format (`بررسی نقشه / مشاوره ۳۰ دقیقه‌ای`).
- Interactive **«درخواست مشاوره»** modal pre-populated with the user's AI recipe or search intent.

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
| **0:00 – 0:45** | **1. The Real Problem** | Contrast Torob's SKU clarity with Iran's chaotic manufacturing discovery (Instagram/word-of-mouth/Unknown-SKU gap) and why a pure capability search + AI guide wins. |
| **0:45 – 2:00** | **2. Direct Search & Compare Flow** | Start on `/` (Persian RTL). Search `فرز CNC ۵ محور آلومینیوم شمس‌آباد`. Show faceted filters, `چرا این کارگاه؟` match explanations, side-by-side workshop comparison, and WhatsApp spec handoff on `/workshops/[slug]`. |
| **2:00 – 3:15** | **3. AI Advisor → Search → Mentor Flow** | Switch to `/advisor`. Type *"۵۰ عدد قاب آلومینیومی ضدآب برای دستگاه IoT"*. Show the generated 2-step recipe (CNC + Hard Anodizing), why die-casting was rejected, 1-click handoff into filtered search, and mentor escalation to `/mentors`. |
| **3:15 – 4:15** | **4. Under the Hood (`/pipeline`)** | Show `crawl -> normalize -> rank`: inspect raw messy Persian text vs. normalized machine JSON, provenance tracking, and the 5-factor intent ranking breakdown + `AdvisorProvider` interface for LLM drop-in. |
| **4:15 – 5:00** | **5. Key Decisions & Tradeoffs** | Briefly explain why pure search beats heavy escrow in Iran, why machine-level indexing is the real moat, and what was intentionally cut for v1. |
