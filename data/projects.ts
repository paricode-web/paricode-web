import type { Lang } from "./dictionary";

export type Decision = { title: string; why: string; tradeoff: string };

export type CaseStudy = {
  /** نقش دقیق تو در پروژه */
  role: string;
  /** مسئله چه بود */
  problem: string;
  /** تصمیم‌های فنی: چه کردی، چرا، و چه چیزی را کنار گذاشتی */
  decisions: Decision[];
  /** سخت‌ترین بخش و راه‌حل */
  challenge: { issue: string; fix: string };
  /** نتیجه */
  result: string;
};

export type Metric = { label: Record<Lang, string>; value: string };

export type Project = {
  /** آدرس صفحهٔ case study: /projects/<slug> */
  slug: string;
  title: Record<Lang, string>;
  year: number;
  summary: Record<Lang, string>;
  caseStudy: Record<Lang, CaseStudy>;
  /** عددهای واقعی، با Lighthouse / PageSpeed / bundle analyzer اندازه بگیر */
  metrics?: Metric[];
  stack: string[];
  live?: string;
  repo?: string;
  /** Optional screenshot, e.g. "/projects/sayeh.png" (put it in /public/projects). */
  image?: string;
};

// نکته: هر چیزی که با کار واقعی‌ات نمی‌خواند را تغییر بده یا حذف کن.
// مقادیر داخل [براکت] را با عدد و جزئیات واقعی پر کن؛ عدد ساختگی نگذار.

