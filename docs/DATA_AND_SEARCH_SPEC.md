# Data, Search, Ranking & AI Specification: TorobSanaat

This document specifies the domain taxonomy, canonical data schemas, real-data crawl & Persian normalization pipeline, intent-based ranking algorithm, and AI Manufacturing Advisor architecture.

---

## 1. Manufacturing Domain Taxonomy

To transform messy Persian workshop descriptions into structured search facets, TorobSanaat normalizes all supply and queries into canonical enums.

### 1.1 Core Manufacturing Methods (`methods`)

| Canonical ID | Persian Label | Common Persian / Pinglish Synonyms Normalized |
| :--- | :--- | :--- |
| `cnc_machining` | فرز و تراش CNC | فرز سی‌ان‌سی، تراش CNC، ماشین‌کاری، فرز ۳ محور، ۵ محور، تراشکاری دقیق |
| `laser_cutting` | برش لیزر فلزات و غیرفلزات | لیزر فایبر، برش لیزر استیل، برش لیزر آهن، برش لیزر پلکسی، CO2 |
| `sheet_metal` | ورق‌کاری و خمکاری | خم CNC، پانچ ورق، برش گیوتین، جوشکاری آرگون، ساخت باکس فلزی |
| `injection_molding` | تزریق پلاستیک | دستگاه تزریق، تولید قطعات پلاستیکی، تزریق ۲۰۰ تن، قالب‌گیری پلاستیک |
| `3d_printing` | پرینت سه‌بعدی صنعتی | نمونه‌سازی سریع، SLA، SLS، FDM، پرینت رزین، پرینت فلز |
| `casting` | ریخته‌گری و دایکست | دایکست آلومینیوم، ریخته‌گری دقیق، ریخته‌گری ماسه‌ای، زاماک |
| `surface_finishing` | آبکاری و پوشش سطح | آنودایزینگ، رنگ الکترواستاتیک، آبکاری کروم، آبکاری گالوانیزه، سندبلاست |
| `wire_edm_mold` | وایرکات، اسپارک و قالب‌سازی | وایرکات، اسپارک، ساخت قالب تزریق، قالب سنبه و ماتریس |

### 1.2 Canonical Materials (`materials`)
- **Metals:** `aluminum_6061` (آلومینیوم ۶۰۶۱), `aluminum_7075` (آلومینیوم ۷۰۷۵), `steel_st37` (فولاد ST37 / آهن), `steel_ck45` (فولاد CK45), `steel_mo40` (فولاد MO40), `stainless_304` (استیل ۳۰۴), `stainless_316` (استیل ۳۱۶), `brass` (برنج), `copper` (مس), `galvanized` (ورق گالوانیزه).
- **Polymers & Non-Metals:** `abs` (ABS), `polycarbonate` (پلی‌کربنات / PC), `nylon_pa` (پلی‌آمید / نایلون), `ptfe_teflon` (تفلون / PTFE), `pmma_plexiglass` (پلکسی‌گلاس), `pom_delrin` (پلی‌استال / دلرین), `silicone` (سیلیکون).

### 1.3 Major Iranian Industrial Zones (`industrial_zones`)
- **Tehran Province:** شمس‌آباد، عباس‌آباد، چهاردانگه، شادآباد (بازار آهن و صنعت)، خاوران، خرمدشت (پردیس)، نصیرآباد، پرند.
- **Alborz / Karaj:** کمال‌شهر، سیمین‌دشت، بهارستان، اشتهارد، صفادشت.
- **Other Hubs:** شهرک صنعتی جی (اصفهان)، شهرک صنعتی امیرکبیر (اصفهان)، شهرک صنعتی شهید سلیمی (تبریز)، شهرک صنعتی توس (مشهد).

---

## 2. Core Data Schemas (TypeScript)

