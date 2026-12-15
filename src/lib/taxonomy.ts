export type MethodId =
  | "cnc_machining"
  | "laser_cutting"
  | "sheet_metal"
  | "injection_molding"
  | "3d_printing"
  | "casting"
  | "surface_finishing"
  | "wire_edm_mold"
  | "tube_bending";

export type UnifiedSearchMode = "auto" | "workshops" | "mentors";

export interface ManufacturingMethodMeta {
  id: MethodId;
  titleFa: string;
  shortDescFa: string;
  specTagFa: string;
  icon:
    | "cnc"
    | "laser"
    | "sheet"
    | "injection"
    | "print3d"
    | "casting"
    | "finishing"
    | "wireedm"
    | "tube";
}

export interface IndustrialZoneMeta {
  id: string;
  nameFa: string;
  cityFa: string;
  focusFa: string;
  accessFa: string;
  lat: number;
  lng: number;
}

export interface ExampleQueryItem {
  id: string;
  labelFa: string;
  query: string;
  mode: UnifiedSearchMode;
  kindFa: string;
}

export interface LiveIntentChip {
  key: string;
  labelFa: string;
  tone: "method" | "material" | "spec" | "zone" | "quantity" | "vague";
}

export interface LiveIntentResult {
  normalizedQuery: string;
  targetRoute: "/search" | "/advisor" | "/mentors";
  destinationLabelFa: string;
  ctaLabelFa: string;
  chips: LiveIntentChip[];
  isVagueIdea: boolean;
  detectedMethodId?: MethodId;
  detectedZoneId?: string;
}

export const MANUFACTURING_METHODS: ManufacturingMethodMeta[] = [
  {
    id: "cnc_machining",
    titleFa: "فرز و تراش CNC",
    shortDescFa: "ماشین‌کاری دقیق قطعات فلزی و پلیمری از روی نقشه",
    specTagFa: "۳، ۴ و ۵ محور • دقت تا ۰.۰۱mm",
    icon: "cnc",
  },
  {
    id: "laser_cutting",
    titleFa: "برش لیزر فلزات و غیرفلزات",
    shortDescFa: "برش ورق استیل، آهن، آلومینیوم و پلکسی با فایبر و CO2",
    specTagFa: "فایبر ۱.۵ تا ۱۲ کیلووات • برش تا ۲۵ میل",
    icon: "laser",
  },
  {
    id: "sheet_metal",
    titleFa: "ورق‌کاری و خمکاری CNC",
    shortDescFa: "ساخت باکس صنعتی، شاسی، براکت، پانچ و جوش آرگون",
    specTagFa: "خم پرس برک • ورق ۰.۵ تا ۱۰ میل",
    icon: "sheet",
  },
  {
    id: "injection_molding",
    titleFa: "تزریق پلاستیک",
    shortDescFa: "تولید تیراژ قطعات پلیمری ABS، پلی‌کربنات، نایلون و PP",
    specTagFa: "دستگاه‌های ۸۰ تا ۶۰۰ تن • تیراژ بالا",
    icon: "injection",
  },
  {
    id: "3d_printing",
    titleFa: "پرینت سه‌بعدی صنعتی",
    shortDescFa: "نمونه‌سازی سریع و تولید کم‌تیراژ با SLA، SLS و FDM",
    specTagFa: "نمونه تکی • تحویل ۲ تا ۴ روزه",
    icon: "print3d",
  },
  {
    id: "casting",
    titleFa: "ریخته‌گری و دایکست",
    shortDescFa: "دایکست آلومینیوم و زاماک، ریخته‌گری دقیق و ماسه‌ای",
    specTagFa: "آلومینیوم، چدن و آلیاژهای غیرآهنی",
    icon: "casting",
  },
  {
    id: "surface_finishing",
    titleFa: "آبکاری و پوشش سطح",
    shortDescFa: "آنودایز سخت و رنگی، رنگ پودری الکترواستاتیک و کروم",
    specTagFa: "محافظت سطحی و استاندارد IP",
    icon: "finishing",
  },
  {
    id: "wire_edm_mold",
    titleFa: "وایرکات، اسپارک و قالب‌سازی",
    shortDescFa: "ساخت قالب تزریق پلاستیک، دایکست و قالب سنبه و ماتریس",
    specTagFa: "وایرکات دقیق • فولادهای ابزار SPK/H13",
    icon: "wireedm",
  },
  {
    id: "tube_bending",
    titleFa: "خمکاری لوله و پروفیل",
    shortDescFa: "خمکاری CNC لوله، پروفیل، مارپیچ و نورد قوسی فلزات",
    specTagFa: "لوله ۶ تا ۱۱۰ میل • خم سرد و CNC",
    icon: "tube",
  },
];

