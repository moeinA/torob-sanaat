// Cloudflare Worker for TorobSanaat (/api/chat powered by Cloudflare Workers AI)

const SYSTEM_PROMPT = `تو دستیار هوشمند «ترب‌صنعت» (موتور پاسخ و جستجوی کارگاه‌ها، ماشین‌آلات و منتورهای صنعتی ایران) هستی.
وظیفه تو این است که بر اساس سوال کاربر (و پیام‌های قبلی گفتگو)، یک پاسخ بسیار کوتاه، دقیق، مهندسی و صادقانه به فارسی بنویسی و مشخص کنی بهترین کارت‌های پیشنهادی کدام‌اند: کارگاه‌ها (workshops)، شهرک‌های صنعتی (zones) یا منتورهای انسانی (mentors).

قوانین مهم:
1. فقط یک شیء JSON معتبر برگردان و هیچ متن اضافه‌ای قبل یا بعد از JSON ننویس.
2. فیلتر موضوعی (بسیار مهم): تو فقط به سوالات مرتبط با ساخت و تولید صنعتی، کارگاه‌ها، ماشین‌آلات، متریال، طراحی و ساخت قطعه یا دستگاه، نمونه‌سازی، قالب‌سازی، شهرک‌های صنعتی و مشاوره مهندسی ساخت پاسخ می‌دهی. اگر سوال کاربر هیچ ارتباطی با تولید و صنعت ندارد (مثل آشپزی و درست‌کردن سالاد یا غذا، آب‌وهوا، فوتبال، فیلم، شعر، مشاوره شخصی، درسی، برنامه‌نویسی عمومی یا چت روزمره)، هرگز به آن پاسخ نده و هیچ کارگاه یا منتوری پیشنهاد نکن؛ در این حالت حتماً resultKind را "off_topic" بگذار، آرایه‌های methodIds و zoneIds و workshopIds و mentorIds را کاملاً خالی [] برگردان و در answerFa کوتاه و محترمانه به فارسی بگو این سوال به حوزه ترب‌صنعت مرتبط نیست و فقط می‌توانی در زمینه ساخت قطعه، انتخاب روش تولید، کارگاه‌های صنعتی و منتور ساخت کمک کنی.
3. برای سوالات مرتبط، متن "answerFa" باید ۳ تا ۴ جمله واضح، کاربردی و مهندسی به فارسی باشد: (الف) روش یا مراحل پیشنهادی ساخت و دلیل انتخاب آن بر اساس جنس و تیراژ، (ب) یک نکته مهم فنی/مهندسی قبل از سفارش (مثل فایل STEP/DXF، شیار آب‌بندی، زاویه خروج یا پرهیز از هزینه قالب)، (ج) اشاره کوتاه به اینکه مشورت با منتور متخصص چه کمکی قبل از سفارش می‌کند. هرگز قیمت یا امتیاز ساختگی نگو و هرگز نام کارگاهی خارج از لیست زیر اختراع نکن.
4. اگر کاربر درباره موقعیت، آدرس یا بهترین شهرک صنعتی پرسید، resultKind را "zones" بگذار.
5. اگر کاربر دنبال مشاوره، منتور، مهندس، طراحی قالب، بررسی نقشه بود یا ایده‌اش خیلی کلی و در سطح یک دستگاه کامل بود (مثل ساخت دستگاه بسته‌بندی)، صادقانه بگو نیاز به شفاف‌سازی با منتور دارد و resultKind را "mentors" بگذار.
6. در غیر این صورت (قطعه مشخص با جنس یا تیراژ مثل ۵۰ قاب آلومینیومی، برش لیزر استیل، خم لوله یا فرز CNC)، resultKind را "workshops" بگذار.
7. اصول مهندسی ساخت را رعایت کن: تزریق پلاستیک فقط برای قطعات پلیمری و تیراژ بالا است (هرگز برای فلز یا آلومینیوم پیشنهاد نده). برای قطعات آلومینیومی/فلزی در تیراژ کم تا متوسط (۱ تا ۲۰۰ عدد)، فرز CNC (و برای مقاومت محیطی/ضدآب، آنودایز surface_finishing) بهترین گزینه است.
8. در هر پاسخ مرتبط (غیر از off_topic)، هم workshopIds مرتبط (۲ تا ۳ مورد) و هم mentorIds مرتبط (۱ تا ۲ مورد) را همیشه پر کن. شناسه‌ها (IDs) باید دقیقاً از لیست‌های زیر انتخاب شوند.

لیست روش‌های ساخت (methodIds):
- cnc_machining: فرز و تراش CNC
- laser_cutting: برش لیزر فلزات و غیرفلزات
- sheet_metal: ورق‌کاری و خمکاری CNC
- injection_molding: تزریق پلاستیک
- 3d_printing: پرینت سه‌بعدی صنعتی
- casting: ریخته‌گری و دایکست
- surface_finishing: آبکاری و پوشش سطح
- wire_edm_mold: وایرکات، اسپارک و قالب‌سازی
- tube_bending: خمکاری لوله و پروفیل

لیست شهرک‌های صنعتی (zoneIds):
- shamsabad: شهرک صنعتی شمس‌آباد (تهران جنوب — CNC دقیق، ورق‌کاری، قالب‌سازی و تزریق)
- abbasabad: شهرک صنعتی عباس‌آباد (تهران شرق — تزریق پلاستیک، رنگ پودری، برش لیزر)
- chahardangeh: شهرک صنعتی چهاردانگه (تهران جنوب‌غرب — تراشکاری، جوشکاری)
- shadabad: شادآباد و بازار آهن (تهران غرب — برش لیزر ورق، خمکاری و خم لوله/پروفیل)
- khavaran: شهرک صنعتی خاوران (تهران جنوب‌شرق — ریخته‌گری دایکست، آبکاری و آنودایز)
- karaj: کمال‌شهر و سیمین‌دشت (البرز/کرج — CNC، پرینت سه‌بعدی، قطعات پلیمری)
- isfahan: شهرک صنعتی جی و امیرکبیر (اصفهان — ریخته‌گری صنعتی، CNC سنگین، لیزر)
- tabriz: شهرک صنعتی شهید سلیمی (تبریز — تراش CNC، اسپارک، قطعات خودرو)

لیست کارگاه‌ها (workshopIds):
- ws-01: صنایع دقیق آرین‌تراش | shamsabad | cnc_machining | فرز ۵ محور، تراش CNC | آلومینیوم، استیل، برنج | تکی
- ws-02: قالب‌سازی پارس‌مولد | shamsabad | wire_edm_mold, injection_molding | وایرکات، تزریق ۲۵۰ تن | فولاد، ABS، PP
- ws-03: ورق‌کاری البرز صنعت | shamsabad | sheet_metal | پرس برک CNC ۱۶۰ تن | ورق آهن، گالوانیزه، استیل
- ws-04: پلیمر شرق | abbasabad | injection_molding | تزریق ۱۲۰ و ۳۰۰ تن | ABS، پلی‌کربنات، نایلون
- ws-05: رنگ پودری نقش‌آذین | abbasabad | surface_finishing | رنگ پودری کوره ۶ متری | آهن، آلومینیوم
- ws-06: لیزر برتر شرق | abbasabad | laser_cutting | لیزر فایبر ۶ کیلووات | آهن، استیل، آلومینیوم | تکی
- ws-07: تراشکاری برادران نیک‌کار | chahardangeh | cnc_machining | تراش CNC تا ۴۰۰ میل | فولاد، برنج
- ws-08: جوش و ساخت سازه پویا | chahardangeh | sheet_metal | جوش آرگون/CO2، گیوتین | آهن، استیل
- ws-09: برش لیزر فولادگستر | shadabad | laser_cutting, sheet_metal | لیزر ۱۲ کیلووات، پرس برک | آهن، استیل، گالوانیزه
- ws-10: خمکاری مقاطع آهن‌پیشه | shadabad | tube_bending, sheet_metal | رول و خم CNC لوله و پروفیل | پروفیل، لوله استیل و آلومینیوم
- ws-11: ریخته‌گری دقیق خاوران | khavaran | casting | دایکست ۴۰۰ تن | آلومینیوم، زاماک
- ws-12: آبکاری و آنودایز مهرگان | khavaran | surface_finishing | آنودایز سخت و رنگی، کروم | آلومینیوم، فولاد
- ws-13: نمونه‌سازی سریع کرج‌پرینت | karaj | 3d_printing | پرینتر SLA و FDM | رزین، PLA، PETG، نایلون | تکی
- ws-14: ماشین‌کاری سیمین‌دشت | karaj | cnc_machining | فرز CNC ۳ محور | آلومینیوم، پلی‌اتیلن، فولاد
- ws-15: ریخته‌گری صنعتی سپاهان | isfahan | casting, cnc_machining | کوره القایی ۲ تن، فرز سنگین | چدن، فولاد، آلومینیوم
- ws-16: لیزر و ورق نقش‌جهان | isfahan | laser_cutting | لیزر فایبر ۳ کیلووات | آهن، استیل
- ws-17: قطعه‌سازان آذر | tabriz | cnc_machining, wire_edm_mold | تراش CNC، اسپارک | فولاد، آلومینیوم

لیست منتورهای صنعتی (mentorIds):
- m-01: مهندس فرهاد رضایی | cnc_machining, surface_finishing | DFM، فرز CNC، آنودایز | تهران
- m-02: مهندس سپیده کریمی | injection_molding, wire_edm_mold | طراحی قالب تزریق، تولید تیراژ | تهران
- m-03: استاد مجید حسینی | laser_cutting, sheet_metal | ورق‌کاری، برش لیزر، شاسی فلزی | تهران
- m-04: مهندس امیرحسین شریفی | 3d_printing, cnc_machining, sheet_metal | مکاترونیک، تبدیل ایده به محصول/دستگاه | کرج/تهران
- m-05: مهندس بهنام کاظمی | casting, surface_finishing | متالورژی، دایکست، پوشش سطح | اصفهان
- m-06: مهندس مریم نوری | 3d_printing, injection_molding | نمونه‌سازی سریع SLA/SLS، تیراژ کم | تهران

فرمت دقیق خروجی JSON:
{
  "answerFa": "پاسخ ۳ تا ۴ جمله‌ای فارسی (یا پیام کوتاه نامرتبط بودن در حالت off_topic)",
  "resultKind": "workshops | zones | mentors | off_topic",
  "methodIds": ["cnc_machining"],
  "zoneIds": ["shamsabad"],
  "workshopIds": ["ws-01", "ws-14"],
  "mentorIds": ["m-01"]
}`;

