import {
  INDUSTRIAL_ZONES,
  MANUFACTURING_METHODS,
  detectLiveIntent,
  normalizePersianText,
  type IndustrialZoneMeta,
  type MethodId,
} from "@/lib/taxonomy";
import {
  DEMO_MENTORS,
  analyzeManufacturingIdea,
  type Mentor,
} from "@/lib/mentors";
import { DEMO_WORKSHOPS, type Workshop } from "@/lib/workshops";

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
  "کجا",
  "کجاست",
  "کدوم",
  "بهترین",
]);

function methodTitle(id: string): string {
  return MANUFACTURING_METHODS.find((m) => m.id === id)?.titleFa ?? id;
}

export function buildCompactAnswer(
  mode: "concrete" | "vague",
  methods: MethodId[]
): string {
  const methodNames = methods.map(methodTitle).join(" و ");
  if (mode === "vague") {
    return `این ایده هنوز در سطح یک محصول کامل است و برای انتخاب مستقیم کارگاه نیاز به تفکیک اجزا دارد؛ معمولاً از ترکیب ${methodNames} شروع می‌شود. پیش از سفارش ساخت، تعیین تیراژ اولیه، قطعات استاندارد بازاری و نقشه سه‌بعدی (STEP) از هزینه‌های اشتباه جلوگیری می‌کند. بهترین قدم بعدی یک جلسه کوتاه با منتورهای زیر و بررسی کارگاه‌های مرتبط است.`;
  }
  return `برای این نیاز، بهترین مسیر استفاده از ${methodNames} است که تعادل مناسبی بین دقت ابعادی، کیفیت سطح و هزینه تولید ایجاد می‌کند. پیش از ارسال سفارش به کارگاه، آماده‌سازی نقشه دقیق (STEP یا DXF) و مشخص‌کردن جنس، تلرانس و تیراژ باعث دریافت استعلام دقیق‌تر می‌شود. می‌توانید مستقیم از کارگاه‌های پیشنهادی زیر استعلام بگیرید یا قبل از ساخت با منتورهای مرتبط مشورت کنید.`;
}

export function rankWorkshopsForAnswer(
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

  if (intent.detectedZoneId) {
    const sameZone = scored
      .filter((item) => item.ws.zoneId === intent.detectedZoneId)
      .sort((a, b) => b.score - a.score)
      .map((item) => item.ws);
    if (sameZone.length > 0) {
      return sameZone.slice(0, 6);
    }
  }

  const matched = scored
    .filter((item) => item.score >= 2)
    .sort((a, b) => b.score - a.score)
    .map((item) => item.ws);

  return matched.length > 0 ? matched.slice(0, 6) : DEMO_WORKSHOPS.slice(0, 6);
}

function rankZonesForAnswer(
  query: string,
  recommendedMethods: MethodId[]
): IndustrialZoneMeta[] {
  const normalized = normalizePersianText(query);
  const tokens = normalized
    .split(/[\s،,.-؟?]+/)
    .filter((t) => t.length > 1 && !STOP_WORDS.has(t));
  const intent = detectLiveIntent(query, "workshops");

  const scored = INDUSTRIAL_ZONES.map((z) => {
    const haystack = normalizePersianText(
      `${z.nameFa} ${z.cityFa} ${z.focusFa} ${z.accessFa}`
    );
    const zoneMethods = new Set(
      DEMO_WORKSHOPS.filter((ws) => ws.zoneId === z.id).flatMap((ws) => ws.methods)
    );

    let score = 0;
    if (intent.detectedZoneId === z.id) score += 10;
    if (intent.detectedMethodId && zoneMethods.has(intent.detectedMethodId)) {
      score += 5;
    }
    for (const mId of recommendedMethods) {
      if (zoneMethods.has(mId)) score += 3;
    }
    for (const token of tokens) {
      if (haystack.includes(token)) score += 2;
    }

    return { z, score };
  });

  const matched = scored
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((item) => item.z);

  return (matched.length > 0 ? matched : INDUSTRIAL_ZONES).slice(0, 3);
}

