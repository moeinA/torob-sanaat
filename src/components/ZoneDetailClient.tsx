"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ChevronLeft,
  ExternalLink,
  MapPin,
  Navigation,
  Search,
  X,
} from "lucide-react";
import {
  INDUSTRIAL_ZONES,
  MANUFACTURING_METHODS,
  normalizePersianText,
  toPersianDigits,
  type IndustrialZoneMeta,
} from "@/lib/taxonomy";
import { DEMO_WORKSHOPS, type Workshop } from "@/lib/workshops";
import { WorkshopCard } from "@/components/WorkshopCard";

const ALL = "all";

function methodTitle(id: string): string {
  return MANUFACTURING_METHODS.find((m) => m.id === id)?.titleFa ?? id;
}

function matchesWorkshopQuery(ws: Workshop, q: string): boolean {
  if (!q.trim()) return true;
  const haystack = normalizePersianText(
    [
      ws.nameFa,
      ws.addressFa,
      ...ws.methods.map(methodTitle),
      ...ws.machines.map((m) => `${m.nameFa} ${m.specFa ?? ""}`),
      ...ws.materialsFa,
    ].join(" ")
  );
  return normalizePersianText(q)
    .split(/\s+/)
    .filter(Boolean)
    .every((token) => haystack.includes(token));
}

