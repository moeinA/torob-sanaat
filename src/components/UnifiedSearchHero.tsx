"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  Factory,
  MapPin,
  Sparkles,
  UserCheck,
  X,
} from "lucide-react";
import { MANUFACTURING_METHODS, toPersianDigits } from "@/lib/taxonomy";
import { formatToman } from "@/lib/mentors";
import { DEMO_WORKSHOPS } from "@/lib/workshops";
import {
  createPendingTurn,
  fetchLlmAnswerTurn,
  type ChatHistoryMessage,
  type ChatTurnData,
} from "@/lib/answerEngine";
import { WorkshopCard } from "@/components/WorkshopCard";

function methodTitle(id: string): string {
  return MANUFACTURING_METHODS.find((m) => m.id === id)?.titleFa ?? id;
}

const TYPEWRITER_PHRASES = [
  "می‌خوام ۵۰ قاب آلومینیومی ضدآب بسازم، چه روشی بهتره؟",
  "فرز CNC ۵ محور آلومینیوم در شمس‌آباد",
  "برش لیزر استیل ۶ میل تیراژ ۵۰ عدد",
  "می‌خوام یه دستگاه بسته‌بندی کوچک برای کارگاهم بسازم",
  "خمکاری لوله استیل و پروفیل در شادآباد",
];

