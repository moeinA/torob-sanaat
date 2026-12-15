"use client";

import Link from "next/link";
import { Suspense, useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, Sparkles, UserCheck, X } from "lucide-react";
import {
  INDUSTRIAL_ZONES,
  MANUFACTURING_METHODS,
  detectLiveIntent,
  normalizePersianText,
  toPersianDigits,
  type MethodId,
} from "@/lib/taxonomy";
import { analyzeManufacturingIdea } from "@/lib/mentors";
import { DEMO_WORKSHOPS, type Workshop } from "@/lib/workshops";
import { WorkshopCard } from "@/components/WorkshopCard";

const STARTER_QUESTIONS = [
  "می‌خوام ۵۰ قاب آلومینیومی ضدآب بسازم",
  "فرز CNC ۵ محور آلومینیوم در شمس‌آباد",
  "برش لیزر و خم ۲۰۰ براکت استیل",
  "می‌خوام یه دستگاه بسته‌بندی کوچک بسازم",
];

const STOP_WORDS = new Set([
  "در",
  "به",
  "از",
  "با",
  "برای",
  "تا",
  "و",
  "یا",
  "میخوام",
  "می",
  "خواهم",
  "بسازم",
  "ساخت",
  "کارگاه",
  "عدد",
  "تعداد",
  "یه",
  "یک",
  "چه",
  "روشی",
  "بهتره",
]);

function methodTitle(id: string): string {
  return MANUFACTURING_METHODS.find((m) => m.id === id)?.titleFa ?? id;
}

function buildCompactAnswer(query: string, mode: "concrete" | "vague", methods: MethodId[]): string {
  const methodNames = methods.map(methodTitle).join(" و ");
  if (mode === "vague") {
    return `این ایده هنوز برای انتخاب یک کارگاه مشخص کلی است؛ معمولاً از ترکیب ${methodNames} شروع می‌شود. برای بستن نقشه و بودجه دقیق، با منتور صنعتی مشورت کنید.`;
  }
  return `برای این نیاز، بهترین مسیر استفاده از ${methodNames} است. کارگاه‌های مرتبط زیر را بررسی کنید و مستقیم استعلام بگیرید.`;
}

function rankWorkshopsForAnswer(
  query: string,
  recommendedMethods: MethodId[]
): Workshop[] {
  const normalized = normalizePersianText(query);
  const tokens = normalized
    .split(/[\s،,.-؟?]+/)
    .filter((t) => t.length > 1 && !STOP_WORDS.has(t));
  const intent = detectLiveIntent(query, "workshops");

  const scored = DEMO_WORKSHOPS.map((ws) => {
    const z = INDUSTRIAL_ZONES.find((item) => item.id === ws.zoneId);
    const haystack = normalizePersianText(
      [
        ws.nameFa,
        ws.addressFa,
        ws.aboutFa,
        z?.nameFa ?? "",
        z?.cityFa ?? "",
        z?.focusFa ?? "",
        ...ws.methods.map(methodTitle),
        ...ws.machines.map((m) => `${m.nameFa} ${m.specFa ?? ""}`),
        ...ws.materialsFa,
      ].join(" ")
    );

    let score = 0;

    if (intent.detectedMethodId && ws.methods.includes(intent.detectedMethodId)) {
      score += 6;
    }
    if (intent.detectedZoneId && ws.zoneId === intent.detectedZoneId) {
      score += 5;
    }
    for (const mId of recommendedMethods) {
      if (ws.methods.includes(mId)) {
        score += 4;
      }
    }
    for (const token of tokens) {
      if (haystack.includes(token)) {
        score += 2;
      }
    }
    if (ws.verified) {
      score += 0.5;
    }

    return { ws, score };
  });

  const matched = scored
    .filter((item) => item.score >= 2)
    .sort((a, b) => b.score - a.score)
    .map((item) => item.ws);

  return matched.length > 0 ? matched.slice(0, 6) : DEMO_WORKSHOPS.slice(0, 6);
}

function AnswerPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const urlQuery = (searchParams.get("q") ?? "").trim();

  const [draft, setDraft] = useState(urlQuery);
  const [phase, setPhase] = useState<"idle" | "thinking" | "typing" | "done">("idle");
  const [typedLen, setTypedLen] = useState(0);

  const guidance = useMemo(
    () => (urlQuery ? analyzeManufacturingIdea(urlQuery) : null),
    [urlQuery]
  );

  const fullAnswerText = useMemo(
    () =>
      urlQuery && guidance
        ? buildCompactAnswer(urlQuery, guidance.mode, guidance.recommendedMethods)
        : "",
    [urlQuery, guidance]
  );

  useEffect(() => {
    setDraft(urlQuery);
    if (!urlQuery || !fullAnswerText) {
      setPhase("idle");
      setTypedLen(0);
      return;
    }

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      setTypedLen(fullAnswerText.length);
      setPhase("done");
      return;
    }

    setTypedLen(0);
    setPhase("thinking");

    const thinkTimer = window.setTimeout(() => {
      setPhase("typing");
    }, 850);

    return () => window.clearTimeout(thinkTimer);
  }, [urlQuery, fullAnswerText]);

  useEffect(() => {
    if (phase !== "typing") return;
    if (typedLen >= fullAnswerText.length) {
      setPhase("done");
      return;
    }

    const timer = window.setTimeout(() => {
      setTypedLen((len) => Math.min(fullAnswerText.length, len + 2));
    }, 18);

    return () => window.clearTimeout(timer);
  }, [phase, typedLen, fullAnswerText]);

  const relatedWorkshops = useMemo(
    () =>
      urlQuery && guidance
        ? rankWorkshopsForAnswer(urlQuery, guidance.recommendedMethods)
        : [],
    [urlQuery, guidance]
  );

  function runQuery(next: string) {
    const trimmed = next.trim();
    if (!trimmed) return;
    router.push(`/answer?q=${encodeURIComponent(trimmed)}`);
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
      {/* Docked top prompt bar (animates smoothly into top position) */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          runQuery(draft);
        }}
        className="animate-dock-top rounded-2xl border border-slate-200 bg-white p-2 shadow-xs transition-all focus-within:border-[#D73948]/70 focus-within:ring-2 focus-within:ring-[#D73948]/15"
      >
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <div className="relative flex flex-1 items-center">
            <Sparkles className="pointer-events-none mr-2.5 h-4 w-4 shrink-0 text-[#D73948]" />
            <input
              type="text"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="چه چیزی می‌خوای بسازی یا دنبال چه کارگاهی هستی؟"
              aria-label="پرسش از موتور پاسخ ترب‌صنعت"
              className="w-full bg-transparent py-2 pr-2.5 pl-8 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
            />
            {draft && (
              <button
                type="button"
                onClick={() => setDraft("")}
                aria-label="پاک کردن"
                className="absolute left-1.5 rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
          <button
            type="submit"
            disabled={!draft.trim()}
            className="inline-flex h-9 shrink-0 items-center justify-center gap-1.5 rounded-xl bg-[#D73948] px-4 text-xs font-bold text-white transition-colors hover:bg-[#BE2B39] disabled:opacity-50"
          >
            <span>بپرس</span>
            <ArrowLeft className="h-3.5 w-3.5" />
          </button>
        </div>
      </form>

      {!urlQuery ? (
        <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 text-center sm:p-10">
          <Sparkles className="mx-auto h-6 w-6 text-[#D73948]" />
          <p className="mt-2 text-sm font-bold text-slate-900">
            یکی از مثال‌های زیر رو امتحان کن یا سوال خودت رو بالا بنویس:
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            {STARTER_QUESTIONS.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => runQuery(q)}
                className="rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-[#D73948]/50 hover:bg-[#FEF2F3] hover:text-[#D73948]"
              >
                {q}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div key={urlQuery} className="animate-fade-up mt-4 space-y-6">
          {/* Compact, Minimal 1-2 Line AI Answer Card with Thinking + Typing Effect */}
          {guidance && (
            <section
              aria-label="پاسخ هوشمند"
              className="flex flex-col justify-between gap-3 rounded-xl border border-slate-200/90 bg-slate-50/70 px-4 py-3.5 sm:flex-row sm:items-center"
            >
              <div className="min-w-0 flex-1">
                {phase === "thinking" ? (
                  <div className="flex items-center gap-2 py-0.5 text-xs font-medium text-slate-500 sm:text-sm">
                    <Sparkles className="h-4 w-4 shrink-0 animate-pulse text-[#D73948]" />
                    <span>در حال تحلیل نیاز ساخت</span>
                    <span className="inline-flex items-center gap-1" aria-hidden="true">
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#D73948] [animation-delay:0ms]" />
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#D73948] [animation-delay:150ms]" />
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#D73948] [animation-delay:300ms]" />
                    </span>
                  </div>
                ) : (
                  <p className="text-xs leading-6 text-slate-700 sm:text-sm">
                    <span>{fullAnswerText.slice(0, typedLen)}</span>
                    {phase === "typing" && (
                      <span
                        aria-hidden="true"
                        className="mr-0.5 inline-block h-3.5 w-[2px] translate-y-0.5 animate-pulse bg-[#D73948]"
                      />
                    )}
                  </p>
                )}
              </div>

              <Link
                href={`/mentors?q=${encodeURIComponent(urlQuery)}`}
                className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-[#D73948]/50 hover:bg-[#FEF2F3] hover:text-[#D73948]"
              >
                <UserCheck className="h-3.5 w-3.5 text-[#D73948]" />
                <span>دریافت راهنمایی ساخت</span>
              </Link>
            </section>
          )}

          {/* Workshop Cards Front & Center */}
          <section aria-label="کارگاه‌های مرتبط">
            <div className="mb-3">
              <p className="text-sm font-bold text-slate-900">
                کارگاه‌های مرتبط ({toPersianDigits(relatedWorkshops.length)})
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
              {relatedWorkshops.map((ws) => (
                <WorkshopCard key={ws.id} ws={ws} />
              ))}
            </div>
          </section>
        </div>
      )}
    </div>
  );
}

export default function AnswerPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl px-4 py-10 text-sm text-slate-500">
          در حال بارگذاری...
        </div>
      }
    >
      <AnswerPageContent />
    </Suspense>
  );
}
