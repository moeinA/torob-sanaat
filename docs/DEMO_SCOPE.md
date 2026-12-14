# Demo Website Scope & 5-Minute Video Storyboard

This document defines the exact scope for the **TorobSanaat (ترب‌صنعت)** live Persian RTL demo web app and the 5-minute video walkthrough for the Torob AI Product Engineer challenge.

---

## 1. Technical Stack (Demo Implementation Blueprint)

- **Framework:** Next.js (App Router) + TypeScript
- **Styling & RTL:** Tailwind CSS with native `dir="rtl"` and `lang="fa"`, **Vazirmatn** Google/local font, Torob Crimson (`#D73948`) + Industrial Slate (`#1E293B` / `#475569`) palette.
- **Data Pipeline:** Python/Node scripts (`scripts/crawl/`, `scripts/normalize/`) generating versioned static JSON (`data/raw/` → `data/normalized/workshops.json`) so the deployed web app runs instantaneously with zero external database latency.
- **Search & AI:** Deterministic client/server TypeScript ranking engine (`lib/ranking.ts`) + `ScriptedHybridAdvisor` (`lib/advisor/`) behind the `AdvisorProvider` interface.
- **Deployment Target:** Vercel (public live URL for Torob reviewers to test directly, per challenge criteria: *"اگه محصولت آنلاینه، لینکش رو هم بذار که خودمون امتحانش کنیم"*).

---

## 2. Core Screens & Interactive Flows

### Screen 1: Homepage (`/`)
- **Torob-inspired Search-First Hero:**
  - Clean header with `ترب‌صنعت` badge, navigation (`جستجوی کارگاه‌ها`، `مشاور هوشمند ساخت`، `منتورهای صنعتی`، `پشت‌صحنه داده`).
  - Dual-mode hero toggle:
    - **Mode A — «جستجوی مستقیم کارگاه و دستگاه»:** Classic search input with instant suggestions (`فرز CNC ۵ محور شمس‌آباد`، `برش لیزر استیل ۶ میل`، `تزریق پلاستیک ۲۰۰ تن`).
    - **Mode B — «نمی‌دونم چه دستگاهی لازم دارم (مشاور هوشمند)»:** Guided plain-Persian prompt box that jumps straight into `/advisor` with the user's text.
  - **Quick Method Tiles:** 8 manufacturing methods with workshop counts and iconic industrial visuals.
  - **Industrial Zone Shortcuts:** Quick pills for شمس‌آباد، عباس‌آباد، شادآباد، چهاردانگه، کرج، اصفهان، تبریز.

### Screen 2: Capability Search & Compare (`/search`)
- **Left/Top Filter Rail (RTL right side):** Method, Material, Batch Tier (`تیراژ`), Industrial Zone, Machine Specs (Axes / Laser kW / Tonnage), `فقط کارگاه‌های تأییدشده`, `دارای ظرفیت آزاد فوری`.
- **Sort Controls:** بهترین تطابق با نیاز شما (Intent Match), بالاترین کامل‌بودن پروفایل, فوری‌ترین زمان تحویل.
- **Workshop Result Cards:**
  - Workshop name, city & industrial zone, verified badge, capacity pill.
  - Top 2–3 key machines as clean technical badges (`فرز CNC ۵ محور • کورس 650×500mm`, `تراش CNC`).
  - **«چرا این کارگاه؟»** green match-reason pills explaining why the ranker selected it.
  - Actions: `مشاهده مشخصات و تماس` + checkbox `افزودن به مقایسه`.
- **Sticky Comparison Bar & Modal (`مقایسه کارگاه‌ها`):** Compare up to 3 workshops side-by-side on machines, materials, MOQ, lead time, and capacity.

### Screen 3: Workshop Detail (`/workshops/[slug]`)
- **Header:** Workshop name, industrial zone, verification badge, capacity status, completeness meter (`امتیاز تکمیل پروفایل: ۹۲/۱۰۰`).
- **Machine Inventory Table:** Structured table of machines (`نام دستگاه`, `مدل`, `مشخصات فنی / محور / تناژ`, `ابعاد کارگیر`, `دقت`).
- **Capabilities & Sample Works:** Supported alloys/polymers, MOQ range, lead time, sample project descriptions.
- **Direct Contact Handoff:**
  - Phone number reveal + click-to-call.
  - **«ارسال مشخصات در واتساپ»:** Generates a ready-to-send Persian inquiry message summarizing the user's method, material, and quantity!
- **Source Provenance Footer:** Shows original public source & crawl timestamp.

### Screen 4: AI Manufacturing Advisor (`/advisor`)
- **Input Panel:**
  - Free-text Persian description + Quantity input + Priority selector (`تعادل`, `کمترین هزینه`, `بالاترین دقت`, `تحویل فوری`).
  - 4 instant **Example Chips** covering diverse scenarios (waterproof aluminum IoT enclosure, 2,000 plastic housings, 30 stainless brackets, 1 broken steel gear).
- **Interactive Recipe Output (`مسیر پیشنهادی ساخت`):**
  - Summary banner of what the AI understood (`تحلیل نیاز شما`).
  - **Step-by-Step Pipeline Cards:** Each step shows method, recommended material, spec notes, lead time, and a prominent crimson CTA: **`مشاهده کارگاه‌های مناسب این مرحله (X کارگاه)`** → links directly to `/search` with pre-applied filters!
  - **Rejected Alternatives Panel (`چرا روش‌های دیگر پیشنهاد نشد؟`)**: Builds trust through economic & technical reasoning.
  - **DFM Tips & Questions to Ask (`نکات طراحی و سوالات کلیدی`)**.
  - **Mentor Escalation Card:** Contextual prompt linking to `/mentors` for complex DFM/mold reviews.

### Screen 5: Industrial Mentors (`/mentors`)
- Filterable grid of 6–8 realistic industrial mentor profiles (CNC DFM Specialist, Injection Mold Designer, Sheet Metal & Laser Veteran, Metallurgy/Anodizing Advisor).
- Profile details: Years of experience, industrial background, specialties, review format (`بررسی نقشه / مشاوره ۳۰ دقیقه‌ای`).
- Interactive **«درخواست مشاوره»** modal (pre-fills context if user arrived from the AI Advisor).

### Screen 6: Data & Ranking Inspector (`/pipeline`) — *Engineering Showcase*
- Built specifically so Torob reviewers can inspect how the sausage is made:
  - **Raw vs. Normalized Split View:** Select any real workshop and view its messy scraped Persian text side-by-side with the extracted structured JSON (`machines`, `materials`, `industrial_zone`, `completeness_score`, `enriched_fields`).
  - **Live Score Breakdown Tester:** Enter any query and see the exact 5-component weighted score (`Method 35% + Machine 25% + Material/MOQ 20% + Location 10% + Trust 10%`) for the top results.

---

## 3. Dataset Targets for Demo Launch (Phase 2)

- **25–40 Real Normalized Workshops:** Crawled from public Iranian industrial listings across CNC, laser cutting, sheet metal, injection molding, 3D printing, casting, finishing, and wire EDM across Tehran/Alborz/Isfahan/Tabriz.
- **6–8 Industrial Mentors:** Covering DFM, mold making, sheet metal, and surface finishing.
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
