"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { ArrowLeft, Factory, Menu, Search, UserCheck, X } from "lucide-react";
import { MANUFACTURING_METHODS } from "@/lib/taxonomy";

function TorobBrandLogo() {
  return (
    <Link
      href="/"
      className="flex shrink-0 items-center gap-2.5 text-slate-900 transition-opacity hover:opacity-90"
    >
      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#D73948] text-white shadow-xs">
        <svg
          viewBox="0 0 24 24"
          className="h-5 w-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 3v3M12 18v3M3 12h3M18 12h3" />
          <circle cx="12" cy="12" r="5" />
          <circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none" />
        </svg>
      </span>
      <span className="text-xl font-extrabold tracking-tight text-[#D73948]">
        ترب‌صنعت
      </span>
    </Link>
  );
}

function HeaderSearchForm() {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const urlQuery = searchParams.get("q") ?? "";
  const [query, setQuery] = useState(urlQuery);

  useEffect(() => {
    setQuery(urlQuery);
  }, [urlQuery]);

  function submitQuery(nextValue: string) {
    const trimmed = nextValue.trim();
    const params =
      pathname === "/workshops"
        ? new URLSearchParams(searchParams.toString())
        : new URLSearchParams();

    if (trimmed) {
      params.set("q", trimmed);
    } else {
      params.delete("q");
    }

    const qs = params.toString();
    router.push(qs ? `/workshops?${qs}` : "/workshops");
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    submitQuery(query);
  }

  function handleClear() {
    setQuery("");
    if (pathname === "/workshops" && urlQuery) {
      submitQuery("");
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex w-full max-w-md flex-1 items-center rounded-lg border border-slate-200 bg-white p-1 transition-shadow focus-within:border-[#D73948] focus-within:ring-2 focus-within:ring-[#D73948]/15"
    >
      <div className="relative flex flex-1 items-center">
        <Search className="pointer-events-none mr-2.5 h-4 w-4 shrink-0 text-slate-400" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="جستجوی کارگاه، دستگاه یا متریال..."
          aria-label="جستجوی کارگاه، دستگاه یا متریال"
          className="w-full bg-transparent py-1.5 pr-2 pl-7 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none sm:text-sm"
        />
        {query && (
          <button
            type="button"
            onClick={handleClear}
            aria-label="پاک کردن متن جستجو"
            className="absolute left-1.5 rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      <button
        type="submit"
        className="inline-flex h-8 shrink-0 items-center justify-center gap-1.5 rounded-md bg-[#D73948] px-3.5 text-xs font-bold text-white transition-colors hover:bg-[#BE2B39]"
      >
        <span>جستجو</span>
        <ArrowLeft className="h-3.5 w-3.5" />
      </button>
    </form>
  );
}

function CategoriesStrip({ isHome }: { isHome: boolean }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const activeMethod = pathname === "/workshops" ? searchParams.get("method") : null;

  return (
    <nav
      aria-label="دسته‌بندی روش‌های ساخت"
      className={`flex items-center gap-1 overflow-x-auto ${
        isHome ? "min-w-0 flex-1" : "h-11"
      }`}
    >
      {MANUFACTURING_METHODS.map((method) => {
        const isActive = activeMethod === method.id;
        return (
          <Link
            key={method.id}
            href={`/workshops?method=${method.id}`}
            className={`shrink-0 whitespace-nowrap rounded-md px-2 py-1.5 text-xs transition-colors ${
              isActive
                ? "bg-[#FEF2F3] font-bold text-[#D73948]"
                : "font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900"
            }`}
          >
            {method.titleFa}
          </Link>
        );
      })}
    </nav>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const isHome = pathname === "/";
  const hideHeaderSearch =
    isHome ||
    pathname === "/answer" ||
    pathname === "/workshops" ||
    pathname === "/mentors" ||
    pathname === "/search";
  const containerWidthClass = "max-w-[1440px]";
  const isWorkshopsActive = pathname === "/workshops" || pathname?.startsWith("/zones");
  const isMentorsActive = pathname === "/mentors";

  return (
    <header className="sticky top-0 z-40 border-b border-slate-100 bg-white/95 backdrop-blur-sm">
      {/* Row 1 */}
      <div
        className={`mx-auto flex h-16 items-center justify-between gap-4 px-4 sm:px-6 ${containerWidthClass}`}
      >
        {isHome ? (
          /* Home header: categories directly in top bar (logo sits above hero title) */
          <div className="hidden min-w-0 flex-1 items-center md:flex">
            <Suspense fallback={null}>
              <CategoriesStrip isHome />
            </Suspense>
          </div>
        ) : (
          /* Inner pages header: logo + primary nav links (+ search bar when not hidden) */
          <div className="flex min-w-0 flex-1 items-center gap-4 lg:gap-6">
            <TorobBrandLogo />

            <nav
              aria-label="ناوبری اصلی"
              className="hidden items-center gap-1.5 border-r border-slate-200 pr-4 md:flex"
            >
              <Link
                href="/workshops"
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
                  isWorkshopsActive
                    ? "bg-[#FEF2F3] text-[#D73948]"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                <Factory
                  className={`h-4 w-4 ${
                    isWorkshopsActive ? "text-[#D73948]" : "text-slate-400"
                  }`}
                />
                <span>لیست کارگاه‌ها</span>
              </Link>
              <Link
                href="/mentors"
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
                  isMentorsActive
                    ? "bg-[#FEF2F3] text-[#D73948]"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                <UserCheck
                  className={`h-4 w-4 ${
                    isMentorsActive ? "text-[#D73948]" : "text-slate-400"
                  }`}
                />
                <span>منتورها</span>
              </Link>
            </nav>

            {!hideHeaderSearch && (
              <div className="hidden min-w-0 flex-1 md:flex">
                <Suspense fallback={null}>
                  <HeaderSearchForm />
                </Suspense>
              </div>
            )}
          </div>
        )}

        {/* Mobile brand fallback on home when top categories are hidden */}
        {isHome && (
          <div className="md:hidden">
            <TorobBrandLogo />
          </div>
        )}

        <div className="flex shrink-0 items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100"
            aria-label={mobileOpen ? "بستن منو" : "باز کردن منو"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Row 2 on inner pages (workshops, mentors, etc.): categories bar under logo & search */}
      {!isHome && (
        <div className="hidden border-t border-slate-100 bg-white/95 md:block">
          <div className={`mx-auto px-4 sm:px-6 ${containerWidthClass}`}>
            <Suspense fallback={null}>
              <CategoriesStrip isHome={false} />
            </Suspense>
          </div>
        </div>
      )}

      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-3 md:hidden">
          {!hideHeaderSearch && (
            <div className="mb-3">
              <Suspense fallback={null}>
                <HeaderSearchForm />
              </Suspense>
            </div>
          )}

          <div className="mb-3 flex flex-wrap gap-2 border-b border-slate-100 pb-3">
            <Link
              href="/workshops"
              onClick={() => setMobileOpen(false)}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold ${
                isWorkshopsActive
                  ? "border-[#D73948]/40 bg-[#FEF2F3] text-[#D73948]"
                  : "border-slate-200 bg-white text-slate-700"
              }`}
            >
              <Factory className="h-3.5 w-3.5 text-[#D73948]" />
              <span>لیست کارگاه‌ها</span>
            </Link>
            <Link
              href="/mentors"
              onClick={() => setMobileOpen(false)}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold ${
                isMentorsActive
                  ? "border-[#D73948]/40 bg-[#FEF2F3] text-[#D73948]"
                  : "border-slate-200 bg-white text-slate-700"
              }`}
            >
              <UserCheck className="h-3.5 w-3.5 text-[#D73948]" />
              <span>منتورها</span>
            </Link>
          </div>

          <div>
            <p className="mb-2 px-1 text-[11px] font-semibold text-slate-400">
              دسته‌بندی روش‌های ساخت
            </p>
            <div className="flex flex-wrap gap-1.5">
              {MANUFACTURING_METHODS.map((method) => (
                <Link
                  key={method.id}
                  href={`/workshops?method=${method.id}`}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 hover:border-[#D73948]/40 hover:text-[#D73948]"
                >
                  {method.titleFa}
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
