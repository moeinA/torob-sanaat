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

## Decision 3: Machine-Level Indexing & Strict No-Fabrication Honesty vs. Synthetic Clean Data

- **Choice:** Index individual **machines and technical parameters** (CNC axes, laser wattage, sheet thickness, press tonnage, alloy grades, MOQ), **never fabricate missing crawled fields** (display `ثبت نشده` when absent in real listings), and rank richer workshops higher via `completeness_score`.
- **Alternative Considered:** Simple city + category tagging (like Divar or yellow pages), or filling missing scraped specs with made-up defaults so every card looks full.
- **Why This Choice:** A shop with a 3-axis CNC and a shop with a 5-axis DMG MORI serve completely different parts, so machine-level normalization is the real **data moat**. At the same time, inventing fake MOQs or lead times on real Iranian workshop profiles destroys buyer trust—and fails engineering scrutiny in `/pipeline`. Keeping unknowns `null` (`ثبت نشده`) while explicitly tagging rule-derived attributes (`inferred_fields`) is both honest and incentivizes workshops to complete their profiles.
- **Tradeoff:** Some real crawled cards look sparser than others. We turn that into a feature by surfacing `completeness_score` in ranking and letting reviewers inspect raw vs. normalized data in `/pipeline`.

---

## Decision 4: 100% Client-Side `ScriptedHybridAdvisor` & Static Export (Cloudflare Pages) Behind `AdvisorProvider`

- **Choice:** Ship v1 as a **100% client-side Next.js static export (`output: 'export'`)** deployed on **Cloudflare Pages**, powered by `ScriptedHybridAdvisor` (curated scenarios + dynamic Persian intent parser) behind a clean TypeScript `AdvisorProvider` interface—deferring live LLM API routes to a later phase.
- **Alternative Considered:** Hard-wiring live OpenAI/Gemini backend API routes from day one.
- **Why This Choice:**
  1. **Zero-failure live demo & Iranian accessibility:** Hosted on Cloudflare Pages with zero backend runtime dependencies, external LLM rate limits, or API-key leakage risks—anyone on Torob's committee can test every flow instantaneously.
  2. **Grounded taxonomy:** Deterministic rules guarantee that every recommended `method`, `material`, and `batch_tier` maps 100% validly onto real workshops in our search index—zero hallucinated filters or dead links.
  3. **Production-ready seam:** Because the UI consumes a strict `ManufacturingRecipe` contract from `AdvisorProvider`, adding a live `LLMAdvisor` backend route later requires plugging in one provider implementation without changing UI or schemas.
- **Tradeoff:** Truly exotic multi-part mechanical assemblies get a structured general-purpose recipe in v1 rather than open-ended conversational back-and-forth—which is precisely where **Mentor Escalation** steps in.

---

## Decision 5: Unified Torob Smart Bar Across Workshops, AI Advisor & Mentors

- **Choice:** Unify all three entry paths into **one Torob-style smart bar** on `/` (`همه / هوشمند` | `کارگاه و دستگاه` | `منتور صنعتی`), automatically routing plain-Persian product ideas to AI Recipe + workshops + mentors and direct spec queries to ranked workshops + relevant mentors.
- **Alternative Considered:** Splitting Workshop Search, AI Advisor, and Mentors into completely isolated pages.
- **Why This Choice:** Users rarely arrive thinking *"I need an AI advisor"* vs. *"I need a search engine"*—they arrive with a question or part requirement. Torob's signature UX is one clean search box that figures out intent and gets out of the way.

---

## Decision 6: Industrial-Zone Chips & Self-Hosted Fonts Over External Map Tiles & CDNs

- **Choice:** Use fast **industrial-zone (`شهرک صنعتی`) filter chips** + a **Side-by-Side Comparison Drawer** (skipping external map tiles in v1) and **self-host the Vazirmatn font** inside the static bundle.
- **Alternative Considered:** Embedding Leaflet/Mapbox tiles and loading Google Fonts from external CDNs.
- **Why This Choice:** External map tile servers and font CDNs frequently stall or get throttled in Iran. Self-hosted fonts + industrial-zone pills load instantaneously and match how Iranian engineers actually locate shops (by `شهرک صنعتی`, not street coordinates).

---

## Decision 7: Transparent Match Explanations (`چرا این کارگاه؟`) + Live `/pipeline` Inspector

