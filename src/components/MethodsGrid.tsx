import Link from "next/link";
import {
  ArrowLeft,
  Cog,
  Flame,
  Layers,
  Package,
  Printer,
  Scissors,
  Sparkles,
  Zap,
} from "lucide-react";
import {
  MANUFACTURING_METHODS,
  type ManufacturingMethodMeta,
} from "@/lib/taxonomy";

function MethodIcon({ icon }: { icon: ManufacturingMethodMeta["icon"] }) {
  const cls = "h-5 w-5 text-[#D73948]";
  switch (icon) {
    case "cnc":
      return <Cog className={cls} />;
    case "laser":
      return <Zap className={cls} />;
    case "sheet":
      return <Layers className={cls} />;
    case "injection":
      return <Package className={cls} />;
    case "print3d":
      return <Printer className={cls} />;
    case "casting":
      return <Flame className={cls} />;
    case "finishing":
      return <Sparkles className={cls} />;
    case "wireedm":
      return <Scissors className={cls} />;
  }
}

export function MethodsGrid() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-slate-900 sm:text-xl">
            جستجو بر اساس روش تولید و ماشین‌آلات
          </h2>
          <p className="mt-1 text-xs text-slate-600 sm:text-sm">
            ۸ حوزه اصلی ساخت صنعتی برای پیدا کردن کارگاه‌های هم‌رده و مقایسه مشخصات
            دستگاه‌ها
          </p>
        </div>
        <Link
          href="/search"
          className="inline-flex items-center gap-1 text-xs font-semibold text-[#D73948] hover:underline sm:text-sm"
        >
          <span>مشاهده همه کارگاه‌ها</span>
          <ArrowLeft className="h-3.5 w-3.5" />
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
        {MANUFACTURING_METHODS.map((method) => (
          <Link
            key={method.id}
            href={`/search?method=${method.id}`}
            className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 transition-all hover:-translate-y-0.5 hover:border-[#D73948]/50 hover:shadow-sm"
          >
            <div>
              <div className="mb-3 flex items-center justify-between">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-rose-100 bg-[#FEF2F3]">
                  <MethodIcon icon={method.icon} />
                </span>
                <ArrowLeft className="h-4 w-4 text-slate-300 transition-transform group-hover:-translate-x-1 group-hover:text-[#D73948]" />
              </div>

              <h3 className="text-sm font-bold text-slate-900 sm:text-base">
                {method.titleFa}
              </h3>
              <p className="mt-1.5 text-xs leading-5 text-slate-600">
                {method.shortDescFa}
              </p>
            </div>

            <div className="mt-4 border-t border-slate-100 pt-2.5">
              <span className="inline-block rounded-md bg-slate-100 px-2 py-1 text-[11px] font-medium text-slate-700 tnum">
                {method.specTagFa}
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
