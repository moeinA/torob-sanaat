import Link from "next/link";
import { MapPin } from "lucide-react";
import { INDUSTRIAL_ZONES } from "@/lib/taxonomy";

export function IndustrialZonesSection() {
  return (
    <section className="border-y border-slate-200 bg-white py-10 sm:py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-6">
          <h2 className="text-lg font-bold text-slate-900 sm:text-xl">
            قطب‌ها و شهرک‌های صنعتی پرتقاضا
          </h2>
          <p className="mt-1 text-xs text-slate-600 sm:text-sm">
            فیلتر سریع کارگاه‌ها بر اساس شهرک صنعتی (بدون نیاز به جستجوی حضوری یا
            پیمایش اینستاگرام)
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {INDUSTRIAL_ZONES.map((zone) => (
            <Link
              key={zone.id}
              href={`/search?zone=${zone.id}`}
              className="group rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 transition-all hover:border-[#D73948]/40 hover:bg-white hover:shadow-xs"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 shrink-0 text-[#D73948]" />
                  <h3 className="text-sm font-bold text-slate-900 group-hover:text-[#D73948]">
                    {zone.nameFa}
                  </h3>
                </div>
                <span className="shrink-0 rounded-md border border-slate-200 bg-white px-2 py-0.5 text-[11px] font-medium text-slate-600">
                  {zone.cityFa}
                </span>
              </div>
              <p className="mt-2 text-xs leading-5 text-slate-600">{zone.focusFa}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