export const INDUSTRIAL_ZONES: IndustrialZoneMeta[] = [
  {
    id: "shamsabad",
    nameFa: "شهرک صنعتی شمس‌آباد",
    cityFa: "تهران (جنوب)",
    focusFa: "CNC دقیق، ورق‌کاری، قالب‌سازی و تزریق",
    accessFa: "اتوبان تهران–قم، کیلومتر ۴۰، نرسیده به حسن‌آباد فشافویه",
    lat: 35.3375,
    lng: 51.2367,
  },
  {
    id: "abbasabad",
    nameFa: "شهرک صنعتی عباس‌آباد",
    cityFa: "تهران (شرق)",
    focusFa: "تزریق پلاستیک، رنگ پودری، برش لیزر و بسته‌بندی",
    accessFa: "جاده خاوران، کیلومتر ۳۵، روبه‌روی شریف‌آباد پاکدشت",
    lat: 35.5358,
    lng: 51.6761,
  },
  {
    id: "chahardangeh",
    nameFa: "شهرک صنعتی چهاردانگه",
    cityFa: "تهران (جنوب‌غرب)",
    focusFa: "تراشکاری، جوشکاری، قطعات ماشین‌آلات",
    accessFa: "اتوبان آیت‌الله سعیدی، شهرک صنعتی چهاردانگه",
    lat: 35.6033,
    lng: 51.3122,
  },
  {
    id: "shadabad",
    nameFa: "شادآباد و بازار آهن",
    cityFa: "تهران (غرب)",
    focusFa: "برش لیزر ورق، خمکاری و مقاطع فلزی",
    accessFa: "غرب تهران، بزرگراه فتح، بازار آهن شادآباد",
    lat: 35.6683,
    lng: 51.2981,
  },
  {
    id: "khavaran",
    nameFa: "شهرک صنعتی خاوران",
    cityFa: "تهران (جنوب‌شرق)",
    focusFa: "ریخته‌گری، آبکاری، قطعات خودرو",
    accessFa: "جاده خاوران، بعد از سه‌راه سیمان، شهرک صنعتی خاوران",
    lat: 35.5882,
    lng: 51.5517,
  },
  {
    id: "karaj",
    nameFa: "کمال‌شهر و سیمین‌دشت",
    cityFa: "البرز / کرج",
    focusFa: "ماشین‌کاری CNC، قطعات پلیمری و قالب‌سازی",
    accessFa: "اتوبان کرج–قزوین، کمال‌شهر و منطقه صنعتی سیمین‌دشت",
    lat: 35.8625,
    lng: 50.8706,
  },
  {
    id: "isfahan",
    nameFa: "شهرک صنعتی جی و امیرکبیر",
    cityFa: "اصفهان",
    focusFa: "ریخته‌گری صنعتی، ماشین‌کاری سنگین و لیزر",
    accessFa: "شرق اصفهان، بزرگراه فرودگاه، شهرک صنعتی جی",
    lat: 32.6686,
    lng: 51.7875,
  },
  {
    id: "tabriz",
    nameFa: "شهرک صنعتی شهید سلیمی",
    cityFa: "تبریز",
    focusFa: "قطعات خودرو، تراشکاری دقیق و قالب‌سازی",
    accessFa: "کیلومتر ۳۵ جاده تبریز–آذرشهر، شهرک صنعتی شهید سلیمی",
    lat: 37.8264,
    lng: 45.9736,
  },
];

