import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-4 text-xs text-slate-500 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-bold text-slate-800">ترب‌صنعت (TorobSanaat)</span>
            <span>•</span>
            <span>ساخته‌شده برای چالش AI Product Engineer ترب</span>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <Link href="/workshops" className="hover:text-slate-900">
              کارگاه‌ها
            </Link>
            <Link href="/mentors" className="hover:text-slate-900">
              مشاور هوشمند و منتورها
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
