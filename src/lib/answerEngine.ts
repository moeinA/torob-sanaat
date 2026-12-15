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
    return `این ایده هنوز برای انتخاب یک کارگاه مشخص کلی است؛ معمولاً از ترکیب ${methodNames} شروع می‌شود. بهترین قدم بعدی یک جلسه کوتاه با منتورهای زیر برای بستن نقشه و بودجه است.`;
  }
  return `برای این نیاز، بهترین مسیر استفاده از ${methodNames} است. کارگاه‌های مرتبط زیر را بررسی کنید و مستقیم استعلام بگیرید.`;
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

export type AnswerResultKind = "workshops" | "zones" | "mentors";

export interface ChatTurnData {
  id: string;
  query: string;
  resultKind: AnswerResultKind;
  answerText: string;
  workshops: Workshop[];
  zones: IndustrialZoneMeta[];
  mentors: Mentor[];
  seeAllLabelFa: string;
  seeAllHref: string;
}

export function generateAnswerTurn(query: string): ChatTurnData {
  const normalized = normalizePersianText(query);
  const guidance = analyzeManufacturingIdea(query);
  const intent = detectLiveIntent(query, "auto");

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
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    query,
    resultKind,
    answerText,
    workshops,
    zones,
    mentors,
    seeAllLabelFa,
    seeAllHref,
  };
}
