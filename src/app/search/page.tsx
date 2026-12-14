"use client";

import Link from "next/link";
import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowRight, Wrench } from "lucide-react";
import { INDUSTRIAL_ZONES, MANUFACTURING_METHODS } from "@/lib/taxonomy";

function SearchStubContent() {
  const searchParams = useSearchParams();
  const q = searchParams.get("q");
  const methodId = searchParams.get("method");
  const zoneId = searchParams.get("zone");

  const methodTitle = MANUFACTURING_METHODS.find((m) => m.id === methodId)?.titleFa;
  const zoneTitle = INDUSTRIAL_ZONES.find((z) => z.id === zoneId)?.nameFa;

  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
        <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#FEF2F3] text-[#D73948]">
          <Wrench className="h-5 w-5" />
        </div>
        <h1 className="text-xl font-extrabold text-slate-900">
          صفحه جستجو و مقایسه کارگاه‌ها (مرحله بعدی طراحی UX)
        </h1>
        <p className="mt-2 text-sm leading-7 text-slate-600">
          مسیر جستجو به‌درستی متصل است. در گام بعدی ساخت رابط کاربری، چیپ‌های قابل‌ویرایش
          «برداشت جستجو»، فیلترهای صنعتی، کارت‌های کارگاه با دکمه استعلام قیمت فاز ۱ و
          جدول مقایسه کنار هم روی این صفحه پیاده‌سازی می‌شوند.
        </p>

        {(q || methodTitle || zoneTitle) && (
          <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs">
            <p className="font-bold text-slate-800">پارامترهای دریافت‌شده از صفحه اصلی:</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {q && (
                <span className="rounded-md border border-slate-200 bg-white px-2.5 py-1 text-slate-700">
                  عبارت: {q}
                </span>
              )}
              {methodTitle && (
                <span className="rounded-md border border-rose-200 bg-rose-50 px-2.5 py-1 text-[#B42332]">
                  روش: {methodTitle}
                </span>
              )}
              {zoneTitle && (
                <span className="rounded-md border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-emerald-800">
                  منطقه: {zoneTitle}
                </span>
              )}
            </div>
          </div>
        )}

        <div className="mt-6">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
          >
            <ArrowRight className="h-4 w-4" />
            <span>بازگشت به صفحه اصلی</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-3xl px-4 py-14 text-sm text-slate-500">
          در حال بارگذاری...
        </div>
      }
    >
      <SearchStubContent />
    </Suspense>
  );
}