- **Choice:** Surface deterministic match reasons (`برداشت جستجو` chips + `چرا این کارگاه؟` badges) on every search result AND include a dedicated `/pipeline` ("پشت‌صحنه داده و رتبه‌بندی") view in the demo app.
- **Alternative Considered:** Hiding normalization and ranking logic inside offline scripts.
- **Why This Choice:**
  - For **buyers**, seeing *"✓ فرز ۵ محور فعال | ✓ قبول تیراژ زیر ۵۰ عدد | ✓ مستقر در شمس‌آباد"* builds immediate confidence compared to generic ads.
  - For **Torob's AI Product Engineer reviewers**, being able to inspect *raw scraped Persian listing → strictly honest normalized JSON → weighted score breakdown* directly in the browser proves the engineering rigor behind the UI.

---

## Decision 8: Phase 1 Honest Empty States & CTAs for Price & Quality (Deferring Rates & Reviews to Phase 2)

- **Choice:** In Phase 1, keep workshop cards and profiles focused on verified capabilities and show clean, honest **Price Inquiry CTAs (`استعلام قیمت مستقیم`)** plus an explicit **Reviews & Quality Empty State** (*«امتیاز کیفیت و نظرات خریداران در فاز ۲ فعال می‌شود»*)—deferring indicative price rates and buyer reviews to **Phase 2**.
- **Alternative Considered:** Pre-filling synthetic hourly CNC rates or fabricated 4.8★ reviews so cards look closer to retail Torob on day one.
- **Why This Choice:** Unlike consumer electronics, manufacturing prices depend on drawings, alloys, and tolerances, and most Iranian workshops do not publish public price lists yet. Faking prices or reviews in Phase 1 immediately destroys credibility with real workshop owners and engineers. Honest CTAs + empty states set clear expectations for Phase 2 outreach while keeping the Phase 1 search & comparison flow genuinely useful.
- **Tradeoff:** Phase 1 comparison compares capabilities, machines, MOQ, lead time, and completeness rather than price numbers—which we explicitly frame as the Phase 1 → Phase 2 roadmap in the PRD and demo.

---

## Decision 9: Paid Industrial Consulting (`مشاوره پولی`) vs. Free Community Q&A

- **Choice:** Structure Industrial Mentorship as **paid consulting sessions** with transparent Toman fees (`consultation_fee_toman`) rather than an unpaid Q&A forum.
- **Alternative Considered:** Free community Q&A threads or unpaid volunteer mentorship.
- **Why This Choice:** Senior DFM engineers and veteran `استادکارها` will not sustain high-quality blueprint reviews for free. Making TorobSanaat a **client-acquisition and paid consulting channel** aligns incentives on both supply sides: workshops get paying manufacturing clients, and mentors get paid consulting engagements.

---

## Decision 10: Grounded AI Boundaries (Graceful Vague-Idea Handling)

- **Choice:** Teach `ScriptedHybridAdvisor` to explicitly detect **vague or multi-subsystem ideas** (`specificity: "vague"`) and respond with honest scope limits, high-level building blocks, 2–3 clarifying questions, and a paid consultant escalation—rather than forcing a detailed recipe on underspecified prompts.
- **Alternative Considered:** Always outputting confident multi-step specs for every input, no matter how ambiguous.
- **Why This Choice:** For an **AI Product Engineer** submission, showing an AI that knows *when not to overpromise* ("too good to be true" hallucinations) demonstrates far stronger product judgment than flashy but unrealistic answers.

---

## Decision 11: Explicit Non-Goals (What We Intentionally Cut for v1)

To ship a focused, deeply usable product rather than a bloated prototype, the following are **explicitly out of scope for v1 / Phase 1**:
1. **No automated 3D CAD (.STEP / .IGES) instant price quoting:** Accurate CNC/mold pricing in Iran depends heavily on fluctuating raw material spot prices and fixture complexity; fake auto-prices destroy workshop trust.
2. **No payment gateway, escrow, or logistics management:** Preserves Torob's asset-light search DNA.
3. **No workshop ERP / machine scheduling software:** Workshops only need an up-to-date capability profile and a simple capacity status (`ظرفیت آزاد فوری / عادی / شلوغ`).
4. **No fabricated prices, fake reviews, or invented machine specs:** Unknown crawled fields stay `ثبت نشده`, Phase 1 pricing uses direct inquiry CTAs, Phase 1 reviews use clean empty states, and demo mentor profiles are explicitly labeled as illustrative demo profiles.
