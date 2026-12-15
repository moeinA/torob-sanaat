"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import {
  BadgeCheck,
  Check,
  Clock,
  Cog,
  Copy,
  ExternalLink,
  MapPin,
  Phone,
  User,
  X,
} from "lucide-react";
import {
  INDUSTRIAL_ZONES,
  MANUFACTURING_METHODS,
  toPersianDigits,
} from "@/lib/taxonomy";
import { cityGroupOf, type CapacityStatus, type Workshop } from "@/lib/workshops";

const CAPACITY_META: Record<CapacityStatus, { labelFa: string; dotClass: string }> = {
  immediate: { labelFa: "ظرفیت آزاد", dotClass: "bg-emerald-600" },
  open: { labelFa: "ظرفیت آزاد", dotClass: "bg-emerald-600" },
  normal: { labelFa: "ظرفیت عادی", dotClass: "bg-slate-500" },
  busy: { labelFa: "سرشلوغ", dotClass: "bg-amber-600" },
};

function methodTitle(id: string): string {
  return MANUFACTURING_METHODS.find((m) => m.id === id)?.titleFa ?? id;
}

export function WorkshopCard({ ws }: { ws: Workshop }) {
  const [open, setOpen] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const capacity = ws.capacity ? CAPACITY_META[ws.capacity] : null;
  const zone = INDUSTRIAL_ZONES.find((z) => z.id === ws.zoneId);
  const cityLabel = cityGroupOf(ws.zoneId);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  function copyNumber(key: string, value: string) {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(value).catch(() => {});
    }
    setCopiedKey(key);
    window.setTimeout(() => {
      setCopiedKey((prev) => (prev === key ? null : prev));
    }, 1800);
  }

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
    <>
      <article className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-4 transition-colors hover:border-slate-300">
        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="flex items-center gap-1.5 text-[15px] font-bold leading-6 text-slate-900">
              <button
                type="button"
                onClick={() => setOpen(true)}
                className="truncate text-right transition-colors hover:text-[#D73948] focus-visible:text-[#D73948] focus-visible:outline-none"
              >
                {ws.nameFa}
              </button>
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

        {/* City + Methods */}
        <div className="mt-3 flex flex-wrap items-center gap-1.5">
          <span className="inline-flex items-center gap-1 rounded-md border border-rose-200/70 bg-[#FEF2F3] px-2 py-0.5 text-xs font-semibold text-[#B42332]">
            <MapPin aria-hidden="true" className="h-3 w-3 shrink-0" />
            <span>{cityLabel}</span>
          </span>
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
              onClick={() => setOpen(true)}
              aria-label={`مشاهده جزئیات و استعلام قیمت از ${ws.nameFa}`}
              className="shrink-0 rounded-lg bg-[#D73948] px-3.5 py-2 text-xs font-bold text-white transition-colors hover:bg-[#BE2B39] focus-visible:ring-2 focus-visible:ring-[#D73948] focus-visible:ring-offset-2 focus-visible:outline-none"
            >
              استعلام قیمت
            </button>
          </div>
        </div>
      </article>

      {/* Workshop PDP Modal (portaled to document.body so parent transforms/overflow never clip it) */}
      {open &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby={`workshop-modal-${ws.id}`}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
          <div
            className="fixed inset-0 bg-slate-900/45 backdrop-blur-[1px]"
            onClick={() => setOpen(false)}
            aria-hidden="true"
          />

          <div className="relative z-10 flex max-h-[90vh] w-full max-w-lg flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl">
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-3 border-b border-slate-100 px-5 py-4">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h2
                    id={`workshop-modal-${ws.id}`}
                    className="flex items-center gap-1.5 text-base font-extrabold text-slate-900 sm:text-lg"
                  >
                    <span>{ws.nameFa}</span>
                    {ws.verified && (
                      <BadgeCheck
                        aria-hidden="true"
                        className="h-4 w-4 shrink-0 text-[#D73948]"
                      />
                    )}
                  </h2>
                  {capacity && (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-medium text-slate-700">
                      <span
                        aria-hidden="true"
                        className={`h-1.5 w-1.5 rounded-full ${capacity.dotClass}`}
                      />
                      {capacity.labelFa}
                    </span>
                  )}
                </div>

                {zone && (
                  <Link
                    href={`/zones/${zone.id}`}
                    onClick={() => setOpen(false)}
                    className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-[#D73948] hover:underline"
                  >
                    <MapPin className="h-3.5 w-3.5" />
                    <span>
                      {zone.nameFa} ({zone.cityFa})
                    </span>
                  </Link>
                )}
              </div>

              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="بستن پنجره جزئیات کارگاه"
                className="rounded-lg p-1.5 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Modal Scrollable Body */}
            <div className="flex-1 space-y-5 overflow-y-auto px-5 py-4 text-xs">
              {/* About */}
              <p className="leading-6 text-slate-700">{ws.aboutFa}</p>

              {/* Techniques & Materials */}
              <div>
                <h3 className="mb-2 text-xs font-bold text-slate-900">
                  خدمات و روش‌های ساخت
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {ws.methods.map((m) => (
                    <span
                      key={m}
                      className="rounded-md border border-rose-200 bg-[#FEF2F3] px-2.5 py-1 text-xs font-semibold text-[#B42332]"
                    >
                      {methodTitle(m)}
                    </span>
                  ))}
                </div>
                <p className="mt-2.5 text-xs leading-6 text-slate-600">
                  <span className="font-semibold text-slate-800">متریال‌های قابل اجرا: </span>
                  {ws.materialsFa.join("، ")}
                </p>
              </div>

              {/* Machines & Specs */}
              <div>
                <h3 className="mb-2 text-xs font-bold text-slate-900">
                  ماشین‌آلات و تجهیزات
                </h3>
                <ul className="space-y-2 rounded-xl border border-slate-100 bg-slate-50/70 p-3">
                  {ws.machines.map((machine) => (
                    <li
                      key={machine.nameFa}
                      className="flex items-start gap-2 text-xs leading-5 text-slate-700"
                    >
                      <Cog className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D73948]" />
                      <span>
                        <span className="font-bold text-slate-900">{machine.nameFa}</span>
                        {machine.specFa && (
                          <span className="text-slate-600"> — {machine.specFa}</span>
                        )}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-2.5 grid grid-cols-2 gap-2 text-xs">
                  <div className="rounded-lg border border-slate-100 bg-white px-3 py-2 text-slate-600">
                    <span className="block text-[11px] text-slate-500">حداقل سفارش</span>
                    <span className="mt-0.5 block font-bold text-slate-900 tnum">
                      {ws.minMoq === null
                        ? "ثبت نشده"
                        : `${toPersianDigits(ws.minMoq)} عدد`}
                    </span>
                  </div>
                  <div className="rounded-lg border border-slate-100 bg-white px-3 py-2 text-slate-600">
                    <span className="block text-[11px] text-slate-500">زمان تحویل تقریبی</span>
                    <span className="mt-0.5 block font-bold text-slate-900 tnum">
                      {ws.leadTimeDays === null
                        ? "ثبت نشده"
                        : `${toPersianDigits(ws.leadTimeDays[0])} تا ${toPersianDigits(ws.leadTimeDays[1])} روز`}
                    </span>
                  </div>
                </div>
              </div>

              {/* Address & Hours */}
              <div className="space-y-2 rounded-xl border border-slate-100 bg-slate-50/70 p-3.5">
                <div className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D73948]" />
                  <div>
                    <p className="font-bold text-slate-900">نشانی کارگاه</p>
                    <p className="mt-0.5 leading-5 text-slate-600">{ws.addressFa}</p>
                  </div>
                </div>
                <div className="flex items-start gap-2 pt-1">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-slate-500" />
                  <div>
                    <p className="font-bold text-slate-900">ساعات پاسخ‌گویی</p>
                    <p className="mt-0.5 leading-5 text-slate-600">
                      {ws.hoursFa ?? "شنبه تا چهارشنبه ۸:۳۰ تا ۱۷:۳۰ • پنجشنبه تا ۱۳:۳۰"}
                    </p>
                  </div>
                </div>
              </div>

              {/* Owner & Contacts */}
              <div className="rounded-xl border border-slate-200 bg-white p-3.5">
                <div className="flex items-center gap-2 border-b border-slate-100 pb-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-700">
                    <User className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-[11px] text-slate-500">مدیریت کارگاه</p>
                    <p className="text-xs font-bold text-slate-900">{ws.ownerNameFa}</p>
                  </div>
                </div>

                <div className="mt-3 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-slate-600">تلفن ثابت کارگاه</span>
                    <div className="flex items-center gap-1.5">
                      <a
                        href={`tel:${ws.phone.replace(/-/g, "")}`}
                        dir="ltr"
                        className="font-bold text-slate-900 hover:text-[#D73948] tnum"
                      >
                        {toPersianDigits(ws.phone)}
                      </a>
                      <button
                        type="button"
                        onClick={() => copyNumber("phone", ws.phone)}
                        aria-label="کپی تلفن ثابت"
                        className="rounded-md border border-slate-200 p-1 text-slate-500 hover:bg-slate-50 hover:text-slate-800"
                      >
                        {copiedKey === "phone" ? (
                          <Check className="h-3.5 w-3.5 text-emerald-600" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" />
                        )}
                      </button>
                    </div>
                  </div>

                  {ws.mobile && (
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-slate-600">موبایل / واتساپ</span>
                      <div className="flex items-center gap-1.5">
                        <a
                          href={`tel:${ws.mobile.replace(/-/g, "")}`}
                          dir="ltr"
                          className="font-bold text-slate-900 hover:text-[#D73948] tnum"
                        >
                          {toPersianDigits(ws.mobile)}
                        </a>
                        <button
                          type="button"
                          onClick={() => copyNumber("mobile", ws.mobile!)}
                          aria-label="کپی شماره موبایل"
                          className="rounded-md border border-slate-200 p-1 text-slate-500 hover:bg-slate-50 hover:text-slate-800"
                        >
                          {copiedKey === "mobile" ? (
                            <Check className="h-3.5 w-3.5 text-emerald-600" />
                          ) : (
                            <Copy className="h-3.5 w-3.5" />
                          )}
                        </button>
                      </div>
                    </div>
                  )}

                  {ws.websiteUrl && (
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-slate-600">وب‌سایت رسمی</span>
                      <a
                        href={ws.websiteUrl}
                        target="_blank"
                        rel="noreferrer"
                        dir="ltr"
                        className="inline-flex items-center gap-1 font-semibold text-[#D73948] hover:underline"
                      >
                        <span>{ws.websiteUrl.replace(/^https?:\/\//, "")}</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="flex items-center gap-2 border-t border-slate-100 bg-slate-50/70 px-5 py-3.5">
              <a
                href={`tel:${(ws.mobile ?? ws.phone).replace(/-/g, "")}`}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#D73948] px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#BE2B39]"
              >
                <Phone className="h-4 w-4" />
                <span>تماس مستقیم برای استعلام قیمت</span>
              </a>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                بستن
              </button>
            </div>
          </div>
        </div>,
        document.body
      )}
    </>
  );
}