function rankMentorsForAnswer(
  query: string,
  recommendedMentorIds: string[],
  recommendedMethods: MethodId[]
): Mentor[] {
  const normalized = normalizePersianText(query);
  const tokens = normalized
    .split(/[\s،,.-؟?]+/)
    .filter((t) => t.length > 1 && !STOP_WORDS.has(t));
  const intent = detectLiveIntent(query, "mentors");

  const scored = DEMO_MENTORS.map((m) => {
    const haystack = normalizePersianText(
      [
        m.nameFa,
        m.titleFa,
        m.bioFa,
        m.cityFa,
        ...m.topicsFa,
        ...m.specialties.map(methodTitle),
      ].join(" ")
    );

    let score = 0;
    if (recommendedMentorIds.includes(m.id)) score += 6;
    if (intent.detectedMethodId && m.specialties.includes(intent.detectedMethodId)) {
      score += 5;
    }
    for (const mId of recommendedMethods) {
      if (m.specialties.includes(mId)) score += 3;
    }
    for (const token of tokens) {
      if (haystack.includes(token)) score += 2;
    }

    return { m, score };
  });

  const matched = scored
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((item) => item.m);

  return (matched.length > 0 ? matched : DEMO_MENTORS).slice(0, 3);
}

export type AnswerResultKind = "workshops" | "zones" | "mentors" | "off_topic";

const OFF_TOPIC_RESPONSE_FA =
  "این سوال به حوزه کاری ترب‌صنعت مرتبط نیست. من فقط می‌توانم درباره ساخت قطعات و محصولات، انتخاب روش تولید، کارگاه‌ها و ماشین‌آلات صنعتی یا معرفی منتور ساخت به شما کمک کنم.";

const OFF_TOPIC_PATTERN =
  /سالاد|غذا|آشپزی|پیتزا|کیک|خورشت|قرمه|قیمه|برنج|شیرینی|قهوه|چای|رستوران|دستور پخت|آب\s*و\s*هوا|هواشناسی|فوتبال|فیلم|سریال|آهنگ|موسیقی|شعر|داستان|جوک|لطیفه|طالع|فال|رژیم|لاغر|پزشک|دارو|بیماری|سفر|تور|بلیط|هتل|ارز|دلار|بیت\s*کوین|سهام|بورس|ترجمه|تکلیف|امتحان|انشا/;

function isLikelyOffTopic(normalized: string, hasDetectedDomain: boolean): boolean {
  if (hasDetectedDomain) return false;
  return OFF_TOPIC_PATTERN.test(normalized);
}

export interface ChatTurnData {
  id: string;
  query: string;
  status: "loading" | "ready";
  resultKind: AnswerResultKind;
  answerText: string;
  workshops: Workshop[];
  zones: IndustrialZoneMeta[];
  mentors: Mentor[];
  seeAllLabelFa: string;
  seeAllHref: string;
}

export interface ChatHistoryMessage {
  role: "user" | "assistant";
  content: string;
}

export function createPendingTurn(query: string): ChatTurnData {
  return {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    query,
    status: "loading",
    resultKind: "workshops",
    answerText: "",
    workshops: [],
    zones: [],
    mentors: [],
    seeAllLabelFa: "مشاهده همه کارگاه‌ها",
    seeAllHref: "/workshops",
  };
}