export const projects: Project[] = [
  {
    slug: "sayeh-art",
    title: { en: "Sayeh Art", fa: "سایه آرت" },
    year: 2026,
    summary: {
      en: "Website for an art brand where the artwork leads and the interface stays out of the way.",
      fa: "وب‌سایت یک برند هنری که در آن اثر هنری اصلی است و رابط کاربری کنار می‌کشد.",
    },
    caseStudy: {
      en: {
        role: "Design-to-code, development and deployment, working from the brand's Figma system.",
        problem:
          "An art brand needs its images to carry the page, but large images are exactly what makes sites slow.",
        decisions: [
          {
            title: "Minimal UI, image-first layout",
            why: "Every extra element competes with the artwork, so the layout uses restrained type and generous space.",
            tradeoff: "Fewer interface effects, in exchange for a calmer page where the work is the focus.",
          },
          {
            title: "Optimized images with next/image",
            why: "Responsive sizes and lazy loading keep large visuals from blocking the first paint.",
            tradeoff: "Needs sensible sizes and aspect ratios defined up front instead of dropping in raw files.",
          },
        ],
        challenge: {
          issue: "Keeping high-quality visuals sharp without hurting load time or causing layout shift.",
          fix: "[Describe what you actually did: fixed aspect ratios, sizes attribute, placeholders, formats.]",
        },
        result: "[One honest sentence: e.g. a fast, stable page that is live and used by the brand.]",
      },
      fa: {
        role: "تبدیل طرح به کد، توسعه و استقرار، بر پایهٔ سیستم برند در Figma.",
        problem:
          "یک برند هنری می‌خواهد تصویرها صفحه را جلو ببرند، ولی تصویر حجیم دقیقاً همان چیزی است که سایت را کند می‌کند.",
        decisions: [
          {
            title: "رابط مینیمال و چیدمان تصویر‌محور",
            why: "هر عنصر اضافه با اثر هنری رقابت می‌کند؛ پس تایپوگرافی کم‌صدا و فضای خالی کافی انتخاب شد.",
            tradeoff: "افکت‌های رابط کمتر شد، در ازای صفحه‌ای آرام‌تر که تمرکز روی اثر است.",
          },
          {
            title: "بهینه‌سازی تصویر با next/image",
            why: "اندازهٔ واکنش‌گرا و lazy loading جلوی بلوکه‌شدن اولین رندر توسط تصویرهای بزرگ را می‌گیرد.",
            tradeoff: "باید اندازه و نسبت تصویر از قبل مشخص شود و نمی‌شود فایل خام را مستقیم گذاشت.",
          },
        ],
        challenge: {
          issue: "حفظ کیفیت تصویرها بدون آسیب به سرعت لود و بدون پرش چیدمان (layout shift).",
          fix: "[آنچه واقعاً انجام دادی را بنویس: نسبت ثابت، sizes، placeholder، فرمت‌ها.]",
        },
        result: "[یک جملهٔ صادقانه: مثلاً صفحه‌ای سریع و پایدار که الان فعال است و برند از آن استفاده می‌کند.]",
      },
    },
    metrics: [
      { label: { en: "Lighthouse Performance", fa: "Lighthouse عملکرد" }, value: "[..]" },
      { label: { en: "LCP", fa: "LCP" }, value: "[..] s" },
      { label: { en: "Accessibility", fa: "دسترس‌پذیری" }, value: "[..]" },
    ],
    stack: ["Next.js", "Tailwind", "next/image"],
    live: "https://sayeh-art.netlify.app",
  },
  {
    slug: "costchi",
    title: { en: "Costchi", fa: "کاستچی" },
    year: 2026,
    summary: {
      en: "Landing page for a product-cost calculation tool, where motion explains how the tool works.",
      fa: "لندینگ ابزار محاسبهٔ قیمت تمام‌شدهٔ محصول؛ انیمیشن اینجا کار توضیح‌دادن را انجام می‌دهد.",
    },
    caseStudy: {
      en: {
        role: "Frontend implementation and motion design for the landing page.",
        problem:
          "A cost-calculation tool is abstract. Visitors need to understand what it does in seconds, not after reading a feature list.",
        decisions: [
          {
            title: "Motion that explains, not decorates",
            why: "Framer Motion is used to show the flow from inputs to final cost, so the animation carries information.",
            tradeoff: "Fewer purely decorative effects, which keeps the page focused.",
          },
          {
            title: "Respect reduced motion",
            why: "Animated pages can be uncomfortable for some users, so animations fall back to simple states when the system asks for it.",
            tradeoff: "Two code paths to test instead of one.",
          },
        ],
        challenge: {
          issue: "Adding animation without hurting performance or making the page feel heavy.",
          fix: "[Describe what you did: animating transform/opacity only, lazy-loading sections, bundle impact you measured.]",
        },
        result: "[One honest sentence about the outcome, plus the bundle size or Lighthouse number below.]",
      },
      fa: {
        role: "پیاده‌سازی فرانت‌اند و طراحی حرکت برای صفحهٔ لندینگ.",
        problem:
          "ابزار محاسبهٔ قیمت تمام‌شده انتزاعی است. بازدیدکننده باید در چند ثانیه بفهمد ابزار چه می‌کند، نه بعد از خواندن لیست امکانات.",
        decisions: [
          {
            title: "حرکتی که توضیح می‌دهد، نه تزئین",
            why: "Framer Motion برای نشان‌دادن مسیر از ورودی‌ها تا قیمت نهایی استفاده شده تا خود انیمیشن اطلاعات منتقل کند.",
            tradeoff: "افکت صرفاً تزئینی کمتر شد، که صفحه را متمرکزتر نگه می‌دارد.",
          },
          {
            title: "احترام به reduced motion",
            why: "انیمیشن برای بعضی کاربران آزاردهنده است؛ پس وقتی سیستم درخواست کند، حرکت‌ها به حالت ساده برمی‌گردند.",
            tradeoff: "دو مسیر کد برای تست، به‌جای یکی.",
          },
        ],
        challenge: {
          issue: "اضافه‌کردن انیمیشن بدون افت عملکرد و بدون سنگین‌شدن صفحه.",
          fix: "[آنچه کردی را بنویس: انیمیشن فقط روی transform/opacity، lazy-load بخش‌ها، اثر روی bundle که اندازه گرفتی.]",
        },
        result: "[یک جملهٔ صادقانه دربارهٔ نتیجه، به‌همراه عدد bundle یا Lighthouse در پایین.]",
      },
    },
    metrics: [
      { label: { en: "Lighthouse Performance", fa: "Lighthouse عملکرد" }, value: "[..]" },
      { label: { en: "JS bundle (first load)", fa: "حجم JS (لود اول)" }, value: "[..] kB" },
      { label: { en: "CLS", fa: "CLS" }, value: "[..]" },
    ],
    stack: ["Next.js", "Tailwind", "Framer Motion"],
    live: "https://costchi.netlify.app",
  },
  {
    slug: "al-mohammad",
    title: { en: "Al Mohammad — Office History", fa: "آل‌محمد — تاریخچهٔ دفتر" },
    year: 2026,
    summary: {
      en: "Trilingual (FA / EN / AR) law-office history page with a timeline that draws itself as you scroll.",
      fa: "صفحهٔ تاریخچهٔ یک دفتر حقوقی به سه زبان (فارسی، انگلیسی، عربی) با تایم‌لاینی که هنگام اسکرول ترسیم می‌شود.",
    },
    caseStudy: {
      en: {
        role: "Frontend development, i18n and RTL architecture, scroll animation.",
        problem:
          "A law office needed its history told in three languages, two of them right-to-left, with a timeline that feels crafted but still reads as serious.",
        decisions: [
          {
            title: "Logical CSS instead of left/right",
            why: "Using start/end properties lets one layout work for both LTR and RTL without a second stylesheet.",
            tradeoff: "Requires discipline: no physical left/right values anywhere in the components.",
          },
          {
            title: "Separate content per language",
            why: "Persian, English and Arabic are written as real content, not machine-translated strings, so tone and length can differ.",
            tradeoff: "More content to maintain, but far better quality than a single translated source.",
          },
          {
            title: "Scroll-driven timeline",
            why: "The line draws as the reader progresses, so the animation follows the story instead of running on its own.",
            tradeoff: "Scroll-linked animation needs careful handling to stay smooth on weaker devices.",
          },
        ],
        challenge: {
          issue: "A timeline that draws in the correct direction in LTR and RTL, with fonts that suit Persian and Arabic text.",
          fix: "[Describe your real solution: direction-aware path/progress, mirrored layout, font choice and loading.]",
        },
        result: "[One honest sentence: three languages shipped from one codebase, live for the client.]",
      },
      fa: {
        role: "توسعهٔ فرانت‌اند، معماری i18n و راست‌به‌چپ، انیمیشن مبتنی بر اسکرول.",
        problem:
          "یک دفتر حقوقی می‌خواست تاریخچه‌اش را به سه زبان (دو تای آن راست‌به‌چپ) بگوید، با تایم‌لاینی که هم کارشده باشد و هم جدی بماند.",
        decisions: [
          {
            title: "CSS منطقی به‌جای left/right",
            why: "با خاصیت‌های start/end یک چیدمان هم برای چپ‌به‌راست و هم راست‌به‌چپ کار می‌کند، بدون استایل دوم.",
            tradeoff: "نیاز به انضباط دارد: هیچ مقدار فیزیکی left/right نباید در کامپوننت‌ها بماند.",
          },
          {
            title: "محتوای جدا برای هر زبان",
            why: "فارسی، انگلیسی و عربی به‌صورت محتوای واقعی نوشته می‌شوند، نه رشتهٔ ترجمهٔ ماشینی؛ پس لحن و طول متن می‌تواند متفاوت باشد.",
            tradeoff: "محتوای بیشتری برای نگهداری، ولی کیفیت بسیار بهتر از یک منبع ترجمه‌شده.",
          },
          {
            title: "تایم‌لاین مبتنی بر اسکرول",
            why: "خط همراه با پیشرفت خواننده ترسیم می‌شود، پس انیمیشن دنبال روایت می‌رود نه خودش جدا اجرا شود.",
            tradeoff: "انیمیشن وابسته به اسکرول برای روان‌ماندن روی دستگاه‌های ضعیف‌تر مراقبت می‌خواهد.",
          },
        ],
        challenge: {
          issue: "تایم‌لاینی که در هر دو جهت LTR و RTL درست ترسیم شود، با فونت مناسب متن فارسی و عربی.",
          fix: "[راه‌حل واقعی‌ات را بنویس: مسیر/پیشرفت وابسته به جهت، چیدمان آینه‌ای، انتخاب و لود فونت.]",
        },
        result: "[یک جملهٔ صادقانه: سه زبان از یک کدبیس منتشر شد و برای مشتری فعال است.]",
      },
    },
    metrics: [
      { label: { en: "Languages", fa: "زبان‌ها" }, value: "3 (FA / EN / AR)" },
      { label: { en: "Lighthouse Accessibility", fa: "Lighthouse دسترس‌پذیری" }, value: "[..]" },
      { label: { en: "Lighthouse Performance", fa: "Lighthouse عملکرد" }, value: "[..]" },
    ],
    stack: ["Next.js", "TypeScript", "Tailwind", "i18n", "RTL"],
    live: "https://al-mohammad-history.netlify.app/",
  },
  {
    slug: "poliscope",
    title: { en: "Poliscope", fa: "پولیسکوپ" },
    year: 2026,
    summary: {
      en: "Persian news website with a full Figma identity (logo, colors, typography) carried into code as design tokens.",
      fa: "سایت خبری فارسی با هویت بصری کامل در Figma (لوگو، رنگ، تایپوگرافی) که به‌صورت توکن طراحی وارد کد شده است.",
    },
    caseStudy: {
      en: {
        role: "Brand identity in Figma, then design system and frontend implementation in code.",
        problem:
          "A news site is read for long stretches, so it needs a distinctive identity and also excellent Persian readability, in both light and dark.",
        decisions: [
          {
            title: "Design tokens as the single source of truth",
            why: "Colors, type and spacing are defined once in Figma and mirrored in Tailwind, so design and code cannot drift apart.",
            tradeoff: "Upfront setup time before the first page, repaid every time something changes.",
          },
          {
            title: "Light and dark from the same tokens",
            why: "Themes are variations of one token set rather than two separate stylesheets.",
            tradeoff: "Every color must be a token, so no one-off hex values.",
          },
          {
            title: "TypeScript across the project",
            why: "Typed content and components catch mistakes before they reach readers.",
            tradeoff: "More typing up front, fewer surprises later.",
          },
        ],
        challenge: {
          issue: "Persian long-form readability: font choice, line height, digits and font loading performance.",
          fix: "[Describe what you actually did: font, line-height, digit handling, font-display or subsetting.]",
        },
        result: "[One honest sentence about the outcome. Add test/CI status once the repo has it.]",
      },
      fa: {
        role: "هویت برند در Figma، سپس سیستم طراحی و پیاده‌سازی فرانت‌اند در کد.",
        problem:
          "سایت خبری مدت طولانی خوانده می‌شود؛ پس هم هویت متمایز می‌خواهد و هم خوانایی عالی فارسی، در هر دو حالت روشن و تیره.",
        decisions: [
          {
            title: "توکن‌های طراحی به‌عنوان منبع واحد",
            why: "رنگ، تایپوگرافی و فاصله‌ها یک‌بار در Figma تعریف می‌شوند و در Tailwind بازتاب می‌یابند، پس طراحی و کد از هم دور نمی‌شوند.",
            tradeoff: "زمان راه‌اندازی اولیه پیش از اولین صفحه، که با هر تغییر جبران می‌شود.",
          },
          {
            title: "حالت روشن و تیره از همان توکن‌ها",
            why: "تم‌ها دو نسخهٔ یک مجموعه توکن‌اند، نه دو استایل‌شیت جدا.",
            tradeoff: "هر رنگ باید توکن باشد، پس مقدار hex تک‌وتوک ممنوع است.",
          },
          {
            title: "TypeScript در کل پروژه",
            why: "محتوا و کامپوننت‌های تایپ‌شده اشتباه‌ها را پیش از رسیدن به خواننده می‌گیرند.",
            tradeoff: "تایپ بیشتر در ابتدا، غافلگیری کمتر بعداً.",
          },
        ],
        challenge: {
          issue: "خوانایی متن بلند فارسی: انتخاب فونت، ارتفاع خط، ارقام و عملکرد لود فونت.",
          fix: "[آنچه واقعاً کردی را بنویس: فونت، line-height، مدیریت ارقام، font-display یا subsetting.]",
        },
        result: "[یک جملهٔ صادقانه دربارهٔ نتیجه. وقتی ریپو تست و CI داشت، وضعیتش را اضافه کن.]",
      },
    },
    metrics: [
      { label: { en: "Lighthouse Accessibility", fa: "Lighthouse دسترس‌پذیری" }, value: "[..]" },
      { label: { en: "Lighthouse Performance", fa: "Lighthouse عملکرد" }, value: "[..]" },
      { label: { en: "Themes", fa: "تم‌ها" }, value: "Light / Dark" },
    ],
    stack: ["Next.js", "TypeScript", "Tailwind", "Figma", "Design tokens"],
    repo: "https://github.com/paricode-web/poliscope",
  },
];