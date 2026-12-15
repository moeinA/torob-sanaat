import Link from "next/link";
import { INDUSTRIAL_ZONES } from "@/lib/taxonomy";

export function IndustrialZonesSection() {
  return (
    <section className="border-b border-slate-100 bg-white py-10 sm:py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-5 flex items-baseline justify-between gap-3">
          <h2 className="text-base font-extrabold tracking-tight text-slate-900 sm:text-lg">
            شهرک‌های صنعتی
          </h2>
          <Link
            href="/workshops"
            className="text-xs font-medium text-slate-400 transition-colors hover:text-[#D73948]"
          >
            همه کارگاه‌ها
          </Link>
        </div>

        <div className="flex flex-wrap gap-2">
          {INDUSTRIAL_ZONES.map((zone) => {
            const shortCity = zone.cityFa.split(/[\s(/]/)[0];
            return (
              <Link
                key={zone.id}
                href={`/zones/${zone.id}`}
                className="inline-flex items-baseline gap-2 rounded-full border border-slate-200/80 bg-slate-50/50 px-4 py-2 text-sm font-semibold text-slate-800 transition-colors hover:border-[#D73948]/50 hover:bg-[#FEF2F3] hover:text-[#D73948]"
              >
                <span>{zone.nameFa}</span>
                <span className="text-xs font-normal text-slate-400">
                  {shortCity}
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