```typescript
export type MethodId =
  | "cnc_machining"
  | "laser_cutting"
  | "sheet_metal"
  | "injection_molding"
  | "3d_printing"
  | "casting"
  | "surface_finishing"
  | "wire_edm_mold";

export type BatchTier = "prototype" | "low" | "medium" | "mass";
// prototype: 1-10 | low: 10-100 | medium: 100-1000 | mass: 1000+

export type CapacityStatus = "immediate" | "normal" | "busy";

export interface Machine {
  id: string;
  name_fa: string;              // e.g. "فرز CNC ۵ محور"
  method: MethodId;
  brand_model?: string;         // e.g. "DMG MORI DMU 50" or "Haas VF-2"
  axes?: number;                // 3, 4, 5 for CNC
  laser_power_kw?: number;      // e.g. 3, 6, 12 kW
  max_thickness_mm?: number;    // e.g. 10 mm steel cut capacity
  tonnage?: number;             // e.g. 160, 250 ton for injection/press
  envelope_mm?: {
    x: number;
    y: number;
    z?: number;
  };
  tolerance_mm?: number;        // e.g. 0.02
}

export interface WorkshopProvenance {
  source_name: string;          // e.g. "sanatbazar.ir", "public_directory"
  source_url: string;
  crawled_at: string;           // ISO timestamp
  raw_text: string;             // Original messy Persian listing
  inferred_fields: string[];    // Fields extracted/inferred via deterministic rules (strictly no fabricated specs)
}

export interface WorkshopPriceInfo {
  mode: "inquiry_only" | "indicative_rate"; // Phase 1 uses "inquiry_only" unless explicitly published
  label_fa?: string;
}

export interface Workshop {
  id: string;
  slug: string;
  name_fa: string;
  city: string;
  industrial_zone: string | null; // e.g. "شهرک صنعتی شمس‌آباد" or null -> "ثبت نشده"
  methods: MethodId[];
  machines: Machine[];
  materials: string[];            // Canonical material IDs
  min_moq: number | null;         // null when absent in raw listing -> "ثبت نشده"
  max_moq?: number | null;
  batch_tiers: BatchTier[];
  typical_lead_time_days: [number, number] | null;
  capacity_status: CapacityStatus | null;
  price_info: WorkshopPriceInfo;  // Phase 1 default: { mode: "inquiry_only" } -> CTA "استعلام قیمت مستقیم"
  reviews_count: number;          // Phase 1 default: 0 -> honest empty state for Phase 2 reviews
  verified: boolean;
  completeness_score: number;     // 0 - 100
  response_rate_pct?: number;
  contact: {
    phone?: string;
    whatsapp?: string;
    website?: string;
    address_fa: string;
  };
  sample_works_fa: string[];
  provenance: WorkshopProvenance;
}

export interface Mentor {
  id: string;
  slug: string;
  name_fa: string;
  title_fa: string;               // e.g. "مهندس ارشد DFM و ماشین‌کاری CNC"
  years_experience: number;
  specialties: MethodId[];
  topics_fa: string[];            // e.g. ["طراحی قالب", "انتخاب آلیاژ", "تحمل‌پذیری و آب‌بندی"]
  consultation_fee_toman: number; // Paid consulting fee per session (e.g. 1200000)
  session_duration_min: number;   // e.g. 45
  consultation_formats_fa: string[];
  bio_fa: string;
  is_demo_profile: true;          // Explicitly labeled illustrative mentor profile in v1
}

export type UnifiedSearchMode = "auto" | "workshops" | "mentors";

export interface SearchQueryIntent {
  raw_query: string;
  methods: MethodId[];
  materials: string[];
  industrial_zone?: string;
  city?: string;
  desired_quantity?: number;
  batch_tier?: BatchTier;
  min_axes?: number;
  min_laser_kw?: number;
  min_thickness_mm?: number;
  min_tonnage?: number;
  only_verified?: boolean;
  only_immediate_capacity?: boolean;
}

export interface RankedWorkshopResult {
  workshop: Workshop;
  match_score: number;          // 0 - 100
  score_breakdown: {
    method: number;
    machine: number;
    material_moq: number;
    location: number;
    trust_completeness: number;
  };
  match_reasons_fa: string[];   // 2-4 human-readable Persian badges
}
```

