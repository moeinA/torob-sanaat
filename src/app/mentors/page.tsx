"use client";

import Link from "next/link";
import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowLeft, CheckCircle2, Sparkles, X } from "lucide-react";
import { MANUFACTURING_METHODS, toPersianDigits } from "@/lib/taxonomy";
import { DEMO_MENTORS, formatToman, type Mentor } from "@/lib/mentors";
import {
  createPendingTurn,
  fetchLlmAnswerTurn,
  type ChatHistoryMessage,
  type ChatTurnData,
} from "@/lib/answerEngine";
import { WorkshopCard } from "@/components/WorkshopCard";

const ALL = "all";

const EXAMPLE_IDEAS = [
  "۵۰ قاب آلومینیومی ضدآب",
  "برش لیزر و خم ۲۰۰ براکت استیل",
  "ساخت یک دستگاه بسته‌بندی کوچک",
];

function methodTitle(id: string): string {
  return MANUFACTURING_METHODS.find((m) => m.id === id)?.titleFa ?? id;
}

function MentorChatTurnView({
  turn,
  isLatest,
  onBookMentor,
}: {
  turn: ChatTurnData;
  isLatest: boolean;
  onBookMentor: (mentor: Mentor) => void;
}) {
  const [phase, setPhase] = useState<"thinking" | "typing" | "done">(() =>
    turn.status === "loading" ? "thinking" : isLatest ? "typing" : "done"
  );
  const [typedLen, setTypedLen] = useState(() =>
    turn.status === "ready" && !isLatest ? turn.answerText.length : 0
  );
  const [cardsRevealed, setCardsRevealed] = useState(
    () => turn.status === "ready" && !isLatest
  );

  useEffect(() => {
    if (turn.status === "loading") {
      setPhase("thinking");
      setTypedLen(0);
      setCardsRevealed(false);
    } else if (phase === "thinking") {
      setPhase("typing");
      setTypedLen(0);
    }
  }, [turn.status, turn.id, phase]);

  useEffect(() => {
    if (phase !== "typing") return;
    if (typedLen >= turn.answerText.length) {
      setPhase("done");
      return;
    }
    const step = 3;
    const timer = window.setTimeout(() => {
      setTypedLen((prev) => Math.min(prev + step, turn.answerText.length));
    }, 18);
    return () => window.clearTimeout(timer);
  }, [phase, typedLen, turn.answerText]);

  useEffect(() => {
    if (phase === "done") {
      const raf = window.requestAnimationFrame(() => {
        setCardsRevealed(true);
      });
      return () => window.cancelAnimationFrame(raf);
    }
  }, [phase]);

  const showCardsContainer = phase === "done" && turn.resultKind !== "off_topic";

  return (
    <div className="space-y-4">
      {/* User Prompt Bubble */}
      <div className="flex justify-start">
        <div className="max-w-xl rounded-2xl rounded-tr-sm border border-slate-200/80 bg-slate-50 px-4 py-2 text-xs font-semibold text-slate-900 sm:text-sm">
          {turn.query}
        </div>
      </div>

      {/* AI Answer */}
      <div className="flex items-start gap-3">
        <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#FEF2F3] text-[#D73948]">
          <Sparkles className="h-3.5 w-3.5" />
        </div>
        <div className="min-w-0 flex-1">
          {phase === "thinking" ? (
            <div className="flex items-center gap-2 py-1 text-xs font-medium text-slate-500">
              <span>در حال بررسی فنی و انتخاب مسیر ساخت</span>
              <span className="inline-flex items-center gap-1" aria-hidden="true">
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#D73948] [animation-delay:-0.3s]" />
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#D73948] [animation-delay:-0.15s]" />
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#D73948]" />
              </span>
            </div>
          ) : (
            <p className="text-xs leading-7 text-slate-800 sm:text-sm sm:leading-7">
              <span>{turn.answerText.slice(0, typedLen)}</span>
              {phase === "typing" && (
                <span
                  aria-hidden="true"
                  className="mr-0.5 inline-block h-3.5 w-[2px] translate-y-0.5 animate-pulse bg-[#D73948]"
                />
              )}
            </p>
          )}
        </div>
      </div>

      {/* Grounded Mentors + Workshops Cards (hidden on off_topic) */}
      {turn.resultKind !== "off_topic" && (
        <div
          className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            showCardsContainer
              ? "grid-rows-[1fr] opacity-100"
              : "grid-rows-[0fr] opacity-0"
          }`}
        >
          <div className="overflow-hidden">
            <div className="space-y-5 pt-1">
              {/* Recommended Mentors */}
              {turn.mentors.length > 0 && (
                <div>
                  <p className="mb-2.5 text-xs font-bold text-slate-700">
                    منتورهای پیشنهادی برای این پروژه ({toPersianDigits(Math.min(turn.mentors.length, 3))})
                  </p>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {turn.mentors.slice(0, 3).map((mentor, idx) => (
                      <div
                        key={mentor.id}
                        style={{ transitionDelay: `${idx * 90}ms` }}
                        className={`transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          cardsRevealed
                            ? "translate-y-0 scale-100 opacity-100"
                            : "translate-y-4 scale-[0.97] opacity-0"
                        }`}
                      >
                        <div className="flex h-full flex-col rounded-xl border border-rose-200/70 bg-white p-3.5">
                          <div className="flex items-center gap-2.5">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={mentor.avatarUrl}
                              alt={mentor.nameFa}
                              className="h-11 w-11 shrink-0 rounded-full border border-slate-100 object-cover"
                            />
                            <div className="min-w-0 flex-1">
                              <h3 className="truncate text-xs font-bold text-slate-900 sm:text-sm">
                                {mentor.nameFa}
                              </h3>
                              <p className="mt-0.5 truncate text-[11px] text-slate-600">
                                {mentor.titleFa}
                              </p>
                            </div>
                          </div>
                          <div className="mt-3 flex items-center justify-between gap-2 border-t border-slate-100 pt-2.5">
                            <span className="text-[11px] font-bold text-slate-900 tnum">
                              {formatToman(mentor.consultationFeeToman)} تومان
                            </span>
                            <button
                              type="button"
                              onClick={() => onBookMentor(mentor)}
                              className="rounded-lg bg-[#D73948] px-2.5 py-1.5 text-[11px] font-bold text-white transition-colors hover:bg-[#BE2B39]"
                            >
                              رزرو مشاوره
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Recommended Workshops */}
              {turn.workshops.length > 0 && (
                <div>
                  <div className="mb-2.5 flex items-center justify-between gap-2">
                    <p className="text-xs font-bold text-slate-700">
                      کارگاه‌های مرتبط ({toPersianDigits(turn.workshops.length)})
                    </p>
                    <Link
                      href={`/workshops?q=${encodeURIComponent(turn.query)}`}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#D73948] hover:underline"
                    >
                      <span>مشاهده همه کارگاه‌ها</span>
                      <ArrowLeft className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {turn.workshops.map((ws, idx) => (
                      <div
                        key={ws.id}
                        style={{ transitionDelay: `${(idx + 2) * 90}ms` }}
                        className={`transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          cardsRevealed
                            ? "translate-y-0 scale-100 opacity-100"
                            : "translate-y-4 scale-[0.97] opacity-0"
                        }`}
                      >
                        <WorkshopCard ws={ws} />
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function MentorsPageContent() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") ?? "";

  const [ideaInput, setIdeaInput] = useState("");
  const [turns, setTurns] = useState<ChatTurnData[]>([]);
  const [selectedSpecialty, setSelectedSpecialty] = useState<string>(ALL);
  const [bookingMentor, setBookingMentor] = useState<Mentor | null>(null);
  const [bookingPhone, setBookingPhone] = useState("");
  const [bookingBrief, setBookingBrief] = useState("");
  const [bookingSubmitted, setBookingSubmitted] = useState(false);

  const initialSentRef = useRef<string | null>(null);
  const isSending = turns.some((t) => t.status === "loading");

  async function sendPrompt(raw: string) {
    const trimmed = raw.trim();
    if (!trimmed || isSending) return;

    const history: ChatHistoryMessage[] = turns
      .filter((t) => t.status === "ready")
      .flatMap((t) => [
        { role: "user" as const, content: t.query },
        { role: "assistant" as const, content: t.answerText },
      ]);

    const pending = createPendingTurn(trimmed);
    setTurns((prev) => [...prev, pending]);
    setIdeaInput("");
    setSelectedSpecialty(ALL);

    const resolved = await fetchLlmAnswerTurn(trimmed, history, pending.id);
    setTurns((prev) =>
      prev.map((item) => (item.id === pending.id ? resolved : item))
    );
  }

  useEffect(() => {
    const trimmed = initialQuery.trim();
    if (trimmed && initialSentRef.current !== trimmed) {
      initialSentRef.current = trimmed;
      void sendPrompt(trimmed);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialQuery]);

  function openBookingModal(mentor: Mentor) {
    const latestQuery = turns[turns.length - 1]?.query ?? "";
    setBookingMentor(mentor);
    setBookingBrief(latestQuery || ideaInput.trim());
    setBookingPhone("");
    setBookingSubmitted(false);
  }

  const latestTurn = turns[turns.length - 1];
  const recommendedSet = useMemo(() => {
    if (!latestTurn || latestTurn.status !== "ready" || latestTurn.resultKind === "off_topic") {
      return new Set<string>();
    }
    return new Set(latestTurn.mentors.map((m) => m.id));
  }, [latestTurn]);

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
      {/* Live AI Chat Advisor Box (same Cloudflare Workers AI + D1 engine as homepage) */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-[0_6px_24px_rgb(15,23,42,0.04)] sm:p-5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#FEF2F3] text-[#D73948]">
              <Sparkles className="h-4 w-4" />
            </span>
            <h1 className="text-base font-extrabold text-slate-900 sm:text-lg">
              چه چیزی می‌خوای بسازی؟
            </h1>
          </div>

          {turns.length > 0 && (
            <button
              type="button"
              onClick={() => {
                setTurns([]);
                setIdeaInput("");
              }}
              aria-label="بستن گفتگو"
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900"
            >
              <X className="h-3.5 w-3.5" />
              <span>بستن</span>
            </button>
          )}
        </div>

        {/* Live Chat Thread */}
        {turns.length > 0 && (
          <div className="mt-4 space-y-6 border-t border-slate-100 pt-4">
            {turns.map((turn, idx) => (
              <MentorChatTurnView
                key={turn.id}
                turn={turn}
                isLatest={idx === turns.length - 1}
                onBookMentor={openBookingModal}
              />
            ))}
          </div>
        )}

        <form
          onSubmit={(e) => {
            e.preventDefault();
            void sendPrompt(ideaInput);
          }}
          className={turns.length > 0 ? "mt-5 border-t border-slate-100 pt-4" : "mt-3"}
        >
          <div className="flex flex-col gap-2 rounded-xl border border-slate-200 bg-slate-50/50 p-2 transition-shadow focus-within:border-[#D73948] focus-within:bg-white focus-within:ring-2 focus-within:ring-[#D73948]/15 sm:flex-row sm:items-end">
            <textarea
              rows={turns.length > 0 ? 1 : 2}
              value={ideaInput}
              onChange={(e) => setIdeaInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  void sendPrompt(ideaInput);
                }
              }}
              placeholder={
                turns.length > 0
                  ? "سوال بعدی یا جزئیات بیشتر (تیراژ، جنس، شهر)..."
                  : "ایده یا قطعه‌ات رو کوتاه توضیح بده تا مسیر ساخت، کارگاه و منتور مناسب رو پیشنهاد بدیم..."
              }
              aria-label="توضیح ایده یا قطعه مورد نظر برای ساخت"
              className="w-full flex-1 resize-none bg-transparent px-2.5 py-1.5 text-sm leading-6 text-slate-900 placeholder:text-slate-400 focus:outline-none"
            />
            <div className="flex shrink-0 items-center justify-end gap-1.5">
              {ideaInput && (
                <button
                  type="button"
                  onClick={() => setIdeaInput("")}
                  aria-label="پاک کردن متن"
                  className="rounded-md p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
              <button
                type="submit"
                disabled={!ideaInput.trim() || isSending}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#D73948] px-4 text-xs font-bold text-white transition-colors hover:bg-[#BE2B39] disabled:cursor-not-allowed disabled:opacity-50"
              >
                <span>بپرس</span>
                <ArrowLeft className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {turns.length === 0 && (
            <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
              {EXAMPLE_IDEAS.map((example) => (
                <button
                  key={example}
                  type="button"
                  onClick={() => void sendPrompt(example)}
                  className="rounded-md bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-600 transition-colors hover:bg-[#FEF2F3] hover:text-[#D73948]"
                >
                  {example}
                </button>
              ))}
            </div>
          )}
        </form>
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