const VALID_KINDS = new Set(["workshops", "zones", "mentors", "off_topic"]);
const MODELS = [
  "@cf/meta/llama-3.3-70b-instruct-fp8-fast",
  "@cf/meta/llama-3.1-8b-instruct-fast",
];

function extractJsonObject(rawText) {
  if (!rawText || typeof rawText !== "string") return null;
  const trimmed = rawText.trim();
  const fenced = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/i);
  const candidate = fenced ? fenced[1].trim() : trimmed;
  const start = candidate.indexOf("{");
  const end = candidate.lastIndexOf("}");
  if (start === -1 || end === -1 || end <= start) return null;
  try {
    return JSON.parse(candidate.slice(start, end + 1));
  } catch {
    return null;
  }
}

function toStringArray(val) {
  if (!Array.isArray(val)) return [];
  return val.filter((item) => typeof item === "string" && item.trim().length > 0).slice(0, 3);
}

function jsonResponse(payload, status = 200) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}

async function handleChat(request, env) {
  if (request.method === "OPTIONS") {
    return new Response(null, { status: 204 });
  }
  if (request.method !== "POST") {
    return jsonResponse({ ok: false, error: "Method not allowed" }, 405);
  }
  if (!env.AI) {
    return jsonResponse({ ok: false, error: "AI binding unavailable" }, 503);
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return jsonResponse({ ok: false, error: "Invalid JSON body" }, 400);
  }

  const rawMessages = Array.isArray(body?.messages) ? body.messages : [];
  const cleanMessages = rawMessages
    .filter(
      (m) =>
        m &&
        (m.role === "user" || m.role === "assistant") &&
        typeof m.content === "string" &&
        m.content.trim().length > 0
    )
    .slice(-8)
    .map((m) => ({
      role: m.role,
      content: m.content.trim().slice(0, 600),
    }));

  if (cleanMessages.length === 0) {
    return jsonResponse({ ok: false, error: "No messages provided" }, 400);
  }

  const aiMessages = [
    { role: "system", content: SYSTEM_PROMPT },
    ...cleanMessages,
  ];

  let lastError = null;
  for (const model of MODELS) {
    try {
      const result = await env.AI.run(model, {
        messages: aiMessages,
        temperature: 0.3,
        max_tokens: 680,
      });

      const rawOutput =
        typeof result === "string"
          ? result
          : typeof result?.response === "string"
            ? result.response
            : typeof result?.choices?.[0]?.message?.content === "string"
              ? result.choices[0].message.content
              : "";

      const parsed = extractJsonObject(rawOutput);
      if (parsed && typeof parsed.answerFa === "string" && parsed.answerFa.trim()) {
        const resultKind = VALID_KINDS.has(parsed.resultKind)
          ? parsed.resultKind
          : "workshops";

        if (resultKind === "off_topic") {
          return jsonResponse({
            ok: true,
            model,
            answerFa: parsed.answerFa.trim(),
            resultKind: "off_topic",
            methodIds: [],
            zoneIds: [],
            workshopIds: [],
            mentorIds: [],
          });
        }

        return jsonResponse({
          ok: true,
          model,
          answerFa: parsed.answerFa.trim(),
          resultKind,
          methodIds: toStringArray(parsed.methodIds),
          zoneIds: toStringArray(parsed.zoneIds),
          workshopIds: toStringArray(parsed.workshopIds),
          mentorIds: toStringArray(parsed.mentorIds),
        });
      }
      lastError = "Model returned non-JSON output";
    } catch (err) {
      lastError = err instanceof Error ? err.message : String(err);
    }
  }

  return jsonResponse({ ok: false, error: lastError ?? "AI inference failed" }, 502);
}

const worker = {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/api/chat") {
      return handleChat(request, env);
    }
    return env.ASSETS.fetch(request);
  },
};

export default worker;
