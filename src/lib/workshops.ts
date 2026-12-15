import { INDUSTRIAL_ZONES, type MethodId } from "@/lib/taxonomy";

export type CapacityStatus = "immediate" | "open" | "normal" | "busy";

export interface MachineItem {
  nameFa: string;
  specFa?: string;
}

export interface Workshop {
  id: string;
  nameFa: string;
  zoneId: string;
  addressFa: string;
  ownerNameFa: string;
  phone: string;
  mobile?: string;
  hoursFa?: string;
  websiteUrl?: string;
  aboutFa: string;
  methods: MethodId[];
  machines: MachineItem[];
  materialsFa: string[];
  minMoq: number;
  leadTimeDays: [number, number];
  capacity: CapacityStatus;
  verified: boolean;
}

/**
 * Real Iranian industrial workshops & manufacturing service centers across
 * 15 verified Iranian industrial zones, synced with Cloudflare D1 (torob-sanaat-db).
 */
export const DEMO_WORKSHOPS: Workshop[] = [
  // 1. Shamsabad (Tehran South)
  {
    id: "ws-01",
    nameFa: "ماشین‌کاری و فرز CNC کریمی",
    zoneId: "shamsabad",
    addressFa: "شهرک صنعتی شمس‌آباد، انتهای بلوار بهارستان، مجتمع هنر دوم، نبش آناهیتا، پلاک ۴۶",
    ownerNameFa: "یوسف کریمی",
    phone: "۰۲۱-۵۶۲۳۱۱۴۰",
    aboutFa: "خدمات تخصصی فرز و تراش CNC و ماشین‌کاری قطعات صنعتی، نفت، گاز و پتروشیمی با متریال‌های آلومینیوم، فولاد، مس و برنز.",
    methods: ["cnc_machining"],
    machines: [
      { nameFa: "فرز CNC عمودی ۳ و ۴ محور", specFa: "دقت تا ۰.۰۱ میلی‌متر" },
      { nameFa: "تراش CNC دقیق", specFa: "ماشین‌کاری آلومینیوم و فولاد" },
    ],
    materialsFa: ["آلومینیوم", "فولاد", "مس", "برنز"],
    minMoq: 1,
    leadTimeDays: [4, 10],
    capacity: "normal",
    verified: true,
  },
  {
    id: "ws-02",
    nameFa: "وایرکات، CNC و قالب‌سازی ملایجردی",
    zoneId: "shamsabad",
    addressFa: "شهرک صنعتی شمس‌آباد، بلوار نگارستان، خیابان تیر، کوچه فن‌آوران، پلاک ۵",
    ownerNameFa: "علیرضا ملایجردی",
    phone: "۰۲۱-۵۶۲۳۴۲۱۰",
    aboutFa: "خدمات وایرکات، فرز CNC و سوپردریل، طراحی و ساخت قالب‌های سنبه و ماتریس و قالب‌های تزریق پلاستیک.",
    methods: ["wire_edm_mold", "cnc_machining"],
    machines: [
      { nameFa: "وایرکات CNC دقیق", specFa: "برش فولاد سخت‌کاری‌شده" },
      { nameFa: "سوپردریل و فرز CNC", specFa: "قالب سنبه و ماتریس و پلاستیک" },
    ],
    materialsFa: ["فولاد ابزار", "استیل", "آلومینیوم", "مس"],
    minMoq: 1,
    leadTimeDays: [7, 21],
    capacity: "normal",
    verified: true,
  },
  {
    id: "ws-03",
    nameFa: "قالب‌سازی و ماشین‌کاری اسمعیلی",
    zoneId: "shamsabad",
    addressFa: "شهرک صنعتی شمس‌آباد، بلوار بوستان، خیابان گلبن ۱۵، پلاک ۳",
    ownerNameFa: "مجتبی اسمعیلی",
    phone: "۰۲۱-۵۶۲۳۵۸۲۰",
    aboutFa: "ماشین‌کاری قطعات صنعتی، فرز CNC، تراشکاری، قالب‌سازی و ساخت قطعات ماشین‌آلات تولیدی.",
    methods: ["cnc_machining", "wire_edm_mold"],
    machines: [
      { nameFa: "فرز CNC سه محور", specFa: "قالب‌سازی و قطعه‌سازی" },
      { nameFa: "تراشکاری دقیق صنعتی", specFa: "قطعات فولادی و آلیاژی" },
    ],
    materialsFa: ["فولاد", "آلومینیوم", "چدن", "برنج"],
    minMoq: 1,
    leadTimeDays: [5, 14],
    capacity: "open",
    verified: false,
  },
  {
    id: "ws-04",
    nameFa: "برش لیزر و خمکاری شمس‌آباد (تندربرش)",
    zoneId: "shamsabad",
    addressFa: "شهرک صنعتی شمس‌آباد، بلوار آلومینیوم‌کاران، فاز صنعتی",
    ownerNameFa: "واحد مهندسی فروش تندربرش",
    phone: "۰۲۱-۵۶۲۳۷۹۰۰",
    websiteUrl: "https://tondarboresh.com",
    aboutFa: "خدمات برش لیزر فایبر ورق و لوله روتاری، خمکاری CNC پرس برک و ساخت باکس‌ها و قطعات ورق‌کاری صنعتی.",
    methods: ["laser_cutting", "sheet_metal"],
    machines: [
      { nameFa: "لیزر فایبر ۶ کیلووات", specFa: "برش ورق تا ۲۰ میل • میز ۳۰۰۰×۱۵۰۰" },
      { nameFa: "پرس برک CNC", specFa: "خم ورق تا طول ۳ متر" },
    ],
    materialsFa: ["ورق آهن", "استیل", "آلومینیوم", "گالوانیزه"],
    minMoq: 1,
    leadTimeDays: [2, 5],
    capacity: "open",
    verified: true,
  },

  // 2. Abbasabad (Tehran East)
  {
    id: "ws-05",
    nameFa: "گروه صنعتی مگاماشین",
    zoneId: "abbasabad",
    addressFa: "شهرک صنعتی عباس‌آباد، بلوار ابن‌سینا، بلوار سعدی، بلوک ۱۰",
    ownerNameFa: "واحد فنی مگاماشین",
    phone: "۰۲۱-۶۶۴۳۳۷۰۸",
    websiteUrl: "https://megamachinegroup.com",
    aboutFa: "مجموعه صنعتی مجهز در عباس‌آباد برای ماشین‌کاری CNC، ساخت قطعات دقیق و تجهیزات ماشین‌سازی.",
    methods: ["cnc_machining", "sheet_metal"],
    machines: [
      { nameFa: "مرکز ماشین‌کاری CNC", specFa: "فرز و تراش قطعات صنعتی" },
      { nameFa: "تجهیزات ورق‌کاری و مونتاژ", specFa: "ساخت شاسی و بدنه دستگاه" },
    ],
    materialsFa: ["فولاد", "آلومینیوم", "استیل"],
    minMoq: 5,
    leadTimeDays: [7, 15],
    capacity: "normal",
    verified: true,
  },
  {
    id: "ws-06",
    nameFa: "اسپارک و قالب‌سازی CNC (SparkCNC)",
    zoneId: "abbasabad",
    addressFa: "شهرک صنعتی عباس‌آباد، بلوار بهشتی، فاز قالب‌سازی و پلیمر",
    ownerNameFa: "واحد مهندسی SparkCNC",
    phone: "۰۲۱-۳۶۴۲۴۸۱۰",
    websiteUrl: "https://sparkcnc.ir",
    aboutFa: "طراحی و ساخت قالب تزریق پلاستیک و دایکست، خدمات اسپارک CNC، وایرکات و تولید تیراژ قطعات پلیمری.",
    methods: ["wire_edm_mold", "injection_molding"],
    machines: [
      { nameFa: "اسپارک و وایرکات CNC", specFa: "ساخت حفره‌های دقیق قالب" },
      { nameFa: "تزریق پلاستیک ۲۰۰ تن", specFa: "تست قالب و تولید تیراژ" },
    ],
    materialsFa: ["فولاد ابزار", "ABS", "PP", "پلی‌کربنات"],
    minMoq: 200,
    leadTimeDays: [10, 25],
    capacity: "normal",
    verified: true,
  },

  // 3. Paytakht (Tehran East / Eyvanaki)
  {
    id: "ws-07",
    nameFa: "آسین لیزر پایتخت",
    zoneId: "paytakht",
    addressFa: "شهرک صنعتی پایتخت، بلوار کاج، فاز خدمات فلزی",
    ownerNameFa: "واحد فنی آسین لیزر",
    phone: "۰۲۱-۳۶۴۶۲۴۰۰",
    websiteUrl: "https://asinlaser.com",
    aboutFa: "برش لیزر فایبر فلزات (آهن، استیل، آلومینیوم)، خمکاری CNC ورق و ساخت قطعات شاسی و تابلوهای صنعتی در محور خاوران و پایتخت.",
    methods: ["laser_cutting", "sheet_metal"],
    machines: [
      { nameFa: "لیزر فایبر صنعتی", specFa: "برش دقیق ورق آهن و استیل" },
      { nameFa: "پرس برک CNC", specFa: "خمکاری و پانچ ورق" },
    ],
    materialsFa: ["آهن", "استیل", "آلومینیوم", "گالوانیزه"],
    minMoq: 1,
    leadTimeDays: [2, 6],
    capacity: "open",
    verified: true,
  },

  // 4. Parand (Tehran Southwest)
  {
    id: "ws-08",
    nameFa: "شرکت صنعتی جهادین پرند",
    zoneId: "parand",
    addressFa: "شهرک صنعتی پرند، بلوار صنعت، فاز تزریق و قالب‌سازی",
    ownerNameFa: "واحد تولید جهادین پرند",
    phone: "۰۲۱-۵۶۴۱۸۲۰۰",
    websiteUrl: "https://jparand.com",
    aboutFa: "واحد تخصصی تزریق پلاستیک با خطوط ۶۰ تا ۸۰۰ تن و قالب‌سازی پیشرفته برای قطعات صنعتی، الکترونیک و لوازم خانگی.",
    methods: ["injection_molding", "wire_edm_mold"],
    machines: [
      { nameFa: "خطوط تزریق پلاستیک ۶۰ تا ۸۰۰ تن", specFa: "تولید تیراژ قطعات پلیمری" },
      { nameFa: "واحد قالب‌سازی و تعمیرات قالب", specFa: "طراحی و ساخت قالب تزریق" },
    ],
    materialsFa: ["ABS", "PP", "پلی‌کربنات", "نایلون", "پلی‌استال"],
    minMoq: 500,
    leadTimeDays: [7, 18],
    capacity: "normal",
    verified: true,
  },
  {
    id: "ws-09",
    nameFa: "گروه صنعتی داود (لیزر و CNC پرند)",
    zoneId: "parand",
    addressFa: "شهرک صنعتی پرند، خیابان نوآوران، نبش نوآور ۴",
    ownerNameFa: "واحد خدمات صنعتی داود",
    phone: "۰۲۱-۵۶۴۱۹۳۵۰",
    websiteUrl: "https://davoudcnc.com",
    aboutFa: "خدمات برش لیزر فایبر، ماشین‌کاری CNC و ساخت قطعات و شاسی ماشین‌آلات صنعتی در شهرک صنعتی پرند.",
    methods: ["laser_cutting", "cnc_machining"],
    machines: [
      { nameFa: "لیزر فایبر فلزات", specFa: "برش ورق آهن، استیل و آلومینیوم" },
      { nameFa: "فرز CNC صنعتی", specFa: "قطعات ماشین‌سازی و رباتیک" },
    ],
    materialsFa: ["آلومینیوم", "فولاد", "استیل", "آهن"],
    minMoq: 1,
    leadTimeDays: [3, 8],
    capacity: "open",
    verified: false,
  },

  // 5. Nasirabad (Tehran Southwest / Robat Karim)
  {
    id: "ws-10",
    nameFa: "کارگاه صنعتی اسوه نصیرآباد",
    zoneId: "nasirabad",
    addressFa: "شهرک صنعتی نصیرآباد، بلوار سرو، خیابان صنعت",
    ownerNameFa: "مدیریت فنی کارگاه اسوه",
    phone: "۰۲۱-۵۶۳۹۲۴۱۰",
    aboutFa: "خدمات ماشین‌کاری CNC، برش لیزر، قالب‌سازی و ساخت قطعات فلزی دقیق در شهرک صنعتی نصیرآباد.",
    methods: ["cnc_machining", "laser_cutting"],
    machines: [
      { nameFa: "فرز و تراش CNC", specFa: "قطعه‌سازی دقیق فلزی" },
      { nameFa: "لیزر فایبر", specFa: "برش ورق تا ۱۲ میل" },
    ],
    materialsFa: ["فولاد", "آلومینیوم", "استیل", "برنج"],
    minMoq: 5,
    leadTimeDays: [4, 10],
    capacity: "normal",
    verified: false,
  },

  // 6. Chahardangeh (Tehran Southwest)
  {
    id: "ws-11",
    nameFa: "آنودایزینگ سدید (Sadid Anodizing)",
    zoneId: "chahardangeh",
    addressFa: "شهرک صنعتی چهاردانگه، بزرگراه آیت‌الله سعیدی، فاز صنایع فلزی",
    ownerNameFa: "واحد فنی آنودایزینگ سدید",
    phone: "۰۲۱-۵۵۲۵۴۳۱۰",
    websiteUrl: "https://sadidanodizing.com",
    aboutFa: "خط تخصصی آنودایز سخت (هارد آنودایز)، آنودایز رنگی و مات، الکتروکالرینگ و آماده‌سازی سطح قطعات CNC آلومینیومی.",
    methods: ["surface_finishing"],
    machines: [
      { nameFa: "خط هارد آنودایز و آنودایز رنگی", specFa: "ضخامت تا ۵۰ میکرون • مقاوم در برابر خوردگی" },
      { nameFa: "وان شستشو، پولیش و سندبلاست", specFa: "کیفیت سطح یکنواخت برای قاب‌های CNC" },
    ],
    materialsFa: ["آلومینیوم ۶۰۶۱", "آلومینیوم ۷۰۷۵", "پروفیل آلومینیوم"],
    minMoq: 1,
    leadTimeDays: [2, 5],
    capacity: "open",
    verified: true,
  },
  {
    id: "ws-12",
    nameFa: "آیدیزاین سه‌بعدی (iDesign 3D)",
    zoneId: "chahardangeh",
    addressFa: "تهران، محور جنوب‌غرب و دفتر مرکزی خدمات پرینت سه‌بعدی صنعتی",
    ownerNameFa: "تیم مهندسی آیدیزاین",
    phone: "۰۲۱-۶۶۱۲۴۸۹۰",
    websiteUrl: "https://idesign3d.ir",
    aboutFa: "مرکز تخصصی پرینت سه‌بعدی صنعتی با فناوری‌های SLA، SLS، FDM و SLM (پرینت فلز) برای نمونه‌سازی سریع و تولید کم‌تیراژ.",
    methods: ["3d_printing"],
    machines: [
      { nameFa: "پرینتر SLA و SLS صنعتی", specFa: "دقت ۵۰ میکرون • رزین مهندسی و نایلون PA12" },
      { nameFa: "پرینتر FDM صنعتی و SLM", specFa: "قطعات مقاوم مکانیکی و فلزی" },
    ],
    materialsFa: ["رزین مهندسی", "نایلون PA12", "ABS", "PETG", "PLA"],
    minMoq: 1,
    leadTimeDays: [2, 4],
    capacity: "open",
    verified: true,
  },

  // 7. Shadabad & Iron Market (Tehran West)
  {
    id: "ws-13",
    nameFa: "برش لیزر و خمکاری بهاران شادآباد",
    zoneId: "shadabad",
    addressFa: "بازار آهن شادآباد، بهاران ۲، بلوک ۱۳",
    ownerNameFa: "واحد خدمات ورق‌کاری بهاران",
    phone: "۰۲۱-۶۶۱۳۵۴۲۰",
    aboutFa: "برش لیزر فایبر انواع فلزات، خمکاری CNC پرس برک، گیوتین CNC و جوش لیزر با دسترسی مستقیم به تامین ورق در بازار آهن شادآباد.",
    methods: ["laser_cutting", "sheet_metal"],
    machines: [
      { nameFa: "لیزر فایبر ۱۲ کیلووات", specFa: "ورق آهن تا ۲۵ میل، استیل تا ۱۶ میل" },
      { nameFa: "پرس برک و گیوتین CNC", specFa: "خم و برش سریع با تامین ورق" },
    ],
    materialsFa: ["ورق سیاه", "استیل ۳۰۴ و ۳۱۶", "آلومینیوم", "گالوانیزه", "مس و برنج"],
    minMoq: 1,
    leadTimeDays: [1, 3],
    capacity: "open",
    verified: true,
  },
  {
    id: "ws-14",
    nameFa: "خمکاری CNC لوله و پروفیل فتح شادآباد",
    zoneId: "shadabad",
    addressFa: "غرب تهران، بزرگراه فتح، محدوده بازار آهن شادآباد",
    ownerNameFa: "کارگاه تخصصی خم و نورد فتح",
    phone: "۰۲۱-۶۶۸۰۴۱۲۰",
    aboutFa: "خمکاری CNC لوله و پروفیل با دستگاه‌های چندمحور، نورد قوسی و برش لیزر روتاری لوله برای سازه‌های صنعتی، مبلمان فلزی و قطعات خودرو.",
    methods: ["tube_bending", "sheet_metal"],
    machines: [
      { nameFa: "لوله‌خم‌کن CNC چندمحور", specFa: "قطر ۱۰ تا ۸۹ میل با مندرل بدون چروک" },
      { nameFa: "نورد قوسی پروفیل و لوله", specFa: "استیل، آهن و آلومینیوم" },
    ],
    materialsFa: ["لوله استیل", "لوله آهنی", "لوله آلومینیوم", "پروفیل فلزی"],
    minMoq: 1,
    leadTimeDays: [2, 6],
    capacity: "normal",
    verified: true,
  },

  // 8. Khavaran (Tehran Southeast)
  {
    id: "ws-15",
    nameFa: "دایکست و ریخته‌گری خاوران",
    zoneId: "khavaran",
    addressFa: "شهرک صنعتی خاوران، بلوار اصلی، سایت ریخته‌گری و فلزات رنگی",
    ownerNameFa: "واحد تولید ریخته‌گری خاوران",
    phone: "۰۲۱-۳۳۸۵۴۱۲۰",
    aboutFa: "ریخته‌گری تحت فشار (دایکست) آلومینیوم و زاماک برای تولید تیراژ پوسته‌ها، هیت‌سینک‌ها و قطعات خودرویی و صنعتی.",
    methods: ["casting"],
    machines: [
      { nameFa: "دایکست محفظه سرد ۴۰۰ تن", specFa: "ریخته‌گری دقیق آلومینیوم" },
      { nameFa: "دایکست محفظه گرم زاماک", specFa: "تولید تیراژ یراق‌آلات و قطعات کوچک" },
    ],
    materialsFa: ["آلومینیوم دایکست", "زاماک"],
    minMoq: 300,
    leadTimeDays: [10, 20],
    capacity: "normal",
    verified: false,
  },
  {
    id: "ws-16",
    nameFa: "رنگ پودری الکترواستاتیک خاوران",
    zoneId: "khavaran",
    addressFa: "شهرک صنعتی خاوران، جاده خاوران، محدوده خاورشهر",
    ownerNameFa: "واحد پوشش سطح خاوران",
    phone: "۰۲۱-۳۳۸۵۷۹۰۰",
    aboutFa: "خط رنگ پودری الکترواستاتیک کوره‌ای (ساده، چکشی، چرمی، مات و براق) با شستشو و فسفاته برای باکس‌های فلزی و قطعات آلومینیومی.",
    methods: ["surface_finishing"],
    machines: [
      { nameFa: "کوره رنگ پودری الکترواستاتیک ۶ متری", specFa: "رنگ‌های RAL صنعتی و ضدخش" },
      { nameFa: "خط شستشو و چربی‌گیری", specFa: "چسبندگی بالا روی آهن و آلومینیوم" },
    ],
    materialsFa: ["آهن", "آلومینیوم", "گالوانیزه"],
    minMoq: 5,
    leadTimeDays: [2, 4],
    capacity: "open",
    verified: false,
  },

  // 9. Simindasht / Karaj (Alborz)
  {
    id: "ws-17",
    nameFa: "پوشش سطح و هاردآنودایز گاسکو (GAASCO)",
    zoneId: "karaj",
    addressFa: "البرز، کرج، شهرک صنعتی سیمین‌دشت، خیابان صنعت",
    ownerNameFa: "واحد مهندسی سطح گاسکو",
    phone: "۰۲۶-۳۶۶۷۴۲۱۰",
    websiteUrl: "https://gaasco.com",
    aboutFa: "خدمات تخصصی هارد آنودایزینگ، پوشش‌های صنعتی قطعات ریخته‌گری دایکست و هیت‌سینک‌های آلومینیومی در استان البرز.",
    methods: ["surface_finishing"],
    machines: [
      { nameFa: "خط هارد آنودایز صنعتی", specFa: "مقاومت سایشی بالا • هیت‌سینک و قطعات CNC" },
      { nameFa: "خط پوشش‌دهی و کنترل ضخامت", specFa: "کنترل کیفیت میکرونی" },
    ],
    materialsFa: ["آلومینیوم", "آلیاژهای دایکست آلومینیوم"],
    minMoq: 10,
    leadTimeDays: [3, 6],
    capacity: "normal",
    verified: true,
  },
  {
    id: "ws-18",
    nameFa: "پرینت سه‌بعدی پارسیان البرز",
    zoneId: "karaj",
    addressFa: "البرز، کرج، محور سیمین‌دشت و فردیس",
    ownerNameFa: "تیم نمونه‌سازی پارسیان سه‌بعدی",
    phone: "۰۲۶-۳۴۴۸۹۱۰۰",
    websiteUrl: "https://parsian3d.com",
    aboutFa: "نمونه‌سازی سریع صنعتی و پرینت سه‌بعدی SLA و FDM با رزین‌های مهندسی و فیلامنت‌های مقاوم برای قطعات مکانیکی در کرج و تهران.",
    methods: ["3d_printing"],
    machines: [
      { nameFa: "پرینتر SLA صنعتی", specFa: "رزین دقیق برای قطعات ظریف و قالب اولیه" },
      { nameFa: "پرینتر FDM مهندسی", specFa: "ABS، نایلون و PETG" },
    ],
    materialsFa: ["رزین", "PLA", "PETG", "ABS", "نایلون"],
    minMoq: 1,
    leadTimeDays: [2, 4],
    capacity: "open",
    verified: true,
  },

  // 10. Eshtehard (Alborz)
  {
    id: "ws-19",
    nameFa: "شرکت رایمون لیزر اشتهارد",
    zoneId: "eshtehard",
    addressFa: "شهرک صنعتی اشتهارد، بلوار میرداماد، خیابان حسابی غربی",
    ownerNameFa: "واحد مهندسی رایمون لیزر",
    phone: "۰۲۶-۳۷۷۷۴۸۲۰",
    aboutFa: "برش لیزر فایبر ورق، خمکاری CNC پرس برک و خدمات فلزکاری صنعتی برای کارخانجات و سفارشات تیراژ در شهرک صنعتی اشتهارد.",
    methods: ["laser_cutting", "sheet_metal"],
    machines: [
      { nameFa: "لیزر فایبر صنعتی", specFa: "برش دقیق ورق آهن، استیل و آلومینیوم" },
      { nameFa: "پرس برک CNC", specFa: "خمکاری تیراژ بالا" },
    ],
    materialsFa: ["آهن", "استیل", "آلومینیوم", "گالوانیزه"],
    minMoq: 5,
    leadTimeDays: [3, 7],
    capacity: "open",
    verified: true,
  },
  {
    id: "ws-20",
    nameFa: "پلیمر و تزریق اشتهارد (فاز ۲)",
    zoneId: "eshtehard",
    addressFa: "شهرک صنعتی اشتهارد، فاز ۲، خیابان ملاصدرا",
    ownerNameFa: "واحد تولید قطعات پلیمری",
    phone: "۰۲۶-۳۷۷۷۶۳۱۰",
    aboutFa: "تزریق پلاستیک اجرتی و تولید انبوه قطعات پلیمری خودرویی، صنعتی و لوازم خانگی با دستگاه‌های ۱۰۰ تا ۴۵۰ تن.",
    methods: ["injection_molding"],
    machines: [
      { nameFa: "تزریق پلاستیک ۱۰۰ تا ۴۵۰ تن", specFa: "تولید تیراژ ۲۴ ساعته" },
    ],
    materialsFa: ["ABS", "PP", "PE", "نایلون", "پلی‌کربنات"],
    minMoq: 1000,
    leadTimeDays: [7, 14],
    capacity: "normal",
    verified: false,
  },

  // 11. Jey (Isfahan)
  {
    id: "ws-21",
    nameFa: "ماهان لیزر اصفهان",
    zoneId: "isfahan",
    addressFa: "اصفهان، شهرک صنعتی جی، محور صنایع فلزی",
    ownerNameFa: "واحد فنی ماهان لیزر",
    phone: "۰۳۱-۳۵۷۲۴۱۰۰",
    websiteUrl: "https://mahanlaser.com",
    aboutFa: "برش لیزر فلزات ضخیم و نازک، برش لیزر روتاری لوله و پروفیل و خمکاری CNC ورق در اصفهان.",
    methods: ["laser_cutting", "sheet_metal", "tube_bending"],
    machines: [
      { nameFa: "لیزر فایبر ورق و لوله", specFa: "برش ورق و مقاطع فلزی سنگین" },
      { nameFa: "پرس برک و نورد CNC", specFa: "ساخت باکس و استراکچر صنعتی" },
    ],
    materialsFa: ["آهن", "استیل", "آلومینیوم", "لوله و پروفیل"],
    minMoq: 1,
    leadTimeDays: [2, 6],
    capacity: "open",
    verified: true,
  },
  {
    id: "ws-22",
    nameFa: "پارت آیتک اصفهان (پرینت سه‌بعدی و مهندسی معکوس)",
    zoneId: "isfahan",
    addressFa: "اصفهان، محور شرقی و خدمات صنعتی شهرک جی",
    ownerNameFa: "تیم مهندسی پارت آیتک",
    phone: "۰۳۱-۳۶۶۸۴۲۱۰",
    websiteUrl: "https://pi3d.ir",
    aboutFa: "خدمات پرینت سه‌بعدی صنعتی (SLA و FDM)، اسکن سه‌بعدی و مهندسی معکوس قطعات صنعتی در اصفهان.",
    methods: ["3d_printing"],
    machines: [
      { nameFa: "پرینتر SLA رزینی صنعتی", specFa: "قطعات ظریف و دقیق" },
      { nameFa: "اسکنر سه‌بعدی و پرینتر FDM", specFa: "مهندسی معکوس و نمونه‌سازی" },
    ],
    materialsFa: ["رزین مهندسی", "ABS", "PETG", "PLA"],
    minMoq: 1,
    leadTimeDays: [2, 4],
    capacity: "open",
    verified: true,
  },

  // 12. Morchekhort (Isfahan)
  {
    id: "ws-23",
    nameFa: "ریخته‌گری و خودروسازی آریاذوب",
    zoneId: "morchekhort",
    addressFa: "اصفهان، شهرک صنعتی مورچه‌خورت، فاز ریخته‌گری",
    ownerNameFa: "واحد مهندسی آریاذوب",
    phone: "۰۳۱-۴۵۶۴۳۲۰۰",
    aboutFa: "ریخته‌گری قطعات چدنی (خاکستری و نشکن) برای ماشین‌سازی و قطعات خودرو با کوره‌های القایی و خطوط قالب‌گیری ماسه‌ای.",
    methods: ["casting", "cnc_machining"],
    machines: [
      { nameFa: "کوره القایی و خط قالب‌گیری ماسه‌ای", specFa: "ریخته‌گری چدن خاکستری و داکتیل" },
      { nameFa: "ماشین‌کاری CNC تکمیلی", specFa: "پرداخت نهایی قطعات ریختگی" },
    ],
    materialsFa: ["چدن خاکستری", "چدن نشکن", "فولاد"],
    minMoq: 20,
    leadTimeDays: [10, 21],
    capacity: "normal",
    verified: true,
  },
  {
    id: "ws-24",
    nameFa: "شرکت قالب‌سازی اصفهان (بسی)",
    zoneId: "morchekhort",
    addressFa: "اصفهان، شهرک صنعتی مورچه‌خورت، فاز ۱",
    ownerNameFa: "واحد مهندسی قالب‌سازی بسی",
    phone: "۰۳۱-۴۵۶۴۲۸۱۰",
    aboutFa: "طراحی و ساخت قالب‌های صنعتی، فورجینگ، پرسکاری و ماشین‌کاری سنگین CNC در شهرک صنعتی مورچه‌خورت.",
    methods: ["wire_edm_mold", "cnc_machining"],
    machines: [
      { nameFa: "فرز CNC سنگین و بورینگ", specFa: "ماشین‌کاری قالب‌های بزرگ صنعتی" },
      { nameFa: "وایرکات و اسپارک صنعتی", specFa: "قالب فورج و سنبه و ماتریس" },
    ],
    materialsFa: ["فولاد ابزار", "فولاد آلیاژی", "آلومینیوم"],
    minMoq: 1,
    leadTimeDays: [14, 30],
    capacity: "busy",
    verified: true,
  },

  // 13. Shahid Salimi (Tabriz)
  {
    id: "ws-25",
    nameFa: "گروه صنعتی اقدم تبریز",
    zoneId: "tabriz",
    addressFa: "تبریز، شهرک صنعتی شهید سلیمی، فاز قطعه‌سازی",
    ownerNameFa: "واحد مهندسی گروه صنعتی اقدم",
    phone: "۰۴۱-۳۴۳۲۸۴۰۰",
    aboutFa: "قالب‌سازی صنعتی، ساخت قطعات دقیق و خدمات ماشین‌کاری CNC چهارمحور در شهرک صنعتی شهید سلیمی تبریز.",
    methods: ["cnc_machining", "wire_edm_mold"],
    machines: [
      { nameFa: "فرز CNC ۴ محور", specFa: "قطعات دقیق صنعتی و خودرویی" },
      { nameFa: "اسپارک و قالب‌سازی", specFa: "قالب‌های فلزی و پلیمری" },
    ],
    materialsFa: ["فولاد", "آلومینیوم", "استیل"],
    minMoq: 5,
    leadTimeDays: [7, 16],
    capacity: "normal",
    verified: true,
  },
  {
    id: "ws-26",
    nameFa: "ریخته‌گری سهند آذرین تبریز",
    zoneId: "tabriz",
    addressFa: "تبریز، شهرک صنعتی شهید سلیمی، بلوار صنعت",
    ownerNameFa: "واحد فنی سهند آذرین",
    phone: "۰۴۱-۳۴۳۲۶۱۲۰",
    aboutFa: "ریخته‌گری تخصصی چدن خاکستری و نشکن، تولید دیسک ترمز، پوسته گیربکس و قطعات ماشین‌آلات سنگین.",
    methods: ["casting"],
    machines: [
      { nameFa: "خط ریخته‌گری چدن با کوره القایی", specFa: "تولید تیراژ قطعات خودرویی و صنعتی" },
    ],
    materialsFa: ["چدن خاکستری", "چدن نشکن"],
    minMoq: 50,
    leadTimeDays: [12, 24],
    capacity: "normal",
    verified: true,
  },

  // 14. Tous (Mashhad)
  {
    id: "ws-27",
    nameFa: "شرکت مهندسی فرافن توس مشهد",
    zoneId: "tous",
    addressFa: "مشهد، شهرک صنعتی توس، فاز ۲، بلوار تلاش",
    ownerNameFa: "واحد مهندسی فرافن توس",
    phone: "۰۵۱-۳۵۴۱۳۸۰۰",
    aboutFa: "طراحی و ساخت انواع قالب‌های صنعتی (پلیمری، دایکست، پروگرسیو و فلزی) و خدمات ماشین‌کاری دقیق CNC در مشهد.",
    methods: ["wire_edm_mold", "cnc_machining", "injection_molding"],
    machines: [
      { nameFa: "فرز CNC و وایرکات دقیق", specFa: "قالب‌های پروگرسیو و تزریق پلاستیک" },
      { nameFa: "تزریق پلاستیک صنعتی", specFa: "تست و تولید قطعات پلیمری" },
    ],
    materialsFa: ["فولاد ابزار", "آلومینیوم", "ABS", "PP"],
    minMoq: 1,
    leadTimeDays: [10, 25],
    capacity: "normal",
    verified: true,
  },

  // 15. Shiraz Industrial Estate (Fars)
  {
    id: "ws-28",
    nameFa: "مجموعه صنعتی آیین صنعت فارس",
    zoneId: "shiraz",
    addressFa: "شیراز، شهرک صنعتی بزرگ شیراز، بلوار دانشجو",
    ownerNameFa: "واحد فنی آیین صنعت فارس",
    phone: "۰۷۱-۳۷۷۴۵۲۰۰",
    aboutFa: "خدمات قالب‌سازی، فرزکاری CNC سه و چهارمحور همزمان، تراش و سری‌تراشی CNC در شهرک صنعتی بزرگ شیراز.",
    methods: ["cnc_machining", "wire_edm_mold"],
    machines: [
      { nameFa: "فرز CNC ۳ و ۴ محور همزمان", specFa: "ماشین‌کاری قطعات دقیق صنعتی" },
      { nameFa: "تراش و سری‌تراشی CNC", specFa: "تولید تیراژ قطعات فلزی" },
    ],
    materialsFa: ["آلومینیوم", "فولاد", "استیل", "برنج"],
    minMoq: 1,
    leadTimeDays: [5, 14],
    capacity: "open",
    verified: true,
  },
];

/** City group label derived from the zone (e.g. «تهران (جنوب)» -> «تهران»). */
export function cityGroupOf(zoneId: string): string {
  const zone = INDUSTRIAL_ZONES.find((z) => z.id === zoneId);
  if (!zone) return "سایر";
  return zone.cityFa.split(/[\s(/]/)[0] || zone.cityFa;
}
