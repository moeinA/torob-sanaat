import { normalizePersianText, type MethodId } from "@/lib/taxonomy";

export interface Mentor {
  id: string;
  nameFa: string;
  initialsFa: string;
  avatarUrl: string;
  titleFa: string;
  yearsExperience: number;
  specialties: MethodId[];
  topicsFa: string[];
  consultationFeeToman: number;
  sessionDurationMin: number;
  formatsFa: string[];
  bioFa: string;
  cityFa: string;
}

export const DEMO_MENTORS: Mentor[] = [
  {
    id: "m-01",
    nameFa: "مهندس فرهاد رضایی",
    initialsFa: "فر",
    avatarUrl: "/images/mentors/m-01.jpg",
    titleFa: "متخصص DFM و ماشین‌کاری CNC دقیق",
    yearsExperience: 12,
    specialties: ["cnc_machining", "surface_finishing"],
    topicsFa: ["بازبینی نقشه CNC", "انتخاب آلیاژ آلومینیوم و استیل", "آب‌بندی و آنودایز"],
    consultationFeeToman: 1200000,
    sessionDurationMin: 45,
    formatsFa: ["جلسه آنلاین", "بررسی فایل STEP"],
    bioFa: "کمک به کاهش هزینه ماشین‌کاری، اصلاح تلرانس‌های غیرضروری و انتخاب کارگاه دقیق در شمس‌آباد و کرج.",
    cityFa: "تهران",
  },
  {
    id: "m-02",
    nameFa: "مهندس سپیده کریمی",
    initialsFa: "سک",
    avatarUrl: "/images/mentors/m-02.jpg",
    titleFa: "طراح قالب تزریق پلاستیک و تولید تیراژ",
    yearsExperience: 14,
    specialties: ["injection_molding", "wire_edm_mold"],
    topicsFa: ["طراحی قالب تزریق", "برآورد هزینه قالب و تیراژ", "انتخاب پلیمر ABS/PC"],
    consultationFeeToman: 1500000,
    sessionDurationMin: 60,
    formatsFa: ["جلسه آنلاین", "بررسی نقشه قالب"],
    bioFa: "مشاوره پیش از سرمایه‌گذاری روی قالب؛ بررسی اینکه آیا پروژه واقعاً به تزریق نیاز دارد یا روش کم‌هزینه‌تر بهتر است.",
    cityFa: "تهران",
  },
  {
    id: "m-03",
    nameFa: "استاد مجید حسینی",
    initialsFa: "مح",
    avatarUrl: "/images/mentors/m-03.jpg",
    titleFa: "مشاور ورق‌کاری، برش لیزر و شاسی صنعتی",
    yearsExperience: 18,
    specialties: ["laser_cutting", "sheet_metal"],
    topicsFa: ["طراحی باکس و شاسی فلزی", "انتخاب ضخامت ورق و خم", "کاهش پرت برش لیزر"],
    consultationFeeToman: 950000,
    sessionDurationMin: 45,
    formatsFa: ["جلسه آنلاین", "تماس تلفنی"],
    bioFa: "تبدیل طرح‌های پیچیده فلزی به قطعات ساده و قابل ساخت با برش لیزر و پرس برک در شادآباد و عباس‌آباد.",
    cityFa: "تهران",
  },
  {
    id: "m-04",
    nameFa: "مهندس امیرحسین شریفی",
    initialsFa: "اش",
    avatarUrl: "/images/mentors/m-04.jpg",
    titleFa: "مهندس مکاترونیک و تبدیل ایده به محصول",
    yearsExperience: 10,
    specialties: ["3d_printing", "cnc_machining", "sheet_metal"],
    topicsFa: ["تفکیک زیرسیستم‌های دستگاه", "نقشه‌راه MVP سخت‌افزاری", "برآورد بودجه نمونه‌سازی"],
    consultationFeeToman: 1350000,
    sessionDurationMin: 60,
    formatsFa: ["جلسه آنلاین", "جلسه حضوری"],
    bioFa: "مناسب ایده‌های اولیه و ساخت دستگاه‌های اختصاصی؛ شفاف‌سازی مراحل مهندسی پیش از مراجعه به کارگاه‌ها.",
    cityFa: "کرج / تهران",
  },
  {
    id: "m-05",
    nameFa: "مهندس بهنام کاظمی",
    initialsFa: "بک",
    avatarUrl: "/images/mentors/m-05.jpg",
    titleFa: "متخصص متالورژی، ریخته‌گری دایکست و پوشش سطح",
    yearsExperience: 15,
    specialties: ["casting", "surface_finishing"],
    topicsFa: ["ریخته‌گری دایکست و ماسه‌ای", "آنودایز سخت و آبکاری", "انتخاب عملیات حرارتی"],
    consultationFeeToman: 1100000,
    sessionDurationMin: 45,
    formatsFa: ["جلسه آنلاین", "بررسی نمونه"],
    bioFa: "انتخاب روش بهینه بین ریخته‌گری و ماشین‌کاری و تضمین کیفیت پوشش نهایی قطعات صنعتی.",
    cityFa: "اصفهان",
  },
  {
    id: "m-06",
    nameFa: "مهندس مریم نوری",
    initialsFa: "من",
    avatarUrl: "/images/mentors/m-06.jpg",
    titleFa: "مشاور نمونه‌سازی سریع و تولید کم‌تیراژ",
    yearsExperience: 9,
    specialties: ["3d_printing", "injection_molding"],
    topicsFa: ["انتخاب بین SLA، SLS و FDM", "گذار از نمونه به تیراژ ۵۰ تا ۵۰۰", "آماده‌سازی فایل STL"],
    consultationFeeToman: 850000,
    sessionDurationMin: 45,
    formatsFa: ["جلسه آنلاین", "بررسی فایل سه‌بعدی"],
    bioFa: "همراهی با استارتاپ‌ها و طراحان محصول برای ساخت سریع نمونه اولیه بدون هزینه‌های سنگین قالب‌سازی.",
    cityFa: "تهران",
  },
];

