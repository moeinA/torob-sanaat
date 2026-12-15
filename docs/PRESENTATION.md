# ترب‌صنعت (TorobSanaat) — Presentation Deck & Live Demo Script

**Format:** 10-slide narrative (~5–7 minutes total: 4 min story, design & engineering decisions + 2–3 min live product walkthrough)
**Live Product URL:** [https://torob-sanaat.moeinabolhasanib.workers.dev](https://torob-sanaat.moeinabolhasanib.workers.dev)
**Repository:** [https://github.com/moeinA/torob-sanaat](https://github.com/moeinA/torob-sanaat)

---

## Slide 1 — Title & Opening Hook
**Title:** ترب‌صنعت | TorobSanaat — از ایده تا ساخت
**Subtitle:** موتور پاسخ هوشمند ساخت، دایرکتوری کارگاه‌ها و شهرک‌های صنعتی ایران

**Speaker Notes (30s):**
- When people hear *"Build the Torob of X"*, they usually think of flights, cars, or real estate.
- Yet right outside Tehran—in Shamsabad (2,891 hectares), Abbasabad, Shadabad, Eshtehard, Isfahan, Tabriz, Mashhad, and Shiraz—there is a massive, real industrial market where thousands of workshops run CNC mills, fiber lasers, press brakes, and injection molders every day.
- And searching for them today is completely broken. That's why I built **TorobSanaat**.

---

## Slide 2 — The Real Problem: The "Unknown-SKU Gap"
**Key Visual:** Side-by-side comparison — *Consumer Torob (Known SKU)* vs. *Iranian Manufacturing (No SKU)*

- **Consumer Torob:** User searches `iPhone 15 128GB` → compares **price & seller trust**.
- **Manufacturing Reality:**
  1. **Fragmented, unstructured supply:** Workshops advertise on Instagram, Divar, or word-of-mouth—without structured machine specs, axes, tonnage, materials, or MOQs.
  2. **The Unknown-SKU Gap:** A founder or designer rarely knows the machine name—they have a *part or idea* (e.g., *"۵۰ قاب آلومینیومی ضدآب"*). Picking the wrong process (e.g., injection molding for 50 aluminum parts) wastes tens of millions of Tomans.
  3. **Heavy middlemen don't fit Iran:** Workshop masters (`استادکارها`) and buyers prefer direct negotiation by phone/WhatsApp once capabilities match. What's missing is **structured discovery + grounded upfront guidance**.

**Speaker Notes (40s):**
- Highlight that half the friction isn't just "finding a phone number"—it's knowing *which manufacturing process* makes technical and economic sense for your material and volume before calling a shop.

---

## Slide 3 — Competitive & Market Check (Iran)
**Key Takeaways:**
- Checked existing Iranian platforms: classifieds (`Divar`, `Iran-Tejarat`), static yellow pages (`Ketab Avval`), and individual workshop websites.
- **The Gap:** None combine (1) plain-Persian AI process guidance, (2) structured machine-level capability search across industrial zones, and (3) human DFM mentor escalation in one Torob-fast experience.

**Speaker Notes (20s):**
- Keep this crisp: show that the market is real and underserved by modern search/AI UX.

---

## Slide 4 — Product Architecture: 3 Connected Layers
**Key Visual:** Simple 3-column flow diagram

1. **AI Answer Engine (`/` & `/mentors`):** Ask in plain Persian → 3–4 sentence engineering answer (process + DFM tip + mentor advice) + **both** matching workshops and mentors.
2. **Real Industrial Zones & Workshop Directory (`/workshops`, `/zones/[zoneId]`):** 15 verified Iranian industrial zones + 28 real Iranian workshops across 9 manufacturing methods.
3. **Paid Industrial Mentorship (`/mentors`):** Escalation layer for complex DFM, mold design, or broad device ideas where an AI alone shouldn't overpromise.

**Speaker Notes (30s):**
- Emphasize the Torob DNA: asset-light discovery + direct handoff, with a clear **Phase 1 → Phase 2** path (honest inquiry CTAs in Phase 1 rather than faking prices or reviews).

---

## Slide 5 — Design Process & UX Iterations
**Key Visual:** Before/after highlights of key UX decisions

- **Search Engine → Answer Engine:** Evolved the homepage from a static search redirect into a **full-height expandable single-page chat** (`100svh - 4rem`) where the prompt box smoothly docks to the bottom, answers stream with thinking + typing feedback, and a pinned close bar resets cleanly.
- **Visual Craft & Torob Identity:**
  - **20×20 Pixel-Art Mechanical Gear Logo & Favicon** inspired by Torob's own pixel-art style (`تربچت`), iterated from a spiky silhouette to a crisp 8-tooth flat-cut mechanical cog.
  - **3×3 Apple-Minimal Bento Grid:** 9 custom left-aligned studio macro renders (clean negative space on the right for RTL Persian text, fixed text widths to eliminate hover re-wrapping, zero haze/flare).
  - **Typography & Micro-Polish:** Self-hosted `PelakFA`, uniform `1px` non-scaling SVG icon strokes, hidden inner scrollbars, and **system-default Dark Mode** with zero-flash init and header toggle.
  - **Mobile-First Verification (`390×844`):** Divar-style desktop sidebar turns into a slide-over mobile **فیلترها** drawer; caught and fixed CSS Grid horizontal card overflow on mobile.

**Speaker Notes (50s):**
- Walk through 2–3 concrete design iterations you actually made (e.g., removing outer clutter from workshop cards so details live in a portaled PDP modal, fixing dark-mode readability on mentor cards and bento titles, and testing mobile at 390px).

---

## Slide 6 — From Mock Data to Real Iranian Supply (Cloudflare D1)
**Key Numbers:**
- **15 Verified Real Industrial Zones:** Shamsabad (`2,891 ha`), Abbasabad (`1,029 ha`), Paytakht (`669 ha`), Parand (`358 ha`), Nasirabad (`260 ha`), Chahardangeh (`240 ha`), Shadabad, Khavaran (`250 ha`), Simindasht Karaj (`95 ha`), Eshtehard (`1,650 ha`), Jey Isfahan (`310 ha`), Morchekhort (`535 ha`), Shahid Salimi Tabriz (`1,100 ha`), Tous Mashhad (`430 ha`), Shiraz (`1,400 ha`) — with verified GPS coordinates, highway routes, sandboxed OSM embeds, and Neshan/Balad/Google Maps links.
- **28 Real Iranian Workshops in Cloudflare D1 (`torob-sanaat-db`):** Real workshop names, zones, addresses, machine specs, materials, and official websites across all 9 manufacturing methods.

**Speaker Notes (30s):**
- Explain why moving from static arrays to **Cloudflare D1** matters: both `/api/workshops` and `/api/chat` query live SQLite rows at the edge, making the catalog ready for self-serve workshop onboarding (`ثبت کارگاه`) without frontend redeploys.

---

## Slide 7 — Technical Architecture & Grounded AI (RAG)
**Key Visual:** Request flow diagram

```
Browser (Next.js 15 Static/SSG, RTL, Dark Mode)
   │
   ├── GET /api/workshops ──▶ Cloudflare Worker ──▶ Cloudflare D1 (torob-sanaat-db)
   │
   └── POST /api/chat ──────▶ Cloudflare Worker
                                 ├── 1. Edge Security (Origin, Rate Limit 20/min, 8KB cap)
                                 ├── 2. Top-K D1 Retrieval (16 best candidates + city boost)
                                 ├── 3. Workers AI (Llama 3.3 70B FP8 Fast → 3.1 8B fallback)
                                 └── 4. Strict Hydration (only real D1 IDs, strict city filter)
```

- **Zero Hallucinated Workshops:** The LLM selects IDs from the Top-K D1 candidates, and the Worker hydrates only verified database rows.
- **Resilient Fallback:** Automatic fallback from Llama 3.3 70B → Llama 3.1 8B → client-side deterministic engine.

**Speaker Notes (40s):**
- Highlight that everything runs on one unified Cloudflare edge stack (`env.ASSETS`, `env.DB`, `env.AI`) with zero exposed third-party API keys.

---

## Slide 8 — Engineering Decisions, AI Guardrails & Security
**What We Deliberately Enforced (and Cut):**

1. **Off-Topic & Prompt-Injection Guardrails:**
   - Unrelated prompts (*"میخوام سالاد درست کنم"*) or system-prompt extraction attempts return `resultKind: "off_topic"` with a polite Persian boundary message and **zero cards**.
2. **Strict City/Zone Honesty:**
   - When a user asks for Shiraz, both D1 retrieval and post-filtering return **only** Shiraz workshops—never silently padding with Isfahan or Tehran shops.
3. **Production Edge Security:**
   - `Origin` allowlist (`403`), per-IP sliding-window rate limiter (`429`), `8 KB` body cap (`413`), generic `502` errors, full HTTP security headers (`HSTS`, `CSP`, `X-Frame-Options: DENY`, `nosniff`), and sandboxed map `<iframe>`s.
4. **Intentional Non-Goals:**
   - No fabricated prices or fake 4.8★ reviews, no risky CAD auto-quoting, no heavy escrow middleman.

**Speaker Notes (40s):**
- This slide demonstrates **product judgment (`تصمیم‌هایی که گرفتی`)** — knowing what *not* to build and proving the AI knows when to say "no".

---

## Slide 9 — Live Product Walkthrough (2–3 Minutes)
**URL:** [https://torob-sanaat.moeinabolhasanib.workers.dev](https://torob-sanaat.moeinabolhasanib.workers.dev)

Follow this exact 5-step sequence live on screen:
1. **Homepage & Visual Polish (20s):**
   - Show the clean centered prompt box, 20×20 pixel-art gear logo, toggle **Dark Mode** in the header, and hover over the **3×3 Apple-minimal bento cards** to show smooth expansion without text reflow.
2. **Live AI Answer Engine — Concrete Engineering Prompt (45s):**
   - Type: `می‌خوام ۵۰ قاب آلومینیومی ضدآب برای دستگاه الکترونیکی بسازم، چه روشی بهتره؟`
   - Point out the smooth full-height expansion, thinking dots, typing animation, **3–4 sentence DFM answer** (CNC + anodizing, not injection molding!), and **both** grounded D1 workshop cards + mentor cards.
   - Click a workshop card to open the **PDP modal** (city chip, full machines/materials, address, call/copy, official website).
3. **AI Guardrails & City Honesty (30s):**
   - Follow up with an off-topic prompt: `میخوام سالاد درست کنم` → show clean refusal with **zero cards**.
   - Ask a city-specific prompt: `تو شیراز کارگاه CNC خوب سراغ داری؟` → show **only** Shiraz (`مجموعه صنعتی آیین صنعت فارس`, zero Isfahan/Tehran leakage).
   - Click the pinned **بستن** button to collapse back cleanly.
4. **Real Workshops & Industrial Zones (35s):**
   - Open `/workshops` from the header: filter by method/city, show city chips on cards, and resize (or toggle mobile view) to show the **فیلترها** slide-over drawer.
   - Click **شهرک صنعتی شمس‌آباد** (`/zones/shamsabad`) to show real hectares (`۲٬۸۹۱ هکتار`), highway access, sandboxed OpenStreetMap embed, and Neshan/Balad/Google Maps routing.
5. **Mentors + Live AI Advisor (20s):**
   - Open `/mentors`: show the same live Workers AI box at the top, clean single-row filter strip, spacious mentor cards, and click `رزرو مشاوره` to show the booking modal.

---

## Slide 10 — What's Next (Phase 2 & Scale)
1. **Self-Serve Workshop Onboarding (`ثبت کارگاه`):** Direct form writing new workshop submissions into Cloudflare D1 (with moderation/verification flag).
2. **Automated Supply Scaling (28 → 1,000+ Workshops):** Scheduled Persian crawler + LLM extraction pipeline normalizing messy directory/Instagram/website listings into D1.
3. **Phase 2 Transparency:** Indicative machine-hour price ranges and verified buyer quality reviews once direct inquiry volume builds.
4. **Thank You & Q&A** — [torob-sanaat.moeinabolhasanib.workers.dev](https://torob-sanaat.moeinabolhasanib.workers.dev)