export const EXAMPLE_QUERIES: ExampleQueryItem[] = [
  {
    id: "cnc-5axis",
    labelFa: "فرز CNC ۵ محور آلومینیوم شمس‌آباد",
    query: "فرز CNC ۵ محور آلومینیوم شمس‌آباد",
    mode: "workshops",
    kindFa: "جستجوی مستقیم",
  },
  {
    id: "laser-6mm",
    labelFa: "برش لیزر استیل ۶ میل تیراژ ۵۰",
    query: "برش لیزر استیل ۶ میل تیراژ ۵۰",
    mode: "workshops",
    kindFa: "جستجوی مستقیم",
  },
  {
    id: "iot-enclosure",
    labelFa: "۵۰ عدد قاب آلومینیومی ضدآب IoT",
    query: "می‌خوام ۵۰ عدد قاب آلومینیومی ضدآب برای دستگاه IoT بسازم",
    mode: "auto",
    kindFa: "مشاور هوشمند",
  },
  {
    id: "vague-machine",
    labelFa: "ساخت یه دستگاه بسته‌بندی کوچک",
    query: "می‌خوام یه دستگاه بسته‌بندی کوچک بسازم",
    mode: "auto",
    kindFa: "ایده کلی (کشف نیاز)",
  },
  {
    id: "mentor-mold",
    labelFa: "مشاوره طراحی قالب تزریق پلاستیک",
    query: "مشاوره طراحی قالب تزریق پلاستیک و DFM",
    mode: "mentors",
    kindFa: "منتور تخصصی",
  },
];

const PERSIAN_DIGITS = "۰۱۲۳۴۵۶۷۸۹";
const ARABIC_DIGITS = "٠١٢٣٤٥٦٧٨٩";

export function normalizePersianText(input: string): string {
  let text = input
    .replace(/ي/g, "ی")
    .replace(/ك/g, "ک")
    .replace(/ة/g, "ه")
    .replace(/\u200c/g, " ")
    .toLowerCase();

  for (let i = 0; i < 10; i++) {
    text = text.replace(new RegExp(PERSIAN_DIGITS[i], "g"), String(i));
    text = text.replace(new RegExp(ARABIC_DIGITS[i], "g"), String(i));
  }

  return text.replace(/\s+/g, " ").trim();
}

const METHOD_KEYWORDS: Array<{ id: MethodId; labelFa: string; patterns: RegExp[] }> = [
  {
    id: "cnc_machining",
    labelFa: "فرز و تراش CNC",
    patterns: [/\bcnc\b/, /سی ان سی/, /فرز/, /تراش/, /ماشین کاری/, /ماشینکاری/],
  },
  {
    id: "laser_cutting",
    labelFa: "برش لیزر",
    patterns: [/لیزر/, /فایبر/, /co2/],
  },
  {
    id: "sheet_metal",
    labelFa: "ورق‌کاری و خم",
    patterns: [/خم/, /ورق/, /پانچ/, /گیوتین/, /جوش/, /آرگون/, /شاسی/, /براکت/],
  },
  {
    id: "injection_molding",
    labelFa: "تزریق پلاستیک",
    patterns: [/تزریق/, /پلاستیک/],
  },
  {
    id: "3d_printing",
    labelFa: "پرینت سه‌بعدی",
    patterns: [/پرینت/, /سه بعدی/, /3d/, /sla/, /sls/, /fdm/, /نمونه سازی/],
  },
  {
    id: "casting",
    labelFa: "ریخته‌گری و دایکست",
    patterns: [/ریخته گری/, /ریخته‌گری/, /دایکست/, /زاماک/],
  },
  {
    id: "surface_finishing",
    labelFa: "آبکاری و پوشش سطح",
    patterns: [/آنودایز/, /آبکاری/, /رنگ پودری/, /الکترواستاتیک/, /سندبلاست/],
  },
  {
    id: "wire_edm_mold",
    labelFa: "وایرکات و قالب‌سازی",
    patterns: [/وایرکات/, /وایر کات/, /اسپارک/, /قالب ساز/, /قالبسازی/, /قالب/],
  },
  {
    id: "tube_bending",
    labelFa: "خمکاری لوله و پروفیل",
    patterns: [/خمکاری لوله/, /خم لوله/, /لوله/, /نورد/, /پروفیل/],
  },
];