function ChatTurnView({
  turn,
  isLatest,
}: {
  turn: ChatTurnData;
  isLatest: boolean;
}) {
  const [phase, setPhase] = useState<"thinking" | "typing" | "done">(() =>
    turn.status === "loading" ? "thinking" : isLatest ? "typing" : "done"
  );
  const [typedLen, setTypedLen] = useState(() =>
    turn.status === "loading" || isLatest ? 0 : turn.answerText.length
  );
  const [cardsRevealed, setCardsRevealed] = useState(
    turn.status === "ready" && !isLatest
  );

  useEffect(() => {
    if (turn.status === "loading") {
      setPhase("thinking");
      setTypedLen(0);
      setCardsRevealed(false);
      return;
    }

    if (!isLatest) {
      setPhase("done");
      setTypedLen(turn.answerText.length);
      setCardsRevealed(true);
      return;
    }

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      setPhase("done");
      setTypedLen(turn.answerText.length);
      setCardsRevealed(true);
      return;
    }

    setPhase("typing");
    setTypedLen(0);
    const revealTimer = window.setTimeout(() => setCardsRevealed(true), 120);
    return () => window.clearTimeout(revealTimer);
  }, [turn.id, turn.status, turn.answerText, isLatest]);

  useEffect(() => {
    if (phase !== "typing") return;
    if (typedLen >= turn.answerText.length) {
      setPhase("done");
      return;
    }

    const timer = window.setTimeout(() => {
      setTypedLen((len) => Math.min(turn.answerText.length, len + 2));
    }, 15);

    return () => window.clearTimeout(timer);
  }, [phase, typedLen, turn.answerText]);

  const showCardsContainer = phase !== "thinking";

  return (
    <div className="animate-fade-up space-y-5">
      {/* User message bubble */}
      <div className="flex justify-start">
        <div className="max-w-xl rounded-2xl rounded-tr-sm bg-slate-100 px-4 py-2.5 text-sm font-semibold text-slate-900">
          {turn.query}
        </div>
      </div>

      {/* Elevated, readable AI Answer Card */}
      <div className="rounded-2xl border border-slate-200/80 bg-gradient-to-l from-[#FEF2F3]/50 via-slate-50/70 to-white p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-800">
            <Sparkles
              className={`h-4 w-4 text-[#D73948] ${
                phase === "thinking" ? "animate-pulse" : ""
              }`}
            />
            <span>پاسخ ترب‌صنعت</span>
          </span>

          <Link
            href={`/mentors?q=${encodeURIComponent(turn.query)}`}
            className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-[#D73948]/50 hover:bg-[#FEF2F3] hover:text-[#D73948]"
          >
            <UserCheck className="h-3.5 w-3.5 text-[#D73948]" />
            <span>دریافت راهنمایی ساخت</span>
          </Link>
        </div>

        <div className="min-h-[28px]">
          {phase === "thinking" ? (
            <div className="flex items-center gap-2 py-1 text-sm font-medium text-slate-500">
              <span>در حال تحلیل نیاز ساخت</span>
              <span className="inline-flex items-center gap-1" aria-hidden="true">
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#D73948] [animation-delay:0ms]" />
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#D73948] [animation-delay:150ms]" />
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#D73948] [animation-delay:300ms]" />
              </span>
            </div>
          ) : (
            <p className="text-sm leading-7 text-slate-800 sm:text-[15px] sm:leading-8">
              <span>{turn.answerText.slice(0, typedLen)}</span>
              {phase === "typing" && (
                <span
                  aria-hidden="true"
                  className="mr-0.5 inline-block h-4 w-[2px] translate-y-0.5 animate-pulse bg-[#D73948]"
                />
              )}
            </p>
          )}
        </div>
      </div>

      {/* Dynamic Staggered Cards: Shows BOTH Workshops & Mentors (plus Zones when asked); hidden for off-topic */}
      {turn.resultKind !== "off_topic" && (
        <div
          className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            showCardsContainer
              ? "grid-rows-[1fr] opacity-100"
              : "grid-rows-[0fr] opacity-0"
          }`}
        >
        <div className="overflow-hidden">
          <div className="space-y-6 pt-1">
            {/* Industrial Zones block (when prompt specifically asks about zones) */}
            {turn.resultKind === "zones" && turn.zones.length > 0 && (
              <div>
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs font-bold text-slate-700 sm:text-sm">
                    شهرک‌های صنعتی پیشنهادی ({toPersianDigits(turn.zones.length)})
                  </p>
                  <Link
                    href="/workshops"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#D73948] hover:underline"
                  >
                    <span>مشاهده همه کارگاه‌ها</span>
                    <ArrowLeft className="h-3.5 w-3.5" />
                  </Link>
                </div>

                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
                  {turn.zones.map((zone, idx) => {
                    const zoneCount = DEMO_WORKSHOPS.filter(
                      (ws) => ws.zoneId === zone.id
                    ).length;
                    return (
                      <div
                        key={zone.id}
                        style={{ transitionDelay: `${idx * 100}ms` }}
                        className={`transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          cardsRevealed
                            ? "translate-y-0 scale-100 opacity-100"
                            : "translate-y-5 scale-[0.97] opacity-0"
                        }`}
                      >
                        <Link
                          href={`/zones/${zone.id}`}
                          className="group flex h-full flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 transition-colors hover:border-[#D73948]/50"
                        >
                          <div>
                            <div className="flex items-start justify-between gap-2">
                              <div className="flex items-center gap-1.5">
                                <MapPin className="h-4 w-4 shrink-0 text-[#D73948]" />
                                <h3 className="text-sm font-bold text-slate-900 group-hover:text-[#D73948]">
                                  {zone.nameFa}
                                </h3>
                              </div>
                              <span className="shrink-0 rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-700">
                                {zone.cityFa}
                              </span>
                            </div>
                            <p className="mt-2 text-xs leading-5 text-slate-600">
                              {zone.focusFa}
                            </p>
                            <p className="mt-2 text-xs leading-5 text-slate-500">
                              {zone.accessFa}
                            </p>
                          </div>

                          <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs">
                            <span className="font-medium text-slate-600 tnum">
                              {toPersianDigits(zoneCount)} کارگاه ثبت‌شده
                            </span>
                            <span className="inline-flex items-center gap-1 font-bold text-[#D73948]">
                              <span>نقشه و کارگاه‌ها</span>
                              <ArrowLeft className="h-3.5 w-3.5" />
                            </span>
                          </div>
                        </Link>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Workshops block (always shown, max 3) */}
            {turn.workshops.length > 0 && (
              <div>
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs font-bold text-slate-700 sm:text-sm">
                    کارگاه‌های پیشنهادی ({toPersianDigits(turn.workshops.length)})
                  </p>
                  <Link
                    href={
                      turn.resultKind === "workshops"
                        ? turn.seeAllHref
                        : `/workshops?q=${encodeURIComponent(turn.query)}`
                    }
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#D73948] hover:underline"
                  >
                    <span>مشاهده همه کارگاه‌ها</span>
                    <ArrowLeft className="h-3.5 w-3.5" />
                  </Link>
                </div>

                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
                  {turn.workshops.map((ws, idx) => (
                    <div
                      key={ws.id}
                      style={{ transitionDelay: `${idx * 100}ms` }}
                      className={`transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        cardsRevealed
                          ? "translate-y-0 scale-100 opacity-100"
                          : "translate-y-5 scale-[0.97] opacity-0"
                      }`}
                    >
                      <WorkshopCard ws={ws} />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Mentors block (always shown alongside workshops, max 2-3) */}
            {turn.mentors.length > 0 && (
              <div>
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs font-bold text-slate-700 sm:text-sm">
                    منتورهای پیشنهادی برای مشاوره ({toPersianDigits(Math.min(turn.mentors.length, turn.resultKind === "mentors" ? 3 : 2))})
                  </p>
                  <Link
                    href={`/mentors?q=${encodeURIComponent(turn.query)}`}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#D73948] hover:underline"
                  >
                    <span>مشاهده همه منتورها</span>
                    <ArrowLeft className="h-3.5 w-3.5" />
                  </Link>
                </div>

                <div
                  className={`grid grid-cols-1 gap-3.5 sm:grid-cols-2 ${
                    turn.resultKind === "mentors" ? "lg:grid-cols-3" : "lg:grid-cols-2"
                  }`}
                >
                  {turn.mentors
                    .slice(0, turn.resultKind === "mentors" ? 3 : 2)
                    .map((mentor, idx) => (
                      <div
                        key={mentor.id}
                        style={{ transitionDelay: `${(idx + 2) * 100}ms` }}
                        className={`transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          cardsRevealed
                            ? "translate-y-0 scale-100 opacity-100"
                            : "translate-y-5 scale-[0.97] opacity-0"
                        }`}
                      >
                        <div className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-4 transition-colors hover:border-slate-300">
                          <div className="flex items-center gap-3">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={mentor.avatarUrl}
                              alt={mentor.nameFa}
                              className="h-12 w-12 shrink-0 rounded-full border border-slate-100 object-cover"
                            />
                            <div className="min-w-0 flex-1">
                              <h3 className="truncate text-sm font-bold text-slate-900">
                                {mentor.nameFa}
                              </h3>
                              <p className="mt-0.5 truncate text-xs text-slate-600">
                                {mentor.titleFa}
                              </p>
                              <p className="mt-0.5 text-xs text-slate-500">
                                {toPersianDigits(mentor.yearsExperience)} سال سابقه •{" "}
                                {mentor.cityFa}
                              </p>
                            </div>
                          </div>

                          <div className="mt-3 flex flex-wrap gap-1.5">
                            {mentor.specialties.slice(0, 2).map((sp) => (
                              <span
                                key={sp}
                                className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-700"
                              >
                                {methodTitle(sp)}
                              </span>
                            ))}
                          </div>

                          <div className="mt-auto pt-4">
                            <div className="flex items-center justify-between gap-2 border-t border-slate-100 pt-3">
                              <p className="text-xs font-bold text-slate-900 tnum">
                                {formatToman(mentor.consultationFeeToman)}{" "}
                                <span className="font-normal text-slate-600">
                                  تومان / {toPersianDigits(mentor.sessionDurationMin)} دقیقه
                                </span>
                              </p>
                              <Link
                                href={`/mentors?q=${encodeURIComponent(turn.query)}`}
                                className="shrink-0 rounded-lg bg-[#D73948] px-3 py-1.5 text-xs font-bold text-white transition-colors hover:bg-[#BE2B39]"
                              >
                                رزرو مشاوره
                              </Link>
                            </div>
                          </div>
                        </div>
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

export function UnifiedSearchHero() {
  const [query, setQuery] = useState("");
  const [turns, setTurns] = useState<ChatTurnData[]>([]);
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const latestTurnRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const isChatOpen = turns.length > 0;

  useEffect(() => {
    if (query.length > 0 || isChatOpen) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const currentPhrase = TYPEWRITER_PHRASES[phraseIndex];

    if (prefersReducedMotion) {
      setCharIndex(currentPhrase.length);
      return;
    }

    let delay = isDeleting ? 26 : 48;

    if (!isDeleting && charIndex === currentPhrase.length) {
      delay = 1900;
    } else if (isDeleting && charIndex === 0) {
      delay = 280;
    }

    const timer = window.setTimeout(() => {
      if (!isDeleting) {
        if (charIndex < currentPhrase.length) {
          setCharIndex((c) => c + 1);
        } else {
          setIsDeleting(true);
        }
      } else {
        if (charIndex > 0) {
          setCharIndex((c) => c - 1);
        } else {
          setIsDeleting(false);
          setPhraseIndex((idx) => (idx + 1) % TYPEWRITER_PHRASES.length);
        }
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [query, isChatOpen, phraseIndex, charIndex, isDeleting]);

  // Smoothly scroll the internal chat container to the newest turn
  useEffect(() => {
    if (turns.length > 1) {
      const timer = window.setTimeout(() => {
        const container = scrollContainerRef.current;
        const target = latestTurnRef.current;
        if (container && target) {
          container.scrollTo({
            top: target.offsetTop - 16,
            behavior: "smooth",
          });
        }
      }, 60);
      return () => window.clearTimeout(timer);
    }
  }, [turns.length]);

  const typedPlaceholder = TYPEWRITER_PHRASES[phraseIndex].slice(0, charIndex);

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
    setQuery("");

    const resolved = await fetchLlmAnswerTurn(trimmed, history, pending.id);
    setTurns((prev) =>
      prev.map((item) => (item.id === pending.id ? resolved : item))
    );
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    sendPrompt(query);
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendPrompt(query);
    }
  }

  return (
    <div className="bg-[#0B162C]">
      <section className="relative z-10 flex h-[calc(100svh-4rem)] flex-col overflow-hidden rounded-b-[24px] bg-white">
        <div className="mx-auto flex h-full w-full max-w-6xl flex-1 flex-col overflow-hidden px-4 sm:px-6">
          {/* Flexible top spacer that smoothly shrinks from centering the hero to 0 when chat opens */}
          <div
            aria-hidden="true"
            className={`transition-[flex-grow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isChatOpen ? "flex-grow-0" : "flex-grow"
            }`}
          />

          {/* Initial Centered Hero Logo (smoothly collapses when chat opens) */}
          <div
            className={`grid transition-[grid-template-rows,opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isChatOpen
                ? "pointer-events-none grid-rows-[0fr] -translate-y-4 opacity-0"
                : "grid-rows-[1fr] translate-y-0 opacity-100"
            }`}
          >
            <div className="overflow-hidden">
              <div className="mx-auto mb-6 max-w-2xl text-center">
                <div className="inline-flex items-center justify-center gap-3">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#D73948] text-white shadow-sm">
                    <svg
                      viewBox="0 0 24 24"
                      className="h-6 w-6"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M12 3v3M12 18v3M3 12h3M18 12h3" />
                      <circle cx="12" cy="12" r="5" />
                      <circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none" />
                    </svg>
                  </span>
                  <span className="text-3xl font-extrabold tracking-tight text-[#D73948] sm:text-4xl">
                    ترب‌صنعت
                  </span>
                </div>

                <h1 className="sr-only">
                  ترب‌صنعت — موتور پاسخ هوشمند ساخت، کارگاه‌ها و ماشین‌آلات صنعتی ایران
                </h1>
              </div>
            </div>
          </div>

          {/* Top Close Bar for Expanded Chat */}
          {isChatOpen && (
            <div className="flex shrink-0 items-center justify-between border-b border-slate-100 py-3">
              <div className="flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#FEF2F3] text-[#D73948]">
                  <Sparkles className="h-3.5 w-3.5" />
                </span>
                <span className="text-xs font-bold text-slate-800 sm:text-sm">
                  پاسخ هوشمند ترب‌صنعت
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setTurns([]);
                  setQuery("");
                }}
                aria-label="بستن گفتگو"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-600 transition-colors hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900"
              >
                <X className="h-3.5 w-3.5" />
                <span>بستن</span>
              </button>
            </div>
          )}

          {/* Internally scrollable Chat Thread (keeps hero height fixed while typing/expanding) */}
          <div
            className={`grid min-h-0 transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isChatOpen
                ? "grid-rows-[1fr] flex-1 opacity-100"
                : "pointer-events-none grid-rows-[0fr] opacity-0"
            }`}
          >
            <div
              ref={scrollContainerRef}
              className={`min-h-0 ${isChatOpen ? "overflow-y-auto" : "overflow-hidden"}`}
            >
              {isChatOpen && (
                <div className="space-y-9 pt-6 pb-8">
                  {turns.map((turn, idx) => {
                    const isLatest = idx === turns.length - 1;
                    return (
                      <div
                        key={turn.id}
                        ref={isLatest ? latestTurnRef : undefined}
                      >
                        <ChatTurnView turn={turn} isLatest={isLatest} />
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* Prompt Box: Centered initially -> Fixed cleanly at the bottom of the full-height hero */}
          <div
            className={`mx-auto w-full shrink-0 text-right transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isChatOpen
                ? "z-30 max-w-3xl bg-gradient-to-t from-white via-white/95 to-transparent pt-3 pb-4"
                : "max-w-2xl"
            }`}
          >
            <form
              onSubmit={handleSubmit}
              className={`rounded-2xl border border-slate-200/90 bg-white transition-all duration-300 focus-within:border-[#D73948]/70 focus-within:ring-4 focus-within:ring-[#D73948]/10 ${
                isChatOpen
                  ? "p-2.5 shadow-[0_12px_36px_rgb(15,23,42,0.12)]"
                  : "p-3 shadow-[0_8px_30px_rgb(15,23,42,0.06)]"
              }`}
            >
              <div className="relative">
                {!query && !isChatOpen && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-2 top-1.5 overflow-hidden text-sm leading-7 text-slate-400 sm:text-[15px]"
                  >
                    <span>{typedPlaceholder}</span>
                    <span className="mr-0.5 inline-block h-4 w-[2px] translate-y-0.5 animate-pulse bg-[#D73948]" />
                  </div>
                )}

                <textarea
                  ref={inputRef}
                  rows={isChatOpen ? 1 : 2}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder={
                    isChatOpen
                      ? "سوال بعدی یا جزئیات بیشتر (مثلاً تیراژ، جنس یا شهر)..."
                      : undefined
                  }
                  aria-label="بپرس چه چیزی می‌خواهی بسازی یا دنبال چه کارگاهی هستی"
                  className="w-full resize-none bg-transparent px-2 py-1.5 pl-8 text-sm leading-7 text-slate-900 placeholder:text-slate-400 focus:outline-none sm:text-[15px]"
                />

                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    aria-label="پاک کردن متن"
                    className="absolute top-1.5 left-1.5 rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>

              {/* Bottom prompt toolbar */}
              <div className="mt-2 flex items-center justify-between gap-2 border-t border-slate-100 pt-2">
                <span className="inline-flex items-center gap-1.5 px-1 text-xs font-medium text-slate-500">
                  <Sparkles className="h-3.5 w-3.5 text-[#D73948]" />
                  <span>پاسخ هوشمند ساخت + کارگاه‌های مرتبط</span>
                </span>

                <button
                  type="submit"
                  tabIndex={query.trim().length > 0 ? 0 : -1}
                  aria-hidden={query.trim().length === 0}
                  className={`inline-flex h-9 shrink-0 items-center justify-center gap-1.5 rounded-xl bg-[#D73948] px-4 text-xs font-bold text-white transition-all duration-200 ease-out hover:bg-[#BE2B39] sm:text-sm ${
                    query.trim().length > 0
                      ? "translate-y-0 scale-100 opacity-100"
                      : "pointer-events-none translate-y-1.5 scale-95 opacity-0"
                  }`}
                >
                  <span>بپرس</span>
                  <ArrowLeft className="h-4 w-4" />
                </button>
              </div>
            </form>
          </div>

          {/* Initial Description + Secondary Action Buttons (smoothly collapses when chat opens) */}
          <div
            className={`grid transition-[grid-template-rows,opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isChatOpen
                ? "pointer-events-none grid-rows-[0fr] translate-y-3 opacity-0"
                : "grid-rows-[1fr] translate-y-0 opacity-100"
            }`}
          >
            <div className="overflow-hidden">
              <div className="mx-auto max-w-2xl text-center">
                <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-slate-600 sm:text-base">
                  <span className="font-bold text-slate-900">از ایده تا ساخت؛</span>{" "}
                  جستجوی کارگاه‌ها و ماشین‌آلات صنعتی ایران، یا دریافت مسیر ساخت و منتور مناسب.
                </p>

                <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5 pb-4">
                  <Link
                    href="/mentors"
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:border-[#D73948]/50 hover:bg-[#FEF2F3] hover:text-[#D73948]"
                  >
                    <UserCheck className="h-4 w-4 text-[#D73948]" />
                    <span>دریافت راهنمایی ساخت</span>
                  </Link>
                  <Link
                    href="/workshops"
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:border-[#D73948]/50 hover:bg-[#FEF2F3] hover:text-[#D73948]"
                  >
                    <Factory className="h-4 w-4 text-[#D73948]" />
                    <span>مشاهده همه کارگاه‌ها</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Flexible bottom spacer that smoothly shrinks when chat opens */}
          <div
            aria-hidden="true"
            className={`transition-[flex-grow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isChatOpen ? "flex-grow-0" : "flex-grow"
            }`}
          />
        </div>
      </section>
    </div>
  );
}