export interface IdeaStep {
  titleFa: string;
  reasonFa: string;
  methodId: MethodId;
}

export interface IdeaGuidance {
  mode: "concrete" | "vague";
  summaryFa: string;
  steps: IdeaStep[];
  checklistFa: string[];
  clarifyingQuestionsFa: string[];
  recommendedMethods: MethodId[];
  recommendedMentorIds: string[];
}

export function analyzeManufacturingIdea(rawInput: string): IdeaGuidance {
  const q = normalizePersianText(rawInput);

  // Detect vague / whole-machine / product-level ideas that need engineering scoping first
  const isWholeMachine =
    /دستگاه|ماشین|ربات|خط تولید|اتوماتیک|بسته‌بندی|بسته بندی|تولید محصول|یه وسیله/.test(q) &&
    !/فقط|تراش|برش لیزر|قالب تزریق|آنودایز/.test(q);

  const hasAluminum = /آلومینیوم|المینیوم|الومینیوم/.test(q);
  const hasSteel = /استیل|فولاد|آهن|اهن|ورق|براکت|شاسی/.test(q);
  const hasPlastic = /پلاستیک|پلیمر|abs|نایلون|رزین|پلی کربنات/.test(q);
  const hasEnclosure = /قاب|باکس|محفظه|هوزینگ|بدنه/.test(q);
  const hasWaterproof = /ضدآب|ضد اب|ضد آب|ip65|ip67|آب‌بندی|اب بندی/.test(q);
  const hasPrototype = /نمونه|پروتوتایپ|پرینت|تکی|۱ عدد|یک عدد/.test(q);
  const hasHighVolume = /هزار|۱۰۰۰|۲۰۰۰|۵۰۰۰|تیراژ بالا|انبوه|قالب/.test(q);

  if (isWholeMachine) {
    return {
      mode: "vague",
      summaryFa:
        "این ایده در سطح «یک دستگاه کامل» است و هنوز برای انتخاب یک روش ساخت یا کارگاه مشخص، جزئیات فنی کافی ندارد. به‌جای پیشنهاد غیرواقعی، زیرسیستم‌های اصلی و سوالات کلیدی را مشخص کردیم تا قبل از هزینه ساخت، با یک منتور مسیر دقیق را ببندید.",
      steps: [
        {
          titleFa: "بدنه و شاسی دستگاه (ورق‌کاری و برش لیزر)",
          reasonFa: "مناسب ساخت اسکلت و کاور خارجی در تیراژ پایین بدون هزینه قالب.",
          methodId: "sheet_metal",
        },
        {
          titleFa: "قطعات مکانیکی دقیق و محورها (فرز و تراش CNC)",
          reasonFa: "برای قطعات متحرک، یاتاقان‌خور و اتصالاتی که دقت بالا می‌خواهند.",
          methodId: "cnc_machining",
        },
        {
          titleFa: "قطعات نمونه‌سازی و تست اولیه (پرینت سه‌بعدی)",
          reasonFa: "تست سریع چیدمان و ارگونومی قبل از سفارش ساخت فلزی.",
          methodId: "3d_printing",
        },
      ],
      checklistFa: [
        "ابعاد تقریبی محصول، ظرفیت تولید در ساعت و بودجه هدف نمونه اولیه را مشخص کنید.",
        "قطعات استاندارد بازاری (موتور، بلبرینگ، سنسور) را از قطعات سفارشی جدا کنید.",
        "پیش از مراجعه به کارگاه، یک نقشه سه‌بعدی (STEP) و لیست قطعات (BOM) آماده کنید.",
      ],
      clarifyingQuestionsFa: [
        "هدف فعلی ساخت ۱ نمونه اولیه برای تست است یا تولید تیراژ؟",
        "آیا طراحی مکانیکی یا فایل سه‌بعدی اولیه دارید یا از صفر شروع می‌کنید؟",
        "محدوده بودجه تقریبی و زمان تحویل مدنظرتان چقدر است؟",
      ],
      recommendedMethods: ["sheet_metal", "cnc_machining", "3d_printing"],
      recommendedMentorIds: ["m-04", "m-03", "m-01"],
    };
  }

  const steps: IdeaStep[] = [];
  const checklist: string[] = [];

  if (hasHighVolume && hasPlastic) {
    steps.push(
      {
        titleFa: "ساخت قالب تزریق پلاستیک (وایرکات و قالب‌سازی)",
        reasonFa: "برای تیراژ بالا، قالب فولادی هزینه هر قطعه را به‌شدت کاهش می‌دهد.",
        methodId: "wire_edm_mold",
      },
      {
        titleFa: "تولید تیراژ با تزریق پلاستیک",
        reasonFa: "تکرارپذیری بالا و سطح تمیز برای تولید صدها تا هزاران قطعه.",
        methodId: "injection_molding",
      }
    );
    checklist.push(
      "قبل از ساخت قالب، حتماً یک نمونه با پرینت سه‌بعدی SLA یا FDM تست کنید.",
      "زاویه خروج (Draft Angle) و ضخامت یکنواخت دیواره را با طراح قالب چک کنید."
    );
  } else if (hasEnclosure && (hasAluminum || hasWaterproof)) {
    steps.push(
      {
        titleFa: "ماشین‌کاری بدنه (فرز CNC)",
        reasonFa: "برای تیراژ کم تا متوسط (مثلاً ۱۰ تا ۲۰۰ عدد)، CNC دقیق‌تر و به‌صرفه‌تر از ساخت قالب دایکست است.",
        methodId: "cnc_machining",
      },
      {
        titleFa: "پوشش سطح و مقاومت محیطی (آنودایز آلومینیوم)",
        reasonFa: "افزایش مقاومت در برابر خوردگی، خط‌وخش و ظاهر حرفه‌ای صنعتی.",
        methodId: "surface_finishing",
      }
    );
    checklist.push(
      "برای آب‌بندی (IP65)، شیار اورینگ (O-Ring Groove) را در نقشه CNC لحاظ کنید.",
      "از گوشه‌های داخلی ۹۰ درجه تیز پرهیز کنید تا هزینه فرزکاری بالا نرود."
    );
  } else if (hasSteel && !hasPrototype) {
    steps.push(
      {
        titleFa: "برش دقیق ورق (برش لیزر فایبر)",
        reasonFa: "سرعت بالا و لبه تمیز برای ورق‌های آهن، استیل و گالوانیزه.",
        methodId: "laser_cutting",
      },
      {
        titleFa: "شکل‌دهی و خمکاری (ورق‌کاری و پرس برک CNC)",
        reasonFa: "خم دقیق، جوش آرگون و آماده‌سازی برای مونتاژ نهایی.",
        methodId: "sheet_metal",
      }
    );
    checklist.push(
      "فایل برش را با فرمت DXF و مقیاس ۱:۱ آماده کنید.",
      "شعاع خم مجاز بر اساس ضخامت ورق را با کارگاه هماهنگ کنید."
    );
  } else if (hasPrototype || hasPlastic) {
    steps.push({
      titleFa: "نمونه‌سازی سریع (پرینت سه‌بعدی صنعتی SLA / SLS)",
      reasonFa: "سریع‌ترین و کم‌هزینه‌ترین مسیر برای تست فرم، ابعاد و مونتاژ بدون هزینه قالب.",
      methodId: "3d_printing",
    });
    checklist.push(
      "حداقل ضخامت دیواره‌ها (معمولاً ۱.۵ تا ۲ میلی‌متر) را قبل از ارسال فایل STL بررسی کنید.",
      "اگر قطعه تحت تنش یا حرارت است، متریال مهندسی (نایلون SLS یا رزین Tough) انتخاب کنید."
    );
  } else {
    // General concrete fallback
    steps.push(
      {
        titleFa: "نمونه اولیه و تست طرح (پرینت سه‌بعدی صنعتی)",
        reasonFa: "اعتبارسنجی سریع ابعاد و عملکرد پیش از ورود به ساخت فلزی یا قالب.",
        methodId: "3d_printing",
      },
      {
        titleFa: "ساخت قطعه نهایی (فرز و تراش CNC)",
        reasonFa: "مناسب قطعات دقیق فلزی و پلیمری در تیراژ تکی تا متوسط.",
        methodId: "cnc_machining",
      }
    );
    checklist.push(
      "تیراژ دقیق، جنس قطعه و حساسیت ابعادی (تلرانس) را مشخص کنید تا استعلام قیمت دقیق‌تر شود.",
      "اگر نقشه مهندسی ندارید، یک جلسه کوتاه با منتور می‌تواند از هزینه‌های اشتباه جلوگیری کند."
    );
  }

  const recommendedMethods = steps.map((s) => s.methodId);
  const recommendedMentorIds = DEMO_MENTORS.filter((m) =>
    m.specialties.some((sp) => recommendedMethods.includes(sp))
  )
    .slice(0, 3)
    .map((m) => m.id);

  return {
    mode: "concrete",
    summaryFa:
      "بر اساس توضیح شما، این مسیر ساخت بهینه‌ترین تعادل بین هزینه، زمان و کیفیت است. می‌توانید مستقیم کارگاه‌های هر مرحله را ببینید یا قبل از سفارش با منتورهای پیشنهادی زیر مشورت کنید.",
    steps,
    checklistFa: checklist,
    clarifyingQuestionsFa: [],
    recommendedMethods,
    recommendedMentorIds,
  };
}

export function formatToman(amount: number): string {
  return amount.toLocaleString("fa-IR");
}