---

## 3. Real Data Crawling & Persian Normalization Pipeline

To demonstrate Torob's `crawl offers -> normalize messy data` loop faithfully without fabricating fake provenance:

### 3.1 Stage 1 — Ethical Public Crawl (`data/raw/`)
- Collect **30–50 real, publicly available Iranian workshop profiles** across all 8 manufacturing methods from open industrial directories, B2B listing portals, and workshop websites (respecting `robots.txt` and reasonable request intervals).
- Save immutable snapshots in `data/raw/workshops_raw.json` containing `source_name`, `source_url`, `crawled_at`, and the verbatim `raw_text`.

### 3.2 Stage 2 — Persian Text Normalization (`scripts/normalize/`)
Before extracting entities, every `raw_text` passes through deterministic Persian cleaning:
1. **Character unification:** Convert Arabic `ي` → `ی`, `ك` → `ک`, `ة` → `ه`.
2. **Digit unification:** Normalize Persian/Arabic digits (`۰۱۲...` / `٠١٢...`) to ASCII (`012...`) for regex numeric parsing.
3. **Spacing & ZWNJ cleanup:** Normalize half-spaces (`نیم‌فاصله`) and strip noisy emojis/Instagram hashtags.
4. **Synonym canonicalization:** Map variants like `سی ان سی` / `cnc` / `سی‌ان‌سی` → `cnc`, `۵ محور` / `پنج محور` / `5 axis` → `5_axes`, `شمس آباد` → `شمس‌آباد`.

### 3.3 Stage 3 — Spec Extraction, Strict No-Fabrication Honesty & Completeness Scoring (`data/normalized/workshops.json`)
- **Rule + dictionary extractors** pull:
  - Methods (`فرز`, `تراش`, `برش لیزر`, `تزریق`, `وایرکات`, `خم`, `آنودایز`)
  - Machine metrics via regex:
    - Axes: `(\d+)\s*(محور|axis)`
    - Laser power: `(\d+(?:\.\d+)?)\s*(کیلووات|kw)`
    - Tonnage: `(\d+)\s*(تن|ton)`
    - Sheet thickness: `تا\s*(\d+)\s*(میل|میلیمتر|mm)`
  - Industrial zones & cities via gazetteer matching.
  - Contact numbers (`021`, `09xx`, WhatsApp links).
- **Strict No-Fabrication Policy:** Missing attributes (such as `min_moq`, `typical_lead_time_days`, `capacity_status`, or unmentioned machine specs) are **never fabricated or filled with synthetic numbers**—they remain `null` in `workshops.json` and display honestly as **`ثبت نشده`** in the UI. Any attribute derived deterministically from raw text (e.g., mapping `قبول سفارش تکی` → `min_moq: 1`) is explicitly recorded in `provenance.inferred_fields` so reviewers can inspect raw vs. structured data in `/pipeline`.
- **Completeness Score (0–100):**
  - Has ≥ 1 method (20 pts) + ≥ 1 machine with spec (25 pts) + ≥ 2 materials (15 pts) + MOQ & lead time (15 pts) + industrial zone & contact (15 pts) + sample works/verification (10 pts).

---

## 4. Unified Query Routing, Intent Ranking & Explainability

