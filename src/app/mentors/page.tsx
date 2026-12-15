"use client";

import Link from "next/link";
import { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  Sparkles,
  X,
} from "lucide-react";
import { MANUFACTURING_METHODS, toPersianDigits } from "@/lib/taxonomy";
import {
  DEMO_MENTORS,
  analyzeManufacturingIdea,
  formatToman,
  type IdeaGuidance,
  type Mentor,
} from "@/lib/mentors";

const ALL = "all";

const EXAMPLE_IDEAS = [
  "۵۰ قاب آلومینیومی ضدآب",
  "برش لیزر و خم ۲۰۰ براکت استیل",
  "ساخت یک دستگاه بسته‌بندی کوچک",
];

function methodTitle(id: string): string {
  return MANUFACTURING_METHODS.find((m) => m.id === id)?.titleFa ?? id;
}

function MentorsPageContent() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") ?? "";

  const [ideaInput, setIdeaInput] = useState(initialQuery);
  const [guidance, setGuidance] = useState<IdeaGuidance | null>(() =>
    initialQuery.trim() ? analyzeManufacturingIdea(initialQuery) : null
  );
  const [selectedSpecialty, setSelectedSpecialty] = useState<string>(ALL);
  const [bookingMentor, setBookingMentor] = useState<Mentor | null>(null);
  const [bookingPhone, setBookingPhone] = useState("");
  const [bookingBrief, setBookingBrief] = useState("");
  const [bookingSubmitted, setBookingSubmitted] = useState(false);

  useEffect(() => {
    if (initialQuery.trim()) {
      setIdeaInput(initialQuery);
      setGuidance(analyzeManufacturingIdea(initialQuery));
    }
  }, [initialQuery]);

  function handleAnalyze(text?: string) {
    const target = (text ?? ideaInput).trim();
    if (!target) return;
    setIdeaInput(target);
    setGuidance(analyzeManufacturingIdea(target));
    setSelectedSpecialty(ALL);
  }

  function openBookingModal(mentor: Mentor) {
    setBookingMentor(mentor);
    setBookingBrief(ideaInput.trim());
    setBookingPhone("");
    setBookingSubmitted(false);
  }

  const recommendedSet = useMemo(
    () => new Set(guidance?.recommendedMentorIds ?? []),
    [guidance]
  );

  const visibleMentors = useMemo(() => {
    const filtered = DEMO_MENTORS.filter(
      (m) =>
        selectedSpecialty === ALL ||
        m.specialties.includes(selectedSpecialty as Mentor["specialties"][number])
    );

    if (recommendedSet.size === 0) return filtered;

    return [...filtered].sort((a, b) => {
      const aRec = recommendedSet.has(a.id) ? 1 : 0;
      const bRec = recommendedSet.has(b.id) ? 1 : 0;
      return bRec - aRec;
    });
  }, [selectedSpecialty, recommendedSet]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      {/* Minimal Top AI Box */}
      <section className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-[#D73948]" />
          <h1 className="text-base font-extrabold text-slate-900 sm:text-lg">
            چه چیزی می‌خوای بسازی؟
          </h1>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleAnalyze();
          }}
          className="mt-3"
        >
          <div className="flex flex-col gap-2 rounded-lg border border-slate-200 bg-slate-50/50 p-1.5 transition-shadow focus-within:border-[#D73948] focus-within:bg-white focus-within:ring-2 focus-within:ring-[#D73948]/15 sm:flex-row sm:items-end">
            <textarea
              rows={2}
              value={ideaInput}
              onChange={(e) => setIdeaInput(e.target.value)}
              placeholder="ایده یا قطعه‌ات رو کوتاه توضیح بده تا مسیر ساخت و منتور مناسب رو پیشنهاد بدیم..."
              aria-label="توضیح ایده یا قطعه مورد نظر برای ساخت"
              className="w-full flex-1 resize-none bg-transparent px-2.5 py-1.5 text-sm leading-6 text-slate-900 placeholder:text-slate-400 focus:outline-none"
            />
            <div className="flex shrink-0 items-center justify-end gap-1.5">
              {guidance && (
                <button
                  type="button"
                  onClick={() => {
                    setIdeaInput("");
                    setGuidance(null);
                  }}
                  aria-label="پاک کردن"
                  className="rounded-md p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
              <button
                type="submit"
                disabled={!ideaInput.trim()}
                className="inline-flex h-9 items-center gap-1.5 rounded-md bg-[#D73948] px-4 text-xs font-bold text-white transition-colors hover:bg-[#BE2B39] disabled:cursor-not-allowed disabled:opacity-50"
              >
                <span>پیشنهاد مسیر</span>
                <ArrowLeft className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
            {EXAMPLE_IDEAS.map((example) => (
              <button
                key={example}
                type="button"
                onClick={() => handleAnalyze(example)}
                className="rounded-md bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-600 transition-colors hover:bg-[#FEF2F3] hover:text-[#D73948]"
              >
                {example}
              </button>
            ))}
          </div>
        </form>

        {/* Compact AI Result */}
        {guidance && (
          <div className="mt-4 border-t border-slate-100 pt-4">
            <div className="flex items-start gap-2 text-xs leading-6 text-slate-600">
              {guidance.mode === "vague" ? (
                <AlertCircle className="mt-1 h-4 w-4 shrink-0 text-amber-600" />
              ) : (
                <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-emerald-600" />
              )}
              <p>{guidance.summaryFa}</p>
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-2">
              {guidance.steps.map((step, idx) => (
                <Link
                  key={step.titleFa}
                  href={`/workshops?method=${step.methodId}`}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-800 transition-colors hover:border-[#D73948]/50 hover:bg-[#FEF2F3] hover:text-[#D73948]"
                >
                  <span className="text-[#D73948]">{toPersianDigits(idx + 1)}.</span>
                  <span>{methodTitle(step.methodId)}</span>
                  <ArrowLeft className="h-3 w-3 opacity-60" />
                </Link>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Mentors Directory */}
      <section className="mt-8">
        <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-slate-100 pb-3">
          <h2 className="text-lg font-extrabold text-slate-900 sm:text-xl">
            منتورهای صنعتی
          </h2>
          <p className="text-xs text-slate-500">
            <span className="font-bold text-slate-800">
              {toPersianDigits(visibleMentors.length)}
            </span>{" "}
            مشاور
          </p>
        </div>

        {/* Specialty Filter Chips */}
        <div className="mt-3.5 flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setSelectedSpecialty(ALL)}
            className={`rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors ${
              selectedSpecialty === ALL
                ? "border-[#D73948] bg-[#FEF2F3] font-bold text-[#B42332]"
                : "border-slate-200 bg-white text-slate-600 hover:border-slate-300"
            }`}
          >
            همه
          </button>
          {MANUFACTURING_METHODS.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setSelectedSpecialty(m.id)}
              className={`rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors ${
                selectedSpecialty === m.id
                  ? "border-[#D73948] bg-[#FEF2F3] font-bold text-[#B42332]"
                  : "border-slate-200 bg-white text-slate-600 hover:border-slate-300"
              }`}
            >
              {m.titleFa}
            </button>
          ))}
        </div>

        {/* Minimal Mentor Cards */}
        {visibleMentors.length === 0 ? (
          <div className="mt-5 rounded-xl border border-dashed border-slate-300 bg-slate-50 px-6 py-10 text-center">
            <p className="text-sm font-medium text-slate-600">
              منتوری در این تخصص پیدا نشد.
            </p>
            <button
              type="button"
              onClick={() => setSelectedSpecialty(ALL)}
              className="mt-2 text-xs font-semibold text-[#D73948] hover:underline"
            >
              نمایش همه
            </button>
          </div>
        ) : (
          <div className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {visibleMentors.map((mentor) => {
              const isRecommended = recommendedSet.has(mentor.id);
              return (
                <article
                  key={mentor.id}
                  className={`flex h-full flex-col rounded-xl border bg-white p-4 transition-colors ${
                    isRecommended
                      ? "border-[#D73948]/50 ring-1 ring-[#D73948]/15"
                      : "border-slate-200 hover:border-slate-300"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={mentor.avatarUrl}
                      alt={mentor.nameFa}
                      className="h-14 w-14 shrink-0 rounded-full border border-slate-100 object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="truncate text-sm font-bold text-slate-900">
                          {mentor.nameFa}
                        </h3>
                        {isRecommended && (
                          <span className="shrink-0 rounded-md bg-[#FEF2F3] px-1.5 py-0.5 text-[10px] font-bold text-[#D73948]">
                            پیشنهادی
                          </span>
                        )}
                      </div>
                      <p className="mt-0.5 truncate text-xs text-slate-600">
                        {mentor.titleFa}
                      </p>
                      <p className="mt-1 text-[11px] text-slate-400">
                        {toPersianDigits(mentor.yearsExperience)} سال سابقه • {mentor.cityFa}
                      </p>
                    </div>
                  </div>

                  {/* Specialty tags */}
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {mentor.specialties.slice(0, 2).map((sp) => (
                      <span
                        key={sp}
                        className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-700"
                      >
                        {methodTitle(sp)}
                      </span>
                    ))}
                  </div>

                  {/* Clean footer */}
                  <div className="mt-auto pt-4">
                    <div className="flex items-center justify-between gap-2 border-t border-slate-100 pt-3">
                      <p className="text-xs font-bold text-slate-900 tnum">
                        {formatToman(mentor.consultationFeeToman)}{" "}
                        <span className="font-normal text-slate-400">
                          تومان / {toPersianDigits(mentor.sessionDurationMin)} دقیقه
                        </span>
                      </p>
                      <button
                        type="button"
                        onClick={() => openBookingModal(mentor)}
                        className="rounded-md bg-[#D73948] px-3 py-1.5 text-xs font-bold text-white transition-colors hover:bg-[#BE2B39]"
                      >
                        رزرو مشاوره
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Booking Modal */}
      {bookingMentor && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-[1px]"
            onClick={() => setBookingMentor(null)}
            aria-hidden="true"
          />
          <div className="relative z-10 w-full max-w-md rounded-2xl border border-slate-200 bg-white p-5 shadow-xl">
            <div className="flex items-center justify-between gap-3 border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2.5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={bookingMentor.avatarUrl}
                  alt={bookingMentor.nameFa}
                  className="h-10 w-10 rounded-full object-cover"
                />
                <div>
                  <h3 className="text-sm font-extrabold text-slate-900">
                    {bookingMentor.nameFa}
                  </h3>
                  <p className="text-[11px] text-slate-500">
                    {formatToman(bookingMentor.consultationFeeToman)} تومان •{" "}
                    {toPersianDigits(bookingMentor.sessionDurationMin)} دقیقه
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setBookingMentor(null)}
                aria-label="بستن"
                className="rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {bookingSubmitted ? (
              <div className="py-6 text-center">
                <CheckCircle2 className="mx-auto h-9 w-9 text-emerald-600" />
                <p className="mt-2.5 text-sm font-bold text-slate-900">
                  درخواست مشاوره ثبت شد
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  زمان جلسه از طریق پیامک با شما هماهنگ می‌شود.
                </p>
                <button
                  type="button"
                  onClick={() => setBookingMentor(null)}
                  className="mt-4 rounded-lg bg-slate-900 px-5 py-2 text-xs font-semibold text-white hover:bg-slate-800"
                >
                  بستن
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setBookingSubmitted(true);
                }}
                className="mt-4 space-y-3"
              >
                <div>
                  <label
                    htmlFor="booking-brief"
                    className="mb-1 block text-xs font-semibold text-slate-700"
                  >
                    خلاصه پروژه یا سوال شما
                  </label>
                  <textarea
                    id="booking-brief"
                    required
                    rows={3}
                    value={bookingBrief}
                    onChange={(e) => setBookingBrief(e.target.value)}
                    placeholder="چه قطعه‌ای می‌خواهید بسازید؟"
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs leading-6 text-slate-900 focus:border-[#D73948] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="booking-phone"
                    className="mb-1 block text-xs font-semibold text-slate-700"
                  >
                    شماره تماس
                  </label>
                  <input
                    id="booking-phone"
                    type="tel"
                    dir="ltr"
                    required
                    value={bookingPhone}
                    onChange={(e) => setBookingPhone(e.target.value)}
                    placeholder="0912..."
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-left text-xs text-slate-900 focus:border-[#D73948] focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full rounded-lg bg-[#D73948] py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#BE2B39]"
                >
                  ثبت درخواست مشاوره
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default function MentorsPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl px-4 py-14 text-sm text-slate-500">
          در حال بارگذاری...
        </div>
      }
    >
      <MentorsPageContent />
    </Suspense>
  );
}
