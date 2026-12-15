import { INDUSTRIAL_ZONES, type MethodId } from "@/lib/taxonomy";

export type CapacityStatus = "immediate" | "normal" | "busy";

export interface WorkshopMachine {
  nameFa: string;
  specFa?: string;
}

export interface Workshop {
  id: string;
  nameFa: string;
  zoneId: string;
  addressFa: string;
  methods: MethodId[];
  machines: WorkshopMachine[];
  materialsFa: string[];
  /** null -> shown honestly as «ثبت نشده» */
  minMoq: number | null;
  /** null -> shown honestly as «ثبت نشده» */
  leadTimeDays: [number, number] | null;
  capacity: CapacityStatus | null;
  verified: boolean;
}

/**
 * Illustrative demo profiles (Phase 1 UX). Names are fictional; they will be
 * replaced by crawled + normalized real listings (see docs/DATA_AND_SEARCH_SPEC.md).
 * No prices or ratings are included on purpose.
 */
export const DEMO_WORKSHOPS: Workshop[] = [
  // ── شمس‌آباد
  {
    id: "ws-01",
    nameFa: "صنایع دقیق آرین‌تراش",
    zoneId: "shamsabad",
    addressFa: "شمس‌آباد، بلوار اصلی، خیابان دوم",
    methods: ["cnc_machining"],
    machines: [
      { nameFa: "فرز CNC ۵ محور", specFa: "کورس ۵۰۰×۴۵۰×۴۰۰ • دقت ۰.۰۱" },
      { nameFa: "تراش CNC", specFa: "قطر تا ۳۲۰ میل" },
    ],
    materialsFa: ["آلومینیوم", "استیل", "برنج"],
    minMoq: 1,
    leadTimeDays: [5, 10],
    capacity: "normal",
    verified: true,
  },
  {
    id: "ws-02",
    nameFa: "قالب‌سازی پارس‌مولد",
    zoneId: "shamsabad",
    addressFa: "شمس‌آباد، فاز ۲، خیابان صنعت",
    methods: ["wire_edm_mold", "injection_molding"],
    machines: [
      { nameFa: "وایرکات", specFa: "ضخامت برش تا ۳۰۰ میل" },
      { nameFa: "دستگاه تزریق", specFa: "۲۵۰ تن" },
    ],
    materialsFa: ["فولاد SPK", "H13", "ABS", "PP"],
    minMoq: 500,
    leadTimeDays: [20, 35],
    capacity: "busy",
    verified: true,
  },
  {
    id: "ws-03",
    nameFa: "ورق‌کاری البرز صنعت",
    zoneId: "shamsabad",
    addressFa: "شمس‌آباد، خیابان ششم",
    methods: ["sheet_metal"],
    machines: [{ nameFa: "پرس برک CNC", specFa: "۱۶۰ تن • طول ۳ متر" }],
    materialsFa: ["ورق آهن", "گالوانیزه", "استیل"],
    minMoq: null,
    leadTimeDays: null,
    capacity: null,
    verified: false,
  },
  // ── عباس‌آباد
  {
    id: "ws-04",
    nameFa: "پلیمر شرق",
    zoneId: "abbasabad",
    addressFa: "عباس‌آباد، بلوار چهارم",
    methods: ["injection_molding"],
    machines: [
      { nameFa: "دستگاه تزریق", specFa: "۱۲۰ و ۳۰۰ تن" },
    ],
    materialsFa: ["ABS", "پلی‌کربنات", "نایلون"],
    minMoq: 1000,
    leadTimeDays: [10, 20],
    capacity: "normal",
    verified: true,
  },
  {
    id: "ws-05",
    nameFa: "رنگ پودری نقش‌آذین",
    zoneId: "abbasabad",
    addressFa: "عباس‌آباد، خیابان ۱۴",
    methods: ["surface_finishing"],
    machines: [{ nameFa: "خط رنگ پودری الکترواستاتیک", specFa: "کوره ۶ متری" }],
    materialsFa: ["آهن", "آلومینیوم"],
    minMoq: 20,
    leadTimeDays: [3, 7],
    capacity: "immediate",
    verified: false,
  },
  {
    id: "ws-06",
    nameFa: "لیزر برتر شرق",
    zoneId: "abbasabad",
    addressFa: "عباس‌آباد، بلوار اصلی",
    methods: ["laser_cutting"],
    machines: [{ nameFa: "برش لیزر فایبر", specFa: "۶ کیلووات • تا ۲۰ میل آهن" }],
    materialsFa: ["آهن", "استیل", "آلومینیوم"],
    minMoq: 1,
    leadTimeDays: [1, 3],
    capacity: "immediate",
    verified: true,
  },
  // ── چهاردانگه
  {
    id: "ws-07",
    nameFa: "تراشکاری برادران نیک‌کار",
    zoneId: "chahardangeh",
    addressFa: "چهاردانگه، خیابان صنایع",
    methods: ["cnc_machining"],
    machines: [{ nameFa: "تراش CNC", specFa: "قطر تا ۴۰۰ میل" }],
    materialsFa: ["فولاد", "برنج"],
    minMoq: 10,
    leadTimeDays: null,
    capacity: "normal",
    verified: false,
  },
  {
    id: "ws-08",
    nameFa: "جوش و ساخت سازه پویا",
    zoneId: "chahardangeh",
    addressFa: "چهاردانگه، کوچه پنجم",
    methods: ["sheet_metal"],
    machines: [{ nameFa: "جوش آرگون و CO2" }, { nameFa: "گیوتین", specFa: "تا ۶ میل" }],
    materialsFa: ["آهن", "استیل"],
    minMoq: null,
    leadTimeDays: [7, 14],
    capacity: null,
    verified: false,
  },
  // ── شادآباد
  {
    id: "ws-09",
    nameFa: "برش لیزر فولادگستر",
    zoneId: "shadabad",
    addressFa: "شادآباد، بازار آهن، راسته لیزر",
    methods: ["laser_cutting", "sheet_metal"],
    machines: [
      { nameFa: "برش لیزر فایبر", specFa: "۱۲ کیلووات • تا ۲۵ میل" },
      { nameFa: "پرس برک", specFa: "۱۰۰ تن" },
    ],
    materialsFa: ["آهن", "استیل", "گالوانیزه"],
    minMoq: 1,
    leadTimeDays: [1, 4],
    capacity: "normal",
    verified: true,
  },
  {
    id: "ws-10",
    nameFa: "خمکاری مقاطع آهن‌پیشه",
    zoneId: "shadabad",
    addressFa: "شادآباد، خیابان ۱۷ شهریور",
    methods: ["tube_bending", "sheet_metal"],
    machines: [{ nameFa: "رول و خم CNC لوله و پروفیل" }],
    materialsFa: ["پروفیل آهن", "لوله استیل", "لوله آلومینیوم"],
    minMoq: null,
    leadTimeDays: null,
    capacity: null,
    verified: false,
  },
  // ── خاوران
  {
    id: "ws-11",
    nameFa: "ریخته‌گری دقیق خاوران",
    zoneId: "khavaran",
    addressFa: "شهرک صنعتی خاوران، خیابان یاس",
    methods: ["casting"],
    machines: [{ nameFa: "دایکست تحت فشار", specFa: "۴۰۰ تن" }],
    materialsFa: ["آلومینیوم", "زاماک"],
    minMoq: 300,
    leadTimeDays: [25, 40],
    capacity: "busy",
    verified: true,
  },
  {
    id: "ws-12",
    nameFa: "آبکاری و آنودایز مهرگان",
    zoneId: "khavaran",
    addressFa: "شهرک صنعتی خاوران، بلوار شقایق",
    methods: ["surface_finishing"],
    machines: [{ nameFa: "خط آنودایز سخت و رنگی" }, { nameFa: "آبکاری کروم" }],
    materialsFa: ["آلومینیوم", "فولاد"],
    minMoq: 50,
    leadTimeDays: [4, 8],
    capacity: "normal",
    verified: false,
  },
  // ── کرج
  {
    id: "ws-13",
    nameFa: "نمونه‌سازی سریع کرج‌پرینت",
    zoneId: "karaj",
    addressFa: "کرج، کمال‌شهر، بلوار صنعت",
    methods: ["3d_printing"],
    machines: [
      { nameFa: "پرینتر SLA صنعتی", specFa: "دقت لایه ۵۰ میکرون" },
      { nameFa: "پرینتر FDM", specFa: "حجم ۴۰۰×۴۰۰×۴۰۰" },
    ],
    materialsFa: ["رزین", "PLA", "PETG", "نایلون"],
    minMoq: 1,
    leadTimeDays: [2, 4],
    capacity: "immediate",
    verified: true,
  },
  {
    id: "ws-14",
    nameFa: "ماشین‌کاری سیمین‌دشت",
    zoneId: "karaj",
    addressFa: "سیمین‌دشت، فاز ۱",
    methods: ["cnc_machining"],
    machines: [{ nameFa: "فرز CNC ۳ محور", specFa: "کورس ۱۰۰۰×۵۰۰" }],
    materialsFa: ["آلومینیوم", "پلی‌اتیلن", "فولاد"],
    minMoq: 5,
    leadTimeDays: [7, 12],
    capacity: "normal",
    verified: false,
  },
  // ── اصفهان
  {
    id: "ws-15",
    nameFa: "ریخته‌گری صنعتی سپاهان",
    zoneId: "isfahan",
    addressFa: "اصفهان، شهرک صنعتی جی",
    methods: ["casting", "cnc_machining"],
    machines: [
      { nameFa: "کوره القایی", specFa: "۲ تن" },
      { nameFa: "فرز CNC سنگین", specFa: "کورس ۲۰۰۰×۸۰۰" },
    ],
    materialsFa: ["چدن", "فولاد ریختگی", "آلومینیوم"],
    minMoq: 10,
    leadTimeDays: [30, 45],
    capacity: "normal",
    verified: true,
  },
  {
    id: "ws-16",
    nameFa: "لیزر و ورق نقش‌جهان",
    zoneId: "isfahan",
    addressFa: "اصفهان، شهرک صنعتی امیرکبیر",
    methods: ["laser_cutting"],
    machines: [{ nameFa: "برش لیزر فایبر", specFa: "۳ کیلووات" }],
    materialsFa: ["آهن", "استیل"],
    minMoq: null,
    leadTimeDays: [2, 5],
    capacity: null,
    verified: false,
  },
  // ── تبریز
  {
    id: "ws-17",
    nameFa: "قطعه‌سازان آذر",
    zoneId: "tabriz",
    addressFa: "تبریز، شهرک صنعتی شهید سلیمی",
    methods: ["cnc_machining", "wire_edm_mold"],
    machines: [
      { nameFa: "تراش CNC", specFa: "قطر تا ۲۵۰ میل" },
      { nameFa: "اسپارک CNC" },
    ],
    materialsFa: ["فولاد", "آلومینیوم"],
    minMoq: 50,
    leadTimeDays: [10, 20],
    capacity: "normal",
    verified: true,
  },
];

/** City group label derived from the zone (e.g. «تهران (جنوب)» -> «تهران»). */
export function cityGroupOf(zoneId: string): string {
  const zone = INDUSTRIAL_ZONES.find((z) => z.id === zoneId);
  if (!zone) return "سایر";
  return zone.cityFa.split(/[\s(/]/)[0] || zone.cityFa;
}
