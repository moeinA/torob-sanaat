import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { MANUFACTURING_METHODS, type MethodId } from "@/lib/taxonomy";

interface MethodVisual {
  src: string;
  fullBleed?: boolean;
}

const METHOD_VISUALS: Record<MethodId, MethodVisual> = {
  cnc_machining: {
    src: "/images/methods/cnc_machining.jpg?v=2",
    fullBleed: true,
  },
  tube_bending: {
    src: "/images/methods/tube_bending.jpg",
  },
  laser_cutting: {
    src: "/images/methods/laser_cutting.jpg?v=2",
    fullBleed: true,
  },
  sheet_metal: {
    src: "/images/methods/sheet_metal.jpg",
  },
  injection_molding: {
    src: "/images/methods/injection_molding.jpg",
  },
  "3d_printing": {
    src: "/images/methods/3d_printing.jpg",
  },
  casting: {
    src: "/images/methods/casting.jpg",
  },
  surface_finishing: {
    src: "/images/methods/surface_finishing.jpg",
  },
  wire_edm_mold: {
    src: "/images/methods/wire_edm_mold.jpg",
  },
};

export function MethodsGrid() {
  // Split 9 methods into 2 horizontal expanding rows (5 + 4) so all fit in 1 viewport
  const topRow = MANUFACTURING_METHODS.slice(0, 5);
  const bottomRow = MANUFACTURING_METHODS.slice(5);
  const rows = [topRow, bottomRow];

  return (
    <section className="bg-[#0B162C] py-8 sm:py-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-lg font-extrabold tracking-tight text-white sm:text-xl">
              جستجو بر اساس روش تولید و ماشین‌آلات
            </h2>
            <p className="mt-1 text-xs text-slate-300/80">
              ۹ حوزه اصلی ساخت صنعتی برای پیدا کردن کارگاه‌های هم‌رده و مقایسه مشخصات دستگاه‌ها
            </p>
          </div>
          <Link
            href="/workshops"
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:border-[#D73948] hover:bg-[#D73948]"
          >
            <span>مشاهده همه کارگاه‌ها</span>
            <ArrowLeft className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="space-y-3">
          {rows.map((row, rowIdx) => (
            <div
              key={rowIdx}
              className="flex flex-col gap-3 sm:grid sm:grid-cols-2 lg:flex lg:h-[215px] lg:flex-row"
            >
              {row.map((method) => {
                const visual = METHOD_VISUALS[method.id];
                const isFullBleed = Boolean(visual.fullBleed);

                return (
                  <Link
                    key={method.id}
                    href={`/workshops?method=${method.id}`}
                    className="group relative isolate flex h-[185px] min-w-0 flex-col justify-between overflow-hidden rounded-2xl bg-white p-4 [clip-path:inset(0_round_1rem)] transition-[flex-grow,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:shadow-lg lg:h-full lg:flex-1 lg:hover:flex-[2.25]"
                  >
                    {/* Visual layer: pure white background matches white renders with zero hover seam */}
                    {isFullBleed ? (
                      <>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={visual.src}
                          alt={method.titleFa}
                          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-gradient-to-l from-white via-white/88 to-white/15"
                        />
                      </>
                    ) : (
                      <div className="pointer-events-none absolute inset-y-0 left-0 flex w-[62%] items-end justify-start p-2">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={visual.src}
                          alt={method.titleFa}
                          className="h-[88%] w-full object-contain object-left-bottom"
                        />
                      </div>
                    )}

                    {/* Top-right text (fixed widths prevent line re-wrapping during flex expansion) */}
                    <div className="relative z-10 w-full overflow-hidden">
                      <h3 className="w-[150px] text-sm font-extrabold leading-snug text-slate-950 sm:w-auto lg:w-[165px]">
                        {method.titleFa}
                      </h3>
                      <p
                        className={`mt-1 w-[150px] text-[11px] font-medium tnum sm:w-auto lg:w-[165px] ${
                          isFullBleed ? "text-slate-700" : "text-slate-500"
                        }`}
                      >
                        {method.specTagFa}
                      </p>
                      <p className="mt-2 hidden w-[230px] text-xs leading-5 text-slate-600 opacity-0 transition-opacity delay-75 duration-300 group-hover:opacity-100 lg:block">
                        {method.shortDescFa}
                      </p>
                    </div>

                    {/* Bottom-right subtle CTA */}
                    <div className="relative z-10 flex items-center gap-1 text-xs font-bold text-slate-400 transition-colors group-hover:text-[#D73948]">
                      <span className="max-w-0 overflow-hidden whitespace-nowrap opacity-0 transition-all duration-300 group-hover:max-w-[120px] group-hover:opacity-100">
                        مشاهده کارگاه‌ها
                      </span>
                      <ArrowLeft className="h-3.5 w-3.5 shrink-0" />
                    </div>
                  </Link>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