### 4.1 Unified Query Router (`detectQueryMode`) & Editable `برداشت جستجو` Chips
From the homepage unified smart bar (`همه / هوشمند` | `کارگاه و دستگاه` | `منتور صنعتی`):
- **Mentor Mode (`منتور صنعتی`)** or queries containing mentorship cues (`مشاوره`, `منتور`, `استادکار`, `بررسی نقشه`, `DFM`) route to mentor matching (`/mentors?q=...`).
- **Idea / Outcome Queries** in `همه / هوشمند` mode (e.g., `"می‌خوام ۵۰ عدد قاب آلومینیومی ضدآب بسازم"` — containing product nouns or intent verbs like `می‌خوام بسازم`, `تولید کنم`, `چطور بسازم` without a specific machine query) route to `/advisor?q=...`, generating the AI recipe + matched workshops + matched mentors.
- **Direct Spec / Capability Queries** (e.g., `"فرز CNC ۵ محور آلومینیوم شمس‌آباد تیراژ ۳۰"` or `"برش لیزر استیل ۶ میل"`):
  1. Normalize Persian text using the Stage 2 cleaner.
  2. Extract explicit entities (`cnc_machining`, `min_axes: 5`, `aluminum`, `شمس‌آباد`, `desired_quantity: 30` → `batch_tier: "low"`, `min_thickness_mm`).
  3. Render these extracted entities as **removable `برداشت جستجو` chips** above the search results so users can toggle off or adjust any parsed constraint live.
  4. Merge with active sidebar facets and surface relevant domain mentors alongside ranked workshops.

### 4.2 Weighted Composite Ranking (`match_score`: 0–100)
Each candidate workshop is scored across 5 dimensions:
- **Method Match (35%):** Exact match on requested `MethodId`(s). Hard penalty if method doesn't match when user selected/queried a specific process.
- **Machine Capability Fit (25%):** Checks whether at least one `Machine` satisfies spec constraints (`axes >= min_axes`, `laser_power_kw >= min_laser_kw`, `tonnage >= min_tonnage`). Awards partial credit for adjacent capabilities.
- **Material & MOQ Fit (20%):** Checks material intersection and whether `min_moq <= desired_quantity <= (max_moq ?? Infinity)` or matching `batch_tier`.
- **Location / Industrial Zone Fit (10%):** Exact industrial zone match (`10/10`), same city/province (`6/10`), adjacent industrial hub (`3/10`).
- **Trust & Data Completeness (10%):** Combines `verified` status, `capacity_status === "immediate"` bonus, and `completeness_score`.

### 4.3 Deterministic Persian Explainability (`match_reasons_fa`)
Rather than returning an opaque score, the ranker emits 2–4 concrete Persian reasons derived directly from the winning dimensions:
- Machine match → `"دارای دستگاه فرز CNC ۵ محور"`
- MOQ match → `"پذیرش سفارش تیراژ پایین (حداقل ۱۰ عدد)"`
- Material match → `"تخصص در آلومینیوم ۶۰۶۱ و ۷۰۷۵"`
- Location match → `"مستقر در شهرک صنعتی شمس‌آباد"`
- Capacity → `"دارای ظرفیت آزاد فوری"`

---

## 5. AI Manufacturing Advisor Engine (`AdvisorProvider`)

### 5.1 Clean Provider Boundary
The UI and search bridge depend only on an abstract interface, allowing v1 (scripted + dynamic parser) and v2 (live LLM) to be swapped with zero UI changes:

```typescript
export interface AdvisorInput {
  description_fa: string;
  quantity?: number;
  priority?: "cost" | "precision" | "speed";
}

export interface RecipeStep {
  step_number: number;
  title_fa: string;
  method: MethodId;
  recommended_material_id: string;
  recommended_material_fa: string;
  spec_notes_fa: string;
  estimated_lead_days: string;
  search_params: {
    method: MethodId;
    material?: string;
    batch_tier?: BatchTier;
    min_axes?: number;
  };
}

export interface RejectedMethod {
  method_fa: string;
  reason_fa: string;
}

export interface ManufacturingRecipe {
  id: string;
  specificity: "concrete" | "vague";
  source_mode: "curated_scenario" | "dynamic_parser" | "llm";
  understood_summary_fa: string;
  honest_boundary_note_fa?: string; // Shown when specificity === "vague"
  subsystems_fa?: string[];         // High-level building blocks for vague multi-part ideas
  clarifying_questions_fa?: string[]; // 2-3 quick refinement prompts for vague ideas
  inferred_quantity_tier: BatchTier;
  steps: RecipeStep[];
  rejected_alternatives: RejectedMethod[];
  dfm_tips_fa: string[];
  questions_for_workshop_fa: string[];
  mentor_escalation: {
    recommended: boolean;
    reason_fa: string;
    suggested_specialty_fa: string;
  };
}

export interface AdvisorProvider {
  analyzeNeed(input: AdvisorInput): Promise<ManufacturingRecipe>;
}
```

