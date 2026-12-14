"use client";

import Link from "next/link";
import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowRight, UserCheck } from "lucide-react";

function MentorsStubContent() {
  const searchParams = useSearchParams();
  const q = searchParams.get("q");

  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
        <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#FEF2F3] text-[#D73948]">
          <UserCheck className="h-5 w-5" />
        </div>
        <h1 className="text-xl font-extrabold text-slate-900">
          دایرکتوری مشاوران و منتورهای صنعتی (مرحله بعدی طراحی UX)
        </h1>
        <p className="mt-2 text-sm leading-7 text-slate-600">
          مسیر دسترسی به منتورها از نوار جستجوی واحد و منو متصل است. در گام بعدی، کارت‌های
          مشاوره تخصصی پولی با تعرفه شفاف، برچسب صادقانه پروفایل نمونه و مودال ثبت خلاصه
          پروژه در این صفحه قرار می‌گیرند.
        </p>

        {q && (
          <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs">
            <p className="font-bold text-slate-800">جستجوی منتور دریافت‌شده:</p>
            <p className="mt-1.5 text-sm text-slate-700">{q}</p>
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

export default function MentorsPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-3xl px-4 py-14 text-sm text-slate-500">
          در حال بارگذاری...
        </div>
      }
    >
      <MentorsStubContent />
    </Suspense>
  );
}