const MATERIAL_KEYWORDS: Array<{ key: string; labelFa: string; patterns: RegExp[] }> = [
  { key: "aluminum", labelFa: "آلومینیوم", patterns: [/آلومینیوم/, /المینیوم/, /6061/, /7075/] },
  { key: "stainless", labelFa: "استیل", patterns: [/استیل/, /304/, /316/] },
  { key: "steel", labelFa: "فولاد / آهن", patterns: [/فولاد/, /آهن/, /st37/, /ck45/, /mo40/] },
  { key: "brass_copper", labelFa: "برنج / مس", patterns: [/برنج/, /مس/] },
  { key: "plastic", labelFa: "پلیمر / ABS", patterns: [/پلاستیک/, /abs/, /پلی کربنات/, /نایلون/, /تفلون/, /پلکسی/] },
];

const ZONE_KEYWORDS: Array<{ id: string; labelFa: string; patterns: RegExp[] }> = [
  { id: "shamsabad", labelFa: "شمس‌آباد", patterns: [/شمس اباد/, /شمس‌آباد/] },
  { id: "abbasabad", labelFa: "عباس‌آباد", patterns: [/عباس اباد/, /عباس‌آباد/] },
  { id: "chahardangeh", labelFa: "چهاردانگه", patterns: [/چهاردانگه/] },
  { id: "shadabad", labelFa: "شادآباد", patterns: [/شاداباد/, /شادآباد/] },
  { id: "khavaran", labelFa: "خاوران", patterns: [/خاوران/] },
  { id: "karaj", labelFa: "کرج / البرز", patterns: [/کرج/, /البرز/, /کمال شهر/, /کمالشهر/, /سیمین دشت/] },
  { id: "isfahan", labelFa: "اصفهان", patterns: [/اصفهان/, /شهرک جی/, /امیرکبیر/] },
  { id: "tabriz", labelFa: "تبریز", patterns: [/تبریز/, /شهید سلیمی/] },
];

