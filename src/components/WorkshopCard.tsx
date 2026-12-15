import { BadgeCheck } from "lucide-react";
import { MANUFACTURING_METHODS, toPersianDigits } from "@/lib/taxonomy";
import type { CapacityStatus, Workshop } from "@/lib/workshops";

const CAPACITY_META: Record<CapacityStatus, { labelFa: string; dotClass: string }> = {
  immediate: { labelFa: "ظرفیت آزاد", dotClass: "bg-emerald-600" },
  normal: { labelFa: "ظرفیت عادی", dotClass: "bg-slate-500" },
  busy: { labelFa: "سرشلوغ", dotClass: "bg-amber-600" },
};

function methodTitle(id: string): string {
  return MANUFACTURING_METHODS.find((m) => m.id === id)?.titleFa ?? id;
}

export function WorkshopCard({ ws }: { ws: Workshop }) {
  const capacity = ws.capacity ? CAPACITY_META[ws.capacity] : null;

  const metaParts: string[] = [];
  if (ws.minMoq !== null) {
    metaParts.push(`حداقل ${toPersianDigits(ws.minMoq)} عدد`);
  }
  if (ws.leadTimeDays !== null) {
    metaParts.push(
      `${toPersianDigits(ws.leadTimeDays[0])} تا ${toPersianDigits(ws.leadTimeDays[1])} روز`
    );
  }

  return (
    <article className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-4 transition-colors hover:border-slate-300">
      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="flex items-center gap-1.5 text-[15px] font-bold leading-6 text-slate-900">
            <span className="truncate">{ws.nameFa}</span>
            {ws.verified && (
              <>
                <BadgeCheck
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 text-[#D73948]"
                />
                <span className="sr-only">اطلاعات تأییدشده</span>
              </>
            )}
          </h3>
          <p className="mt-0.5 truncate text-xs leading-5 text-slate-600">
            {ws.addressFa}
          </p>
        </div>

        {capacity && (
          <span className="inline-flex shrink-0 items-center gap-1.5 text-xs font-medium text-slate-600">
            <span
              aria-hidden="true"
              className={`h-2 w-2 rounded-full ${capacity.dotClass}`}
            />
            {capacity.labelFa}
          </span>
        )}
      </div>

      {/* Methods */}
      <div className="mt-3 flex flex-wrap gap-1.5">
        {ws.methods.map((m) => (
          <span
            key={m}
            className="rounded-md bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700"
          >
            {methodTitle(m)}
          </span>
        ))}
      </div>

      {/* Main machines + materials */}
      <div className="mt-3 space-y-1.5 text-xs leading-5">
        {ws.machines.slice(0, 2).map((machine) => (
          <p key={machine.nameFa} className="line-clamp-2 text-slate-700">
            <span className="font-semibold text-slate-900">{machine.nameFa}</span>
            {machine.specFa && (
              <span className="text-slate-600"> • {machine.specFa}</span>
            )}
          </p>
        ))}
        <p className="text-xs leading-5 text-slate-600">
          <span className="font-medium text-slate-700">متریال: </span>
          {ws.materialsFa.join("، ")}
        </p>
      </div>

      {/* Accessible footer */}
      <div className="mt-auto pt-4">
        <div className="flex items-center justify-between gap-2 border-t border-slate-100 pt-3">
          <span className="text-xs font-medium text-slate-600 tnum">
            {metaParts.length > 0 ? metaParts.join(" • ") : "استعلام زمان و حداقل سفارش"}
          </span>
          <button
            type="button"
            aria-label={`استعلام قیمت از ${ws.nameFa}`}
            className="shrink-0 rounded-lg bg-[#D73948] px-3.5 py-2 text-xs font-bold text-white transition-colors hover:bg-[#BE2B39] focus-visible:ring-2 focus-visible:ring-[#D73948] focus-visible:ring-offset-2 focus-visible:outline-none"
          >
            استعلام قیمت
          </button>
        </div>
      </div>
    </article>
  );
}
