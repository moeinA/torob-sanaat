"use client";

import Link from "next/link";
import { Suspense, useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { MapPin, Search, SlidersHorizontal, Sparkles, X } from "lucide-react";
import {
  INDUSTRIAL_ZONES,
  MANUFACTURING_METHODS,
  detectLiveIntent,
  normalizePersianText,
  toPersianDigits,
} from "@/lib/taxonomy";
import { DEMO_WORKSHOPS, cityGroupOf, type Workshop } from "@/lib/workshops";
import { WorkshopCard } from "@/components/WorkshopCard";

const ALL = "all";

function methodTitle(id: string): string {
  return MANUFACTURING_METHODS.find((m) => m.id === id)?.titleFa ?? id;
}

const STOP_WORDS = new Set([
  "در",
  "به",
  "از",
  "با",
  "برای",
  "تا",
  "و",
  "یا",
  "میخوام",
  "می",
  "خواهم",
  "بسازم",
  "ساخت",
  "کارگاه",
  "عدد",
  "تعداد",
  "یه",
  "یک",
]);

function buildWorkshopHaystack(ws: Workshop): string {
  const z = INDUSTRIAL_ZONES.find((item) => item.id === ws.zoneId);
  return normalizePersianText(
    [
      ws.nameFa,
      ws.addressFa,
      z?.nameFa ?? "",
      z?.cityFa ?? "",
      z?.focusFa ?? "",
      ...ws.methods.map(methodTitle),
      ...ws.machines.map((m) => `${m.nameFa} ${m.specFa ?? ""}`),
      ...ws.materialsFa,
    ].join(" ")
  );
}

function scoreWorkshopForQuery(ws: Workshop, q: string): number {
  const normalized = normalizePersianText(q);
  if (!normalized) return 1;

  const haystack = buildWorkshopHaystack(ws);
  const tokens = normalized
    .split(/[\s،,.-]+/)
    .filter((t) => t.length > 1 && !STOP_WORDS.has(t));

  let score = 0;

  // Boost when query maps to a known method or zone via taxonomy rules
  const intent = detectLiveIntent(q, "workshops");
  if (intent.detectedMethodId && ws.methods.includes(intent.detectedMethodId)) {
    score += 4;
  }
  if (intent.detectedZoneId && ws.zoneId === intent.detectedZoneId) {
    score += 3;
  }

  let matchedTokens = 0;
  for (const token of tokens) {
    if (haystack.includes(token)) {
      matchedTokens += 1;
      score += 2;
    }
  }

  // Extra boost when every meaningful search token matches
  if (tokens.length > 0 && matchedTokens === tokens.length) {
    score += 5;
  }

  return score;
}

function WorkshopsContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialZone = searchParams.get("zone");
  const validInitialZone =
    initialZone && INDUSTRIAL_ZONES.some((z) => z.id === initialZone) ? initialZone : ALL;

  const [allWorkshops, setAllWorkshops] = useState<Workshop[]>(DEMO_WORKSHOPS);
  const [city, setCity] = useState<string>(
    validInitialZone !== ALL ? cityGroupOf(validInitialZone) : ALL
  );
  const [zone, setZone] = useState<string>(validInitialZone);
  const urlMethod = searchParams.get("method") ?? ALL;
  const [method, setMethod] = useState<string>(urlMethod);
  const urlQuery = searchParams.get("q") ?? "";
  const [query, setQuery] = useState<string>(urlQuery);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  useEffect(() => {
    if (!mobileFiltersOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileFiltersOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileFiltersOpen]);

  // Hydrate live from Cloudflare D1 (/api/workshops) with instant fallback to local snapshot
  useEffect(() => {
    let active = true;
    fetch("/api/workshops")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data?.ok && Array.isArray(data.workshops) && data.workshops.length > 0) {
          setAllWorkshops(data.workshops as Workshop[]);
        }
      })
      .catch(() => {
        // Keep local snapshot if offline
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    setQuery(urlQuery);
  }, [urlQuery]);

  useEffect(() => {
    setMethod(urlMethod);
  }, [urlMethod]);

  const cities = useMemo(() => {
    const seen: string[] = [];
    for (const z of INDUSTRIAL_ZONES) {
      const c = cityGroupOf(z.id);
      if (!seen.includes(c)) seen.push(c);
    }
    return seen;
  }, []);

  const zonesInCity = useMemo(
    () => INDUSTRIAL_ZONES.filter((z) => city === ALL || cityGroupOf(z.id) === city),
    [city]
  );

  // Workshops matching method + search query (location applied separately for counts)
  const baseFiltered = useMemo(() => {
    const byMethod = allWorkshops.filter(
      (ws) =>
        method === ALL ||
        ws.methods.includes(method as Workshop["methods"][number])
    );

    if (!query.trim()) return byMethod;

    return byMethod
      .map((ws) => ({ ws, score: scoreWorkshopForQuery(ws, query) }))
      .filter((item) => item.score > 0)
      .sort((a, b) => b.score - a.score)
      .map((item) => item.ws);
  }, [allWorkshops, method, query]);

  const countByZone = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const ws of baseFiltered) counts[ws.zoneId] = (counts[ws.zoneId] ?? 0) + 1;
    return counts;
  }, [baseFiltered]);

  const countByCity = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const ws of baseFiltered) {
      const c = cityGroupOf(ws.zoneId);
      counts[c] = (counts[c] ?? 0) + 1;
    }
    return counts;
  }, [baseFiltered]);

  const grouped = useMemo(() => {
    return INDUSTRIAL_ZONES.filter(
      (z) =>
        (city === ALL || cityGroupOf(z.id) === city) && (zone === ALL || z.id === zone)
    )
      .map((z) => ({
        zone: z,
        workshops: baseFiltered.filter((ws) => ws.zoneId === z.id),
      }))
      .filter((g) => g.workshops.length > 0);
  }, [baseFiltered, city, zone]);

  const totalShown = grouped.reduce((sum, g) => sum + g.workshops.length, 0);
  const activeFilterCount =
    (city !== ALL ? 1 : 0) + (zone !== ALL ? 1 : 0) + (method !== ALL ? 1 : 0);
  const hasFilters = activeFilterCount > 0 || query.trim() !== "";

  function resetFilters() {
    setCity(ALL);
    setZone(ALL);
    setMethod(ALL);
    setQuery("");
    if (searchParams.toString()) {
      router.replace("/workshops");
    }
  }

  const chipBase =
    "inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors";
  const chipActive = "border-[#D73948] bg-[#FEF2F3] text-[#B42332]";
  const chipIdle = "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50";

  const filterControls = (
    <div className="divide-y divide-slate-100">
      {/* Categories / Methods (Divar-style vertical list) */}
      <div className="pb-5">
        <p className="mb-2.5 text-xs font-semibold text-slate-400">روش‌های ساخت</p>
        <ul className="space-y-0.5">
          <li>
            <button
              type="button"
              onClick={() => setMethod(ALL)}
              className={`flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-right text-xs transition-colors ${
                method === ALL
                  ? "bg-[#FEF2F3] font-bold text-[#D73948]"
                  : "font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900"
              }`}
            >
              <span>همه روش‌های ساخت</span>
            </button>
          </li>
          {MANUFACTURING_METHODS.map((m) => {
            const active = method === m.id;
            return (
              <li key={m.id}>
                <button
                  type="button"
                  onClick={() => setMethod(m.id)}
                  className={`flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-right text-xs transition-colors ${
                    active
                      ? "bg-[#FEF2F3] font-bold text-[#D73948]"
                      : "font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                  }`}
                >
                  <span>{m.titleFa}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* City */}
      <div className="py-5">
        <p className="mb-2.5 text-xs font-semibold text-slate-400">شهر</p>
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => {
              setCity(ALL);
              setZone(ALL);
            }}
            className={`${chipBase} ${city === ALL ? chipActive : chipIdle}`}
          >
            همه شهرها
            <span className="text-[11px] text-slate-400">
              {toPersianDigits(baseFiltered.length)}
            </span>
          </button>
          {cities.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => {
                setCity(c);
                setZone(ALL);
              }}
              className={`${chipBase} ${city === c ? chipActive : chipIdle}`}
            >
              {c}
              <span className="text-[11px] text-slate-400">
                {toPersianDigits(countByCity[c] ?? 0)}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Industrial Zone */}
      <div className="pt-5">
        <p className="mb-2.5 text-xs font-semibold text-slate-400">شهرک / منطقه صنعتی</p>
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setZone(ALL)}
            className={`${chipBase} ${zone === ALL ? chipActive : chipIdle}`}
          >
            همه مناطق
          </button>
          {zonesInCity.map((z) => (
            <button
              key={z.id}
              type="button"
              onClick={() => setZone(z.id)}
              className={`${chipBase} ${zone === z.id ? chipActive : chipIdle}`}
            >
              {z.nameFa}
              <span className="text-[11px] text-slate-400">
                {toPersianDigits(countByZone[z.id] ?? 0)}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="mx-auto max-w-[1440px] lg:flex lg:items-start">
      {/* Desktop static right-side filters sidebar (RTL start) */}
      <aside
        aria-label="فیلترهای کارگاه‌ها"
        className="hidden bg-white px-5 py-6 lg:sticky lg:top-[6.75rem] lg:block lg:h-[calc(100vh-6.75rem)] lg:w-72 lg:shrink-0 lg:overflow-y-auto lg:border-l lg:border-slate-200 xl:w-80"
      >
        <div className="flex items-center justify-between pb-4">
          <h2 className="text-sm font-bold text-slate-900">فیلترها</h2>
          {hasFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="text-xs font-semibold text-[#D73948] hover:underline"
            >
              حذف همه
            </button>
          )}
        </div>

        {filterControls}
      </aside>

      {/* Mobile slide-over filters drawer */}
      {mobileFiltersOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="فیلترهای کارگاه‌ها"
          className="fixed inset-0 z-50 flex justify-start lg:hidden"
        >
          <div
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-[1px]"
            onClick={() => setMobileFiltersOpen(false)}
            aria-hidden="true"
          />
          <div className="relative z-10 flex h-full w-full max-w-xs flex-col bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
              <div className="flex items-center gap-2">
                <h2 className="text-sm font-extrabold text-slate-900">فیلترها</h2>
                {hasFilters && (
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="text-xs font-semibold text-[#D73948] hover:underline"
                  >
                    حذف همه
                  </button>
                )}
              </div>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                aria-label="بستن فیلترها"
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-4">{filterControls}</div>

            <div className="border-t border-slate-100 bg-white px-5 py-3.5">
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="w-full rounded-xl bg-[#D73948] py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#BE2B39]"
              >
                مشاهده {toPersianDigits(totalShown)} کارگاه
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main content area */}
      <div className="min-w-0 flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
        {/* Header + Result summary + Mobile Filters Drawer Button */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-lg font-extrabold tracking-tight text-slate-900 sm:text-xl">
            {query.trim() ? `نتایج جستجو برای «${query.trim()}»` : "لیست کارگاه‌ها"}
          </h1>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-[#D73948]/50 hover:text-[#D73948] lg:hidden"
            >
              <SlidersHorizontal className="h-3.5 w-3.5 text-[#D73948]" />
              <span>فیلترها</span>
              {activeFilterCount > 0 && (
                <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-[#D73948] px-1 text-[10px] font-bold text-white tnum">
                  {toPersianDigits(activeFilterCount)}
                </span>
              )}
            </button>
            {hasFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#D73948] hover:underline"
              >
                <X className="h-3.5 w-3.5" />
                حذف فیلترها
              </button>
            )}
            <p className="text-xs text-slate-500 sm:text-sm">
              <span className="font-bold text-slate-800">{toPersianDigits(totalShown)}</span> کارگاه در{" "}
              <span className="font-bold text-slate-800">{toPersianDigits(grouped.length)}</span> منطقه
            </p>
          </div>
        </div>

        {/* Search bar + Talk to AI CTA on top of the workshops list */}
        <div className="mt-4 flex flex-col gap-2.5 border-b border-slate-100 pb-5 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="جستجو در نام کارگاه، دستگاه، متریال یا شهرک صنعتی..."
              aria-label="جستجو در کارگاه‌ها"
              className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pr-10 pl-9 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#D73948] focus:ring-2 focus:ring-[#D73948]/15 focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="پاک کردن جستجو"
                className="absolute top-1/2 left-2.5 -translate-y-1/2 rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
          <Link
            href="/"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#D73948] px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#BE2B39] sm:text-sm"
          >
            <Sparkles className="h-4 w-4" />
            <span>گفتگو با هوش مصنوعی</span>
          </Link>
        </div>

        {/* Grouped by location */}
        <div className="mt-6">
          {grouped.length === 0 ? (
            <div className="rounded-lg border border-dashed border-slate-300 bg-slate-50 px-6 py-12 text-center">
              <p className="text-sm font-semibold text-slate-700">کارگاهی با این فیلترها پیدا نشد.</p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-3 text-xs font-semibold text-[#D73948] hover:underline"
              >
                نمایش همه کارگاه‌ها
              </button>
            </div>
          ) : (
            <div className="space-y-8">
              {grouped.map(({ zone: z, workshops }) => (
                <section key={z.id} aria-labelledby={`zone-${z.id}`}>
                  <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-100 pb-2">
                    <h2 id={`zone-${z.id}`} className="flex items-center gap-2 text-base font-bold text-slate-900">
                      <MapPin className="h-4 w-4 text-[#D73948]" />
                      <Link href={`/zones/${z.id}`} className="hover:text-[#D73948]">
                        {z.nameFa}
                      </Link>
                      <span className="text-xs font-medium text-slate-400">{z.cityFa}</span>
                    </h2>
                    <p className="text-xs text-slate-500">
                      {toPersianDigits(workshops.length)} کارگاه • {z.focusFa}
                    </p>
                  </div>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
                    {workshops.map((ws) => (
                      <WorkshopCard key={ws.id} ws={ws} />
                    ))}
                  </div>
                </section>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function WorkshopsPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl px-4 py-14 text-sm text-slate-500">
          در حال بارگذاری...
        </div>
      }
    >
      <WorkshopsContent />
    </Suspense>
  );
}