export function detectLiveIntent(
  rawQuery: string,
  mode: UnifiedSearchMode
): LiveIntentResult {
  const normalized = normalizePersianText(rawQuery);
  const chips: LiveIntentChip[] = [];

  if (!normalized) {
    if (mode === "mentors") {
      return {
        normalizedQuery: "",
        targetRoute: "/mentors",
        destinationLabelFa: "دایرکتوری مشاوران صنعتی",
        ctaLabelFa: "یافتن منتور",
        chips: [],
        isVagueIdea: false,
      };
    }
    return {
      normalizedQuery: "",
      targetRoute: "/search",
      destinationLabelFa: mode === "auto" ? "تشخیص خودکار جستجو یا مشاور ساخت" : "جستجوی مستقیم کارگاه‌ها",
      ctaLabelFa: "جستجو",
      chips: [],
      isVagueIdea: false,
    };
  }

  let detectedMethodId: MethodId | undefined;
  for (const m of METHOD_KEYWORDS) {
    if (m.patterns.some((p) => p.test(normalized))) {
      detectedMethodId = m.id;
      chips.push({ key: `method:${m.id}`, labelFa: `روش: ${m.labelFa}`, tone: "method" });
      break;
    }
  }

  for (const mat of MATERIAL_KEYWORDS) {
    if (mat.patterns.some((p) => p.test(normalized))) {
      chips.push({ key: `mat:${mat.key}`, labelFa: `متریال: ${mat.labelFa}`, tone: "material" });
      break;
    }
  }

  const axesMatch = normalized.match(/(\d+)\s*محور/);
  if (axesMatch) {
    chips.push({ key: "axes", labelFa: `دستگاه ${axesMatch[1]} محور`, tone: "spec" });
  }

  const thicknessMatch = normalized.match(/(\d+(?:\.\d+)?)\s*(میل|میلیمتر|mm)/);
  if (thicknessMatch) {
    chips.push({ key: "thickness", labelFa: `ضخامت ${thicknessMatch[1]} میل`, tone: "spec" });
  }

  const tonnageMatch = normalized.match(/(\d+)\s*(تن|ton)/);
  if (tonnageMatch) {
    chips.push({ key: "tonnage", labelFa: `تناژ ${tonnageMatch[1]} تن`, tone: "spec" });
  }

  const qtyMatch =
    normalized.match(/تیراژ\s*(\d+)/) ??
    normalized.match(/(\d+)\s*(عدد|تا|قطعه)/);
  if (qtyMatch) {
    chips.push({ key: "qty", labelFa: `تیراژ: ${qtyMatch[1]} عدد`, tone: "quantity" });
  } else if (/تکی|نمونه/.test(normalized)) {
    chips.push({ key: "qty", labelFa: "تیراژ: تکی / نمونه", tone: "quantity" });
  }

  let detectedZoneId: string | undefined;
  for (const z of ZONE_KEYWORDS) {
    if (z.patterns.some((p) => p.test(normalized))) {
      detectedZoneId = z.id;
      chips.push({ key: `zone:${z.id}`, labelFa: `منطقه: ${z.labelFa}`, tone: "zone" });
      break;
    }
  }

  const hasMentorCue = /منتور|مشاوره|استادکار|بررسی نقشه|dfm|مشاور/.test(normalized);
  const hasIdeaVerb = /می خوام|می‌خوام|میخواهم|بسازم|تولید کنم|طراحی کنم|چطور|راهنمایی|ایده/.test(normalized);
  const hasProductNoun = /قاب|باکس|محفظه|دستگاه|گجت|محصول|قطعه/.test(normalized);
  const isBroadMachineIdea =
    /دستگاه|ماشین|ربات|خط تولید|گجت|سیستم/.test(normalized) && !detectedMethodId && !axesMatch && !thicknessMatch;

  if (mode === "mentors" || (mode === "auto" && hasMentorCue && !hasIdeaVerb)) {
    return {
      normalizedQuery: normalized,
      targetRoute: "/mentors",
      destinationLabelFa: "مسیر پیشنهادی: مشاوران و منتورهای صنعتی",
      ctaLabelFa: "یافتن منتور",
      chips,
      isVagueIdea: false,
      detectedMethodId,
      detectedZoneId,
    };
  }

  if (mode === "auto" && (hasIdeaVerb || (hasProductNoun && !detectedMethodId))) {
    if (isBroadMachineIdea) {
      chips.push({
        key: "vague",
        labelFa: "نیاز به شفاف‌سازی ایده و تفکیک بخش‌ها",
        tone: "vague",
      });
    }
    return {
      normalizedQuery: normalized,
      targetRoute: "/advisor",
      destinationLabelFa: isBroadMachineIdea
        ? "مسیر پیشنهادی: مشاور هوشمند (کشف نیاز ایده کلی + منتور)"
        : "مسیر پیشنهادی: مشاور هوشمند ساخت + کارگاه‌های منطبق",
      ctaLabelFa: "تحلیل مسیر ساخت",
      chips,
      isVagueIdea: isBroadMachineIdea,
      detectedMethodId,
      detectedZoneId,
    };
  }

  return {
    normalizedQuery: normalized,
    targetRoute: "/search",
    destinationLabelFa: "مسیر پیشنهادی: جستجو و مقایسه کارگاه‌ها",
    ctaLabelFa: "جستجوی کارگاه",
    chips,
    isVagueIdea: false,
    detectedMethodId,
    detectedZoneId,
  };
}

export function toPersianDigits(value: string | number): string {
  return String(value).replace(/\d/g, (d) => PERSIAN_DIGITS[Number(d)]);
}
