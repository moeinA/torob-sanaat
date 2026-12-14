# Key Product Decisions & Tradeoffs: TorobSanaat

This document records the core product and engineering decisions made in designing TorobSanaat—explicitly addressing *"تصمیم‌هایی که گرفتی"* (why these choices were made and what was intentionally cut).

---

## Decision 1: Pure Search & Direct Lead Handoff vs. Managed RFQ / Escrow Marketplace

- **Choice:** Pure search, capability comparison, and direct workshop handoff (Call / WhatsApp with a structured spec summary)—mirroring Torob's asset-light model.
- **Alternative Considered:** A full Xometry/Protolabs-style managed marketplace with online CAD auto-quoting, escrow payments, and platform-managed QA/shipping.
- **Why This Choice:**
  1. **Trust & workflow fit in Iran:** Industrial buyers and workshop masters (`استادکارها`) prefer negotiating custom tolerances, material availability, and delivery directly by phone or WhatsApp. Forcing rigid upfront escrow creates massive friction and disintermediation risk.
  2. **Cold-start speed:** Indexing real workshop capabilities scales 10× faster than onboarding shops into a complex ERP/escrow workflow.
  3. **Torob DNA:** Torob wins by solving **discovery, normalization, and ranking**—not by becoming a logistics company.
- **Tradeoff:** We give up transaction visibility after the click in v1. We mitigate this by sending a pre-formatted Persian spec message via WhatsApp/contact modal and tracking click-to-contact intent cleanly.

---

## Decision 2: Three-Layer Funnel (Direct Search + AI Advisor + Human Mentors) vs. Search-Only

- **Choice:** Pair classic Torob-style faceted search with an **AI Manufacturing Advisor** and an **Industrial Mentorship Directory**.
- **Alternative Considered:** Building only a directory/search engine for workshops.
- **Why This Choice:**
  - In consumer e-commerce, users already know the product name. In manufacturing, **half the market doesn't know what process to search for** (the *Unknown-SKU Gap*).
  - Meanwhile, an AI advisor alone is unsafe for high-stakes DFM decisions (e.g., designing a 400M-Toman injection mold or a watertight seal). Escalating edge cases to human mentors builds trust and keeps users inside the ecosystem until they are ready to contact a workshop.
- **Tradeoff:** Slightly broader product surface area. We keep it tightly focused by making every AI recipe step end in a **1-click filtered workshop search**—so the advisor and mentors act as direct demand funnels into search, not disconnected side products.

---

## Decision 3: Machine-Level Indexing vs. Coarse Category Tags

- **Choice:** Index individual **machines and technical parameters** (CNC axes, laser wattage, press tonnage, working envelope, alloy grades, MOQ) rather than coarse categories like *"تراشکاری"*.
- **Alternative Considered:** Simple city + category tagging (like Divar or yellow pages).
- **Why This Choice:** A shop with a 3-axis CNC and a shop with a 5-axis DMG MORI are both "CNC workshops", yet they serve completely different parts. Machine-level normalization is the actual **data moat** that enables intent-based ranking (`rank by user intent`) and concrete `چرا این کارگاه؟` explanations.
- **Tradeoff:** Higher upfront data normalization complexity and occasional missing specs in raw listings. We handle this explicitly with a `completeness_score` (`0–100`) and transparent tracking of `scraped` vs. `enriched` fields.

---

## Decision 4: Scripted + Dynamic Hybrid Advisor First Behind an `AdvisorProvider` Boundary

- **Choice:** Ship v1 with `ScriptedHybridAdvisor` (curated showcase recipes + dynamic Persian intent parser) behind a clean TypeScript `AdvisorProvider` interface, rather than requiring a live LLM API key for the demo.
- **Alternative Considered:** Hard-wiring live OpenAI/Gemini API calls directly into the frontend/API route.
- **Why This Choice:**
  1. **Demo reliability:** During a live committee evaluation or 5-minute video demo in Iran, external LLM APIs can fail due to latency, rate limits, or network restrictions.
  2. **Grounded taxonomy:** Deterministic rules guarantee that every recommended `method`, `material`, and `batch_tier` maps 100% validly onto real workshops in our search index—zero hallucinated filters or dead links.
  3. **Production-ready seam:** Because the UI consumes a strict `ManufacturingRecipe` contract from `AdvisorProvider`, plugging in Gemini/OpenAI (`LLMAdvisor`) in v2 requires adding one provider file with automatic fallback.
- **Tradeoff:** Truly exotic multi-part mechanical assemblies get a structured general-purpose recipe in v1 rather than deep conversational back-and-forth—which is precisely where the **Mentor Escalation** flow steps in.

---

## Decision 5: Transparent Match Explanations (`چرا این کارگاه؟`) + Live `/pipeline` Inspector

- **Choice:** Surface deterministic match reasons on every search card AND include a dedicated `/pipeline` ("پشت‌صحنه داده و رتبه‌بندی") view in the demo app.
- **Alternative Considered:** Hiding normalization and ranking logic inside backend scripts.
- **Why This Choice:**
  - For **buyers**, seeing *"✓ فرز ۵ محور فعال | ✓ قبول تیراژ زیر ۵۰ عدد | ✓ مستقر در شمس‌آباد"* builds immediate confidence compared to generic ads.
  - For **Torob's AI Product Engineer reviewers**, being able to click a tab and inspect *raw scraped Persian listing → normalized JSON → weighted score breakdown* proves the engineering rigor behind the UI.

---

## Decision 6: Explicit Non-Goals (What We Intentionally Cut for v1)

To ship a focused, deeply usable product rather than a bloated prototype, the following are **explicitly out of scope for v1**:
1. **No automated 3D CAD (.STEP / .IGES) instant price quoting:** Accurate CNC/mold pricing in Iran depends heavily on fluctuating raw material spot prices and fixture complexity; fake auto-prices destroy workshop trust.
2. **No payment gateway, escrow, or logistics management:** Preserves Torob's asset-light search DNA.
3. **No workshop ERP / machine scheduling software:** Workshops only need an up-to-date capability profile and a simple capacity status (`ظرفیت آزاد فوری / عادی / شلوغ`).
4. **No fabricated "fake reviews" or fake dynamic prices:** Where data is scraped from public directories, provenance is preserved honestly; where specs are enriched for demo completeness, it is labeled.
