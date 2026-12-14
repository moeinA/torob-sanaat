"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Compass, Search, X } from "lucide-react";
import { IndustrialGlassCube } from "@/components/IndustrialGlassCube";
import { detectLiveIntent } from "@/lib/taxonomy";

const TYPEWRITER_PHRASES = [
  "فرز CNC ۵ محور آلومینیوم شمس‌آباد",
  "می‌خوام ۵۰ قاب آلومینیومی ضدآب بسازم",
  "برش لیزر استیل ۶ میل تیراژ ۵۰",
  "می‌خوام یه دستگاه بسته‌بندی کوچک بسازم",
  "مشاوره طراحی قالب تزریق پلاستیک",
];

const CHIP_TONE_CLASSES: Record<string, string> = {
  method: "border-rose-200 bg-rose-50 text-[#B42332]",
  material: "border-slate-200 bg-slate-100 text-slate-800",
  spec: "border-sky-200 bg-sky-50 text-sky-800",
  zone: "border-emerald-200 bg-emerald-50 text-emerald-800",
  quantity: "border-violet-200 bg-violet-50 text-violet-800",
  vague: "border-amber-300 bg-amber-50 text-amber-900",
};

export function UnifiedSearchHero() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const liveIntent = useMemo(() => detectLiveIntent(query, "auto"), [query]);

  useEffect(() => {
    if (query.length > 0) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const currentPhrase = TYPEWRITER_PHRASES[phraseIndex];

    if (prefersReducedMotion) {
      setCharIndex(currentPhrase.length);
      return;
    }

    let delay = isDeleting ? 28 : 55;

    if (!isDeleting && charIndex === currentPhrase.length) {
      delay = 1800;
    } else if (isDeleting && charIndex === 0) {
      delay = 280;
    }

    const timer = window.setTimeout(() => {
      if (!isDeleting) {
        if (charIndex < currentPhrase.length) {
          setCharIndex((c) => c + 1);
        } else {
          setIsDeleting(true);
        }
      } else {
        if (charIndex > 0) {
          setCharIndex((c) => c - 1);
        } else {
          setIsDeleting(false);
          setPhraseIndex((idx) => (idx + 1) % TYPEWRITER_PHRASES.length);
        }
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [query, phraseIndex, charIndex, isDeleting]);

  const typedPlaceholder = TYPEWRITER_PHRASES[phraseIndex].slice(0, charIndex);

  function navigateWithQuery(nextQuery: string) {
    const intent = detectLiveIntent(nextQuery, "auto");
    const params = new URLSearchParams();
    if (nextQuery.trim()) {
      params.set("q", nextQuery.trim());
    }
    if (intent.targetRoute === "/search") {
      if (intent.detectedMethodId) params.set("method", intent.detectedMethodId);
      if (intent.detectedZoneId) params.set("zone", intent.detectedZoneId);
    }
    const qs = params.toString();
    router.push(qs ? `${intent.targetRoute}?${qs}` : intent.targetRoute);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    navigateWithQuery(query);
  }

  return (
    <section className="relative flex min-h-[calc(90svh-4rem)] items-center border-b border-slate-100 bg-white">
      <div className="mx-auto w-full max-w-6xl px-4 py-10 text-right sm:px-6">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          {/* Right Column (RTL Start): Headline -> Search Bar -> Subtitle */}
          <div className="lg:col-span-7">
            <h1 className="max-w-3xl text-2xl font-extrabold leading-snug tracking-tight text-slate-900 sm:text-4xl sm:leading-tight">
              از ایده یا نقشه تا{" "}
              <span className="text-[#D73948]">کارگاه مناسب ساخت</span>
            </h1>

            {/* Unified Torob-Style Smart Bar */}
            <div className="mt-5 max-w-2xl">
              {/* Search Form Box */}
              <form
                onSubmit={handleSubmit}
                className="rounded-lg border border-slate-200 bg-white p-1.5 transition-shadow focus-within:border-[#D73948] focus-within:ring-2 focus-within:ring-[#D73948]/15"
              >
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                  <div className="relative flex flex-1 items-center">
                    <Search className="pointer-events-none mr-3 h-4 w-4 shrink-0 text-slate-400" />
                    {!query && (
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-y-0 right-10 left-3 flex items-center overflow-hidden text-sm text-slate-400"
                      >
                        <span className="truncate">
                          {typedPlaceholder}
                          <span className="mr-0.5 inline-block h-4 w-[2px] translate-y-0.5 animate-pulse bg-[#D73948]" />
                        </span>
                      </div>
                    )}
                    <input
                      type="text"
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      aria-label="جستجوی کارگاه، روش تولید یا ایده ساخت"
                      className="w-full bg-transparent py-2.5 pr-2.5 pl-9 text-sm text-slate-900 focus:outline-none"
                    />
                    {query && (
                      <button
                        type="button"
                        onClick={() => setQuery("")}
                        aria-label="پاک کردن متن جستجو"
                        className="absolute left-2 rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-md bg-[#D73948] px-5 text-sm font-bold text-white transition-colors hover:bg-[#BE2B39] sm:h-11"
                  >
                    <span>{liveIntent.ctaLabelFa}</span>
                    <ArrowLeft className="h-4 w-4" />
                  </button>
                </div>
              </form>

              {/* Live Intent Preview Panel */}
              {query.trim().length > 0 && (
                <div className="mt-2.5 rounded-lg border border-slate-200 bg-slate-50/90 px-3.5 py-2.5 text-xs">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-slate-700">
                      <Compass className="h-3.5 w-3.5 text-[#D73948]" />
                      <span>{liveIntent.destinationLabelFa}</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => navigateWithQuery(query)}
                      className="font-semibold text-[#D73948] hover:underline"
                    >
                      اجرا و مشاهده نتایج ←
                    </button>
                  </div>

                  {liveIntent.chips.length > 0 && (
                    <div className="mt-2 flex flex-wrap items-center gap-1.5">
                      <span className="text-[11px] font-medium text-slate-500">
                        برداشت لحظه‌ای:
                      </span>
                      {liveIntent.chips.map((chip) => (
                        <span
                          key={chip.key}
                          className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[11px] font-medium ${
                            CHIP_TONE_CLASSES[chip.tone] ?? CHIP_TONE_CLASSES.material
                          }`}
                        >
                          {chip.labelFa}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>

            <p className="mt-5 max-w-2xl text-sm leading-7 text-slate-500 sm:text-base">
              کارگاه و دستگاه مناسب رو پیدا کن، یا ایده‌ات رو بگو تا مسیر ساخت و منتور مناسب رو پیشنهاد بدیم.
            </p>
          </div>

          {/* Left Column (RTL End): Interactive 3D Glassy Industrial Cube */}
          <div className="lg:col-span-5">
            <IndustrialGlassCube />
          </div>
        </div>
      </div>
    </section>
  );
}
