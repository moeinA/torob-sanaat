"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Search, UserCheck, X } from "lucide-react";

const TYPEWRITER_PHRASES = [
  "فرز CNC ۵ محور آلومینیوم شمس‌آباد",
  "می‌خوام ۵۰ قاب آلومینیومی ضدآب بسازم",
  "برش لیزر استیل ۶ میل تیراژ ۵۰",
  "می‌خوام یه دستگاه بسته‌بندی کوچک بسازم",
  "مشاوره طراحی قالب تزریق پلاستیک",
];

export function UnifiedSearchHero() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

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
    const trimmed = nextQuery.trim();
    if (!trimmed) {
      router.push("/workshops");
      return;
    }
    const params = new URLSearchParams({ q: trimmed });
    router.push(`/workshops?${params.toString()}`);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    navigateWithQuery(query);
  }

  return (
    <div className="bg-[#0B162C]">
      <section className="relative z-10 flex min-h-[calc(90svh-4rem)] items-center overflow-hidden rounded-b-[24px] bg-white">
      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 py-12 text-center sm:px-6">
        <div className="mx-auto max-w-2xl">
          {/* Logo on top of search bar (Torob home style) */}
          <div className="mb-6 inline-flex items-center justify-center gap-3">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#D73948] text-white shadow-sm">
              <svg
                viewBox="0 0 24 24"
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.1"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 3v3M12 18v3M3 12h3M18 12h3" />
                <circle cx="12" cy="12" r="5" />
                <circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none" />
              </svg>
            </span>
            <span className="text-3xl font-extrabold tracking-tight text-[#D73948] sm:text-4xl">
              ترب‌صنعت
            </span>
          </div>

          <h1 className="sr-only">
            ترب‌صنعت — جستجوی کارگاه‌ها، روش‌های تولید و ماشین‌آلات صنعتی ایران
          </h1>

          {/* Unified Torob-Style Smart Bar */}
          <div className="mx-auto max-w-2xl text-right">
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
                  <span>جستجو</span>
                  <ArrowLeft className="h-4 w-4" />
                </button>
              </div>
            </form>
          </div>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-slate-600 sm:text-base">
            <span className="font-bold text-slate-900">از ایده تا ساخت؛</span>{" "}
            جستجوی کارگاه‌ها و ماشین‌آلات صنعتی ایران، یا دریافت مسیر ساخت و منتور مناسب.
          </p>

          <div className="mt-6 flex justify-center">
            <Link
              href="/mentors"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:border-[#D73948]/50 hover:bg-[#FEF2F3] hover:text-[#D73948]"
            >
              <UserCheck className="h-4 w-4 text-[#D73948]" />
              <span>دریافت راهنمایی ساخت</span>
              <ArrowLeft className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
      </section>
    </div>
  );
}
