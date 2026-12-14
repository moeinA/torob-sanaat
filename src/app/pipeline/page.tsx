import Link from "next/link";
import { ArrowRight, Layers } from "lucide-react";

export default function PipelinePage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
        <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100 text-slate-700">
          <Layers className="h-5 w-5" />
        </div>
        <h1 className="text-xl font-extrabold text-slate-900">
          پشت‌صحنه داده و رتبه‌بندی (در مرحله بک‌اند متصل می‌شود)
        </h1>
        <p className="mt-2 text-sm leading-7 text-slate-600">
          در این صفحه بعد از تکمیل اسکریپت‌های جمع‌آوری و نرمال‌سازی داده‌های واقعی کارگاه‌ها،
          تیم بررسی ترب می‌تواند متن خام کرال‌شده را در کنار JSON ساختاریافته (همراه با
          فیلدهای «ثبت نشده» و وزن‌دهی ۵ عاملی رتبه‌بندی) به‌صورت زنده تست و مشاهده کند.
        </p>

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