export function ZoneDetailClient({ zone }: { zone: IndustrialZoneMeta }) {
  const [query, setQuery] = useState("");
  const [selectedMethod, setSelectedMethod] = useState<string>(ALL);

  const zoneWorkshops = useMemo(
    () => DEMO_WORKSHOPS.filter((ws) => ws.zoneId === zone.id),
    [zone.id]
  );

  // Only show manufacturing methods that actually exist in this zone
  const availableMethods = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const ws of zoneWorkshops) {
      for (const m of ws.methods) {
        counts[m] = (counts[m] ?? 0) + 1;
      }
    }
    return MANUFACTURING_METHODS.filter((m) => counts[m.id] > 0).map((m) => ({
      ...m,
      count: counts[m.id],
    }));
  }, [zoneWorkshops]);

  const filteredWorkshops = useMemo(
    () =>
      zoneWorkshops.filter(
        (ws) =>
          (selectedMethod === ALL ||
            ws.methods.includes(selectedMethod as Workshop["methods"][number])) &&
          matchesWorkshopQuery(ws, query)
      ),
    [zoneWorkshops, selectedMethod, query]
  );

  const hasFilters = selectedMethod !== ALL || query.trim() !== "";

  // OpenStreetMap bounding box (~3km radius around the industrial zone)
  const deltaLng = 0.032;
  const deltaLat = 0.022;
  const osmEmbedUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${(
    zone.lng - deltaLng
  ).toFixed(5)}%2C${(zone.lat - deltaLat).toFixed(5)}%2C${(
    zone.lng + deltaLng
  ).toFixed(5)}%2C${(zone.lat + deltaLat).toFixed(5)}&layer=mapnik&marker=${zone.lat}%2C${zone.lng}`;

  const neshanUrl = `https://neshan.org/maps/@${zone.lat},${zone.lng},14z`;
  const baladUrl = `https://balad.ir/location?latitude=${zone.lat}&longitude=${zone.lng}&zoom=14`;
  const googleMapsUrl = `https://www.google.com/maps?q=${zone.lat},${zone.lng}`;

  const otherZones = INDUSTRIAL_ZONES.filter((z) => z.id !== zone.id);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      {/* Breadcrumb */}
      <nav
        aria-label="مسیر صفحه"
        className="mb-5 flex flex-wrap items-center gap-1.5 text-xs text-slate-500"
      >
        <Link href="/" className="hover:text-slate-900">
          صفحه اصلی
        </Link>
        <ChevronLeft className="h-3.5 w-3.5 text-slate-400" />
        <Link href="/workshops" className="hover:text-slate-900">
          لیست کارگاه‌ها
        </Link>
        <ChevronLeft className="h-3.5 w-3.5 text-slate-400" />
        <span className="font-semibold text-slate-800">{zone.nameFa}</span>
      </nav>

      {/* Top Hero: Zone Identity + Map Location */}
      <section className="grid grid-cols-1 gap-6 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 lg:grid-cols-12">
        {/* Zone Info */}
        <div className="flex flex-col justify-between lg:col-span-7">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-md border border-rose-200 bg-[#FEF2F3] px-2.5 py-1 text-xs font-semibold text-[#D73948]">
                <MapPin className="h-3.5 w-3.5" />
                {zone.cityFa}
              </span>
              {zone.areaHectares && (
                <span className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 tnum">
                  مساحت حدود {toPersianDigits(zone.areaHectares.toLocaleString("en-US"))} هکتار
                </span>
              )}
              <span className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 tnum">
                {toPersianDigits(zoneWorkshops.length)} کارگاه ثبت‌شده
              </span>
            </div>

            <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              {zone.nameFa}
            </h1>

            <p className="mt-2 text-sm leading-7 text-slate-600">{zone.focusFa}</p>

            <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-slate-100 bg-slate-50 px-3.5 py-3 text-xs leading-6 text-slate-700">
              <Navigation className="mt-0.5 h-4 w-4 shrink-0 text-[#D73948]" />
              <div>
                <p className="font-bold text-slate-900">مسیر دسترسی</p>
                <p className="mt-0.5 text-slate-600">{zone.accessFa}</p>
              </div>
            </div>
          </div>

          {/* External map navigation links */}
          <div className="mt-5 flex flex-wrap items-center gap-2">
            <a
              href={neshanUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-[#D73948]/50 hover:text-[#D73948]"
            >
              <span>مسیریابی در نشان</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <a
              href={baladUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-[#D73948]/50 hover:text-[#D73948]"
            >
              <span>مسیریابی در بلد</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <a
              href={googleMapsUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-[#D73948]/50 hover:text-[#D73948]"
            >
              <span>مسیریابی در گوگل مپ</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* Interactive Map Embed with clean light fallback */}
        <div className="lg:col-span-5">
          <div className="relative h-60 w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-50 lg:h-full lg:min-h-[240px]">
            {/* Light fallback visible while map loads or if external OSM is blocked */}
            <div
              aria-hidden="true"
              className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:16px_16px] p-4 text-center"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#D73948] shadow-xs ring-1 ring-slate-200">
                <MapPin className="h-5 w-5" />
              </span>
              <p className="text-xs font-bold text-slate-800">{zone.nameFa}</p>
              <p className="text-[11px] text-slate-500 tnum" dir="ltr">
                {zone.lat.toFixed(4)}, {zone.lng.toFixed(4)}
              </p>
            </div>
            <iframe
              title={`موقعیت ${zone.nameFa} روی نقشه`}
              src={osmEmbedUrl}
              loading="lazy"
              sandbox="allow-scripts allow-same-origin"
              className="relative z-10 h-full w-full border-0 bg-transparent"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      {/* Search inside this industrial zone's workshops */}
      <section className="mt-8">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <h2 className="text-lg font-extrabold text-slate-900 sm:text-xl">
            کارگاه‌های {zone.nameFa}
          </h2>
          <p className="text-sm text-slate-500">
            <span className="font-bold text-slate-800">
              {toPersianDigits(filteredWorkshops.length)}
            </span>{" "}
            از {toPersianDigits(zoneWorkshops.length)} کارگاه
          </p>
        </div>

        {/* In-zone search input + method chips */}
        <div className="mt-4 rounded-xl border border-slate-200 bg-white p-4">
          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={`جستجو در خدمات و دستگاه‌های ${zone.nameFa} (مثلاً: CNC، برش لیزر، آلومینیوم، تزریق...)`}
              aria-label={`جستجو در کارگاه‌های ${zone.nameFa}`}
              className="w-full rounded-lg border border-slate-200 bg-slate-50/60 py-2.5 pr-10 pl-9 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#D73948] focus:bg-white focus:ring-2 focus:ring-[#D73948]/15 focus:outline-none"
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

          {availableMethods.length > 0 && (
            <div className="mt-3 flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => setSelectedMethod(ALL)}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors ${
                  selectedMethod === ALL
                    ? "border-[#D73948] bg-[#FEF2F3] font-bold text-[#B42332]"
                    : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50"
                }`}
              >
                <span>همه فعالیت‌ها</span>
                <span className="text-[11px] opacity-70">
                  {toPersianDigits(zoneWorkshops.length)}
                </span>
              </button>
              {availableMethods.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setSelectedMethod(m.id)}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors ${
                    selectedMethod === m.id
                      ? "border-[#D73948] bg-[#FEF2F3] font-bold text-[#B42332]"
                      : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50"
                  }`}
                >
                  <span>{m.titleFa}</span>
                  <span className="text-[11px] opacity-70">
                    {toPersianDigits(m.count)}
                  </span>
                </button>
              ))}
              {hasFilters && (
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    setSelectedMethod(ALL);
                  }}
                  className="mr-auto inline-flex items-center gap-1 text-xs font-semibold text-[#D73948] hover:underline"
                >
                  <X className="h-3.5 w-3.5" />
                  <span>پاک کردن فیلترها</span>
                </button>
              )}
            </div>
          )}
        </div>

        {/* Workshops Grid */}
        {zoneWorkshops.length === 0 ? (
          <div className="mt-5 rounded-xl border border-dashed border-slate-300 bg-slate-50 px-6 py-12 text-center">
            <p className="text-sm font-semibold text-slate-700">
              هنوز کارگاهی برای {zone.nameFa} در دایرکتوری ثبت نشده است.
            </p>
            <Link
              href="/workshops"
              className="mt-3 inline-block text-xs font-semibold text-[#D73948] hover:underline"
            >
              مشاهده همه کارگاه‌های ثبت‌شده ←
            </Link>
          </div>
        ) : filteredWorkshops.length === 0 ? (
          <div className="mt-5 rounded-xl border border-dashed border-slate-300 bg-slate-50 px-6 py-12 text-center">
            <p className="text-sm font-semibold text-slate-700">
              کارگاهی با این مشخصات در {zone.nameFa} پیدا نشد.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setSelectedMethod(ALL);
              }}
              className="mt-3 text-xs font-semibold text-[#D73948] hover:underline"
            >
              نمایش همه کارگاه‌های {zone.nameFa}
            </button>
          </div>
        ) : (
          <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredWorkshops.map((ws) => (
              <WorkshopCard key={ws.id} ws={ws} />
            ))}
          </div>
        )}
      </section>

      {/* Other Industrial Zones Switcher */}
      <section className="mt-12 border-t border-slate-200 pt-8">
        <h2 className="text-sm font-bold text-slate-800">سایر شهرک‌ها و قطب‌های صنعتی</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {otherZones.map((other) => (
            <Link
              key={other.id}
              href={`/zones/${other.id}`}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-[#D73948]/50 hover:text-[#D73948]"
            >
              <MapPin className="h-3.5 w-3.5 text-[#D73948]" />
              <span>{other.nameFa}</span>
              <span className="text-[11px] text-slate-400">({other.cityFa})</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
