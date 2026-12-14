import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        {/* 3-Phase Roadmap Strip */}
        <div className="mb-6 grid grid-cols-1 gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-xs md:grid-cols-3">
          <div>
            <span className="inline-block rounded-md bg-[#D73948] px-2 py-0.5 font-bold text-white">
              فاز ۱ (دموی فعلی)
            </span>
            <p className="mt-1.5 leading-5 text-slate-700">
              جستجوی تخصصی کارگاه و دستگاه، استعلام مستقیم قیمت، راهنمای هوشمند ساخت و
              منتورینگ پولی.
            </p>
          </div>
          <div>
            <span className="inline-block rounded-md bg-slate-800 px-2 py-0.5 font-bold text-white">
              فاز ۲ (شفافیت قیمت و کیفیت)
            </span>
            <p className="mt-1.5 leading-5 text-slate-600">
              انتشار تعرفه‌های ساعتی و متری توسط کارگاه‌ها، ثبت نظرات تأییدشده خریداران
              و مقایسه کامل قیمت + کیفیت.
            </p>
          </div>
          <div>
            <span className="inline-block rounded-md border border-slate-300 bg-white px-2 py-0.5 font-bold text-slate-700">
              فاز ۳ (مقیاس صنعتی)
            </span>
            <p className="mt-1.5 leading-5 text-slate-600">
              ظرفیت لحظه‌ای ماشین‌آلات، استعلام زنجیره‌ای چند کارگاه و هماهنگی مالی ساخت.
            </p>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 border-t border-slate-100 pt-5 text-xs text-slate-500 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-bold text-slate-800">ترب‌صنعت (TorobSanaat)</span>
            <span>•</span>
            <span>ساخته‌شده برای چالش AI Product Engineer ترب</span>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <Link href="/search" className="hover:text-slate-900">
              کارگاه‌ها
            </Link>
            <Link href="/advisor" className="hover:text-slate-900">
              مشاور هوشمند
            </Link>
            <Link href="/mentors" className="hover:text-slate-900">
              منتورها
            </Link>
            <Link href="/pipeline" className="hover:text-slate-900">
              پشت‌صحنه داده
            </Link>
            <a
              href="https://github.com/moeinA/torob-sanaat"
              target="_blank"
              rel="noreferrer"
              dir="ltr"
              className="font-medium text-slate-700 hover:text-[#D73948]"
            >
              github.com/moeinA/torob-sanaat
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