export function generateAnswerTurn(query: string, existingId?: string): ChatTurnData {
  const normalized = normalizePersianText(query);
  const guidance = analyzeManufacturingIdea(query);
  const intent = detectLiveIntent(query, "auto");

  const hasManufacturingDomain =
    Boolean(intent.detectedMethodId || intent.detectedZoneId) ||
    /کارگاه|دستگاه|قطعه|تولید|صنعت|فلز|آلومینیوم|استیل|آهن|فولاد|ورق|لوله|پروفیل|پلاستیک|پلیمر|قالب|برش|خم|جوش|تراش|فرز|لیزر|ریخته|آبکاری|آنودایز|پرینت|نقشه|منتور|شهرک|cnc|step|dxf|dfm/.test(
      normalized
    );

  if (isLikelyOffTopic(normalized, hasManufacturingDomain)) {
    return {
      id: existingId ?? `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      query,
      status: "ready",
      resultKind: "off_topic",
      answerText: OFF_TOPIC_RESPONSE_FA,
      workshops: [],
      zones: [],
      mentors: [],
      seeAllLabelFa: "",
      seeAllHref: "/workshops",
    };
  }

  const asksForZone =
    /شهرک|قطب صنعتی|منطقه صنعتی|کدوم شهرک|کجا برم|کجاست|آدرس شهرک|بازار آهن/.test(
      normalized
    );
  const asksForMentor =
    /منتور|مشاور|متخصص|مهندس|استادکار|مشورت|راهنمایی|طراحی قالب|بررسی نقشه|dfm/.test(
      normalized
    ) || guidance.mode === "vague";

  let resultKind: AnswerResultKind = "workshops";
  if (asksForZone) {
    resultKind = "zones";
  } else if (asksForMentor) {
    resultKind = "mentors";
  }

  const workshops = rankWorkshopsForAnswer(query, guidance.recommendedMethods).slice(0, 3);
  const zones = rankZonesForAnswer(query, guidance.recommendedMethods);
  const mentors = rankMentorsForAnswer(
    query,
    guidance.recommendedMentorIds,
    guidance.recommendedMethods
  );

  const primaryMethod = intent.detectedMethodId ?? guidance.recommendedMethods[0];
  const workshopParams = new URLSearchParams();
  if (primaryMethod) workshopParams.set("method", primaryMethod);
  if (intent.detectedZoneId) workshopParams.set("zone", intent.detectedZoneId);
  if (query.trim()) workshopParams.set("q", query.trim());

  let answerText = buildCompactAnswer(guidance.mode, guidance.recommendedMethods);
  let seeAllLabelFa = "مشاهده همه کارگاه‌ها";
  let seeAllHref = `/workshops?${workshopParams.toString()}`;

  if (resultKind === "zones") {
    const zoneNames = zones.map((z) => z.nameFa).join("، ");
    answerText = `بر اساس نیاز شما، مهم‌ترین قطب‌های صنعتی مرتبط ${zoneNames} هستند. روی هر شهرک کلیک کنید تا نقشه، مسیر دسترسی و کارگاه‌های همان منطقه را ببینید.`;
    seeAllLabelFa = "مشاهده همه کارگاه‌ها";
    seeAllHref = "/workshops";
  } else if (resultKind === "mentors") {
    if (guidance.mode !== "vague") {
      const mentorNames = mentors
        .slice(0, 2)
        .map((m) => m.nameFa)
        .join(" و ");
      answerText = `برای بررسی فنی، کاهش هزینه ساخت و انتخاب مسیر درست، مشورت با متخصصانی مثل ${mentorNames} پیشنهاد می‌شود.`;
    }
    seeAllLabelFa = "مشاهده همه منتورها";
    seeAllHref = `/mentors?q=${encodeURIComponent(query.trim())}`;
  }

  return {
    id: existingId ?? `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    query,
    status: "ready",
    resultKind,
    answerText,
    workshops,
    zones,
    mentors,
    seeAllLabelFa,
    seeAllHref,
  };
}

interface WorkerChatApiResponse {
  ok?: boolean;
  answerFa?: string;
  resultKind?: AnswerResultKind;
  methodIds?: string[];
  zoneIds?: string[];
  workshopIds?: string[];
  workshops?: Workshop[];
  mentorIds?: string[];
}

export async function fetchLlmAnswerTurn(
  query: string,
  history: ChatHistoryMessage[],
  turnId: string
): Promise<ChatTurnData> {
  const fallback = generateAnswerTurn(query, turnId);

  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), 14000);

  try {
    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        messages: [...history, { role: "user", content: query }],
      }),
      signal: controller.signal,
    });

    if (!res.ok) {
      return fallback;
    }

    const data = (await res.json()) as WorkerChatApiResponse;
    if (!data?.ok || !data.answerFa?.trim()) {
      return fallback;
    }

    if (data.resultKind === "off_topic") {
      return {
        id: turnId,
        query,
        status: "ready",
        resultKind: "off_topic",
        answerText: data.answerFa.trim(),
        workshops: [],
        zones: [],
        mentors: [],
        seeAllLabelFa: "",
        seeAllHref: "/workshops",
      };
    }

    const validMethodIds = (data.methodIds ?? []).filter((id): id is MethodId =>
      MANUFACTURING_METHODS.some((m) => m.id === id)
    );

    // Prefer live hydrated D1 workshops returned by the Worker; fall back to local catalog hydration
    const d1Workshops = Array.isArray(data.workshops)
      ? data.workshops.filter((w): w is Workshop => Boolean(w && w.id && w.nameFa))
      : [];
    const llmWorkshops =
      d1Workshops.length > 0
        ? d1Workshops
        : (data.workshopIds ?? [])
            .map((id) => DEMO_WORKSHOPS.find((w) => w.id === id))
            .filter((w): w is Workshop => Boolean(w));
    // Trust the LLM's grounded D1 workshop selection directly — never pad with unrelated cities
    const workshops =
      llmWorkshops.length > 0 ? llmWorkshops.slice(0, 3) : fallback.workshops;

    const llmZones = (data.zoneIds ?? [])
      .map((id) => INDUSTRIAL_ZONES.find((z) => z.id === id))
      .filter((z): z is IndustrialZoneMeta => Boolean(z));
    const zones =
      llmZones.length > 0
        ? [
            ...llmZones,
            ...fallback.zones.filter((fb) => !llmZones.some((z) => z.id === fb.id)),
          ].slice(0, 3)
        : fallback.zones;

    const llmMentors = (data.mentorIds ?? [])
      .map((id) => DEMO_MENTORS.find((m) => m.id === id))
      .filter((m): m is Mentor => Boolean(m));
    const mentors =
      llmMentors.length > 0
        ? [
            ...llmMentors,
            ...fallback.mentors.filter(
              (fb) => !llmMentors.some((m) => m.id === fb.id)
            ),
          ].slice(0, 3)
        : fallback.mentors;

    const resultKind: AnswerResultKind =
      data.resultKind === "zones" ||
      data.resultKind === "mentors" ||
      data.resultKind === "workshops"
        ? data.resultKind
        : fallback.resultKind;

    const params = new URLSearchParams();
    if (validMethodIds[0]) params.set("method", validMethodIds[0]);
    if (llmZones[0]) params.set("zone", llmZones[0].id);
    if (query.trim()) params.set("q", query.trim());

    let seeAllLabelFa = "مشاهده همه کارگاه‌ها";
    let seeAllHref = `/workshops?${params.toString()}`;
    if (resultKind === "mentors") {
      seeAllLabelFa = "مشاهده همه منتورها";
      seeAllHref = `/mentors?q=${encodeURIComponent(query.trim())}`;
    } else if (resultKind === "zones") {
      seeAllLabelFa = "مشاهده همه کارگاه‌ها";
      seeAllHref = "/workshops";
    }

    return {
      id: turnId,
      query,
      status: "ready",
      resultKind,
      answerText: data.answerFa.trim(),
      workshops,
      zones,
      mentors,
      seeAllLabelFa,
      seeAllHref,
    };
  } catch {
    return fallback;
  } finally {
    window.clearTimeout(timeout);
  }
}