### 5.2 v1 Implementation: 100% Client-Side `ScriptedHybridAdvisor`
v1 runs **100% client-side** with zero backend API routes (enabling Next.js `output: 'export'` deployment to **Cloudflare Pages**), while guaranteeing **zero latency, zero API key friction, and deterministic quality** during the 5-minute demo:

1. **Curated High-Craft Showcase Scenarios (Tier 1):**
   - *Scenario A (Concrete):* Waterproof aluminum IoT/electronic enclosure (`قاب آلومینیومی ضدآب` / `باکس الکترونیکی`) at low volume (10–100) → `CNC Machining (6061 Aluminum)` + `Hard Anodizing` (explains why die-casting mold isn't economical at 50 units; flags O-ring groove DFM & paid mentor escalation).
   - *Scenario B (Concrete):* Mass-market plastic consumer housing (`قاب پلاستیکی` / `بدنه دستگاه`) at 1,000+ units → `Wire EDM & Mold Making` + `Plastic Injection Molding (ABS/PC)` (explains why 3D printing/CNC fails at unit economics for 2,000+ units; flags draft angles & mold mentor review).
   - *Scenario C (Concrete):* Custom industrial stainless/steel mounting brackets (`براکت` / `شاسی ورق` / `سینی فلزی`) at 20–200 units → `Fiber Laser Cutting` + `CNC Sheet Metal Bending` + `Electrostatic Powder Coating`.
   - *Scenario D (Concrete):* Single broken mechanical part / spare gear (`چرخ‌دنده` / `قطعه یدکی تکی` / `پروتوتایپ`) → `Reverse Engineering + 3-Axis/4-Axis CNC (CK45/MO40)` or `Industrial 3D Printing`.
   - *Scenario E (Vague Idea):* Broad multi-subsystem product idea (e.g., `می‌خوام یه دستگاه بسته‌بندی کوچک بسازم` or `یه گجت هوشمند خانگی`) → sets `specificity: "vague"`, explains honestly why a single manufacturing recipe would be misleading, lists high-level subsystems (sheet-metal body, machined shaft/rollers, electronics housing), offers 3 clickable clarifying questions (quantity, target material, drawing availability), and prioritizes booking a **paid Industrial Mentor**.
2. **Dynamic Persian Intent Parser Fallback (Tier 2):**
   - If the user types any custom Persian prompt that doesn't match a curated scenario verbatim, the parser checks specificity first:
     - **If concrete cues exist** (identifiable part + material or quantity): extracts **Quantity** (`\d+` or words like `تکی`, `۵۰ تا`, `هزار عدد`), **Material cues** (`آلومینیوم`, `استیل`, `آهن`, `فولاد`, `پلاستیک`, `برنج`, `پلکسی`), and **Geometry/part cues** (`قاب/باکس/محفظه`, `ورق/براکت/پانل`, `محور/شفت/بوش`, `چرخ‌دنده`, `نمونه/پروتوتایپ`, `ضدآب/IP65`) → synthesizes ordered `RecipeStep[]`, rejected methods, DFM checklist, and valid `search_params`.
     - **If too vague** (very short query or broad machine/device request with no material, quantity, or single-part noun): returns `specificity: "vague"` with tailored clarifying questions, relevant starting subsystems, and a paid consultant escalation rather than fabricating precise tolerances.

### 5.3 Future v2 Drop-In: `LLMAdvisor`
- In a future backend-enabled phase, an `LLMAdvisor` implementing `AdvisorProvider` can call Gemini or OpenAI with strict JSON schema output matching `ManufacturingRecipe`, grounding recommended `MethodId` and `material` values against §1 and falling back automatically to `ScriptedHybridAdvisor`.
