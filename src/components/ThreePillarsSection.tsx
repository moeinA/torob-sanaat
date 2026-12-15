import Link from "next/link";
import { ArrowLeft, SearchCheck, Sparkles, UserCheck } from "lucide-react";

const PILLARS = [
  {
    href: "/workshops",
    ctaFa: "شروع جستجوی کارگاه",
    titleFa: "۱. جستجو و مقایسه کارگاه‌های هم‌رده",
    descFa:
      "فیلتر دقیق بر اساس روش ساخت، محورهای CNC، توان لیزر، تناژ، متریال، حداقل تیراژ و شهرک صنعتی—با توضیح شفاف «چرا این کارگاه؟» و استعلام مستقیم.",
    badgeFa: "مشابه تجربه ترب در صنعت",
    icon: "search" as const,
  },
  {
    href: "/mentors",
    ctaFa: "مشورت با راهنمای هوشمند",
    titleFa: "۲. مشاور هوشمند ساخت (ایده مشخص یا کلی)",
    descFa:
      "ایده یا قطعه‌ات رو به فارسی بنویس تا بفهمی دقیقاً به چه مراحلی نیاز داری و از کجا پیداشون کنی. اگر ایده هنوز کلی باشه، به جای وعده‌های غیرواقعی، اجزا رو تفکیک و شفاف می‌کنه.",
    badgeFa: "مسیر ساخت + لینک مستقیم کارگاه",
    icon: "ai" as const,
  },
  {
    href: "/mentors",
    ctaFa: "مشاهده منتورهای صنعتی",
    titleFa: "۳. مشاوره تخصصی پولی با منتور و استادکار",
    descFa:
      "وقتی نقشه نیاز به بررسی DFM، طراحی قالب یا انتخاب آلیاژ داره، مستقیم با مهندسان و استادکارهای باتجربه جلسه مشاوره پولی رزرو کن و خلاصه پروژه رو بفرست.",
    badgeFa: "جذب مشتری واقعی برای متخصصان",
    icon: "mentor" as const,
  },
];

export function ThreePillarsSection() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
      <div className="mb-6">
        <h2 className="text-lg font-bold text-slate-900 sm:text-xl">
          ترب‌صنعت چطور کار می‌کنه؟
        </h2>
        <p className="mt-1 text-xs text-slate-600 sm:text-sm">
          سه مسیر متصل برای اینکه هم کارگاه مناسب رو پیدا کنی، هم قبل از هزینه اشتباه
          تولیدی ندی
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {PILLARS.map((pillar) => (
          <div
            key={pillar.titleFa}
            className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5"
          >
            <div>
              <div className="mb-3 flex items-center justify-between gap-2">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 text-white">
                  {pillar.icon === "search" && <SearchCheck className="h-5 w-5" />}
                  {pillar.icon === "ai" && <Sparkles className="h-5 w-5" />}
                  {pillar.icon === "mentor" && <UserCheck className="h-5 w-5" />}
                </span>
                <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-[11px] font-medium text-slate-600">
                  {pillar.badgeFa}
                </span>
              </div>

              <h3 className="text-base font-bold text-slate-900">{pillar.titleFa}</h3>
              <p className="mt-2 text-xs leading-6 text-slate-600 sm:text-sm">
                {pillar.descFa}
              </p>
            </div>

            <div className="mt-5 pt-3">
              <Link
                href={pillar.href}
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#D73948] hover:underline"
              >
                <span>{pillar.ctaFa}</span>
                <ArrowLeft className="h-4 w-4" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
