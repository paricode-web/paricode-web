
import type { Lang } from "@/data/dictionary";

/* ------------------------------------------------------------------
   Add your real links here. Empty ones are simply hidden in the footer.
------------------------------------------------------------------- */
export const SOCIAL = {
  email: "",
  instagram: "",
  github: "",
};

type Item = { title: string; text: string };

type Content = {
  hero: {
    eyebrow: string;
    lines: string[];
    sub: string;
    start: string;
    work: string;
    scroll: string;
  };
  about: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
    tagline: string[];
  };
  services: {
    eyebrow: string;
    title: string;
    intro: string;
    items: Item[];
  };
  work: {
    eyebrow: string;
    title: string;
    intro: string;
    cta: string;
  };
  process: {
    eyebrow: string;
    title: string;
    steps: Item[];
  };
  why: {
    eyebrow: string;
    title: string;
    items: Item[];
    tile: string;
  };
  cta: {
    title: string;
    text: string;
    text2: string;
    button: string;
  };
  footer: {
    brand: string;
    tagline: string;
    descriptor: string;
    line: string;
    navTitle: string;
    nav: string[];
    connectTitle: string;
    connect: { email: string; instagram: string; github: string };
    copyright: string;
  };
};

export const content: Record<Lang, Content> = {
  en: {
    hero: {
      eyebrow: "Independent Web Design & Development · Tehran, Iran",
      lines: ["We design", "We build", "We make it work"],
      sub: "Thoughtful web design and development for people and businesses.",
      start: "Start a project",
      work: "View selected work",
      scroll: "Scroll",
    },

    about: {
      eyebrow: "About Pixel Project",
      title: "Good websites start with understanding what they need to do.",
      paragraphs: [
        "Pixel Project is an independent web design and development studio based in Tehran. We work with individuals, brands and businesses to create websites that fit their goals and the people who use them.",
        "Our work brings interface design and frontend development together. From the first layout to the final implementation, we pay attention to how a website looks, how it works and how easy it is to use.",
        "Every project is a chance to solve a different problem, make thoughtful decisions and build something useful.",
      ],
      tagline: ["Small Studio", "Clear Thinking", "Careful Work"],
    },

    services: {
      eyebrow: "Services",
      title: "What we can help with",
      intro:
        "From planning the structure to designing and building the website, we can help take your project from an idea to a finished product.",
      items: [
        {
          title: "UI/UX Design",
          text: "Website structure, page layouts and interfaces designed around your content, audience and goals.",
        },
        {
          title: "Web Development",
          text: "Responsive website development, turning approved designs into working pages across desktop and mobile.",
        },
        {
          title: "Business Websites",
          text: "Websites for businesses and brands that need to introduce their services, share information and connect with customers.",
        },
        {
          title: "Personal Websites",
          text: "Portfolio and personal websites that help you present your work, experience and services clearly.",
        },
      ],
    },

    work: {
      eyebrow: "Selected projects",
      title: "A few things we've worked on",
      intro:
        "A selection of web design and development projects, each with its own purpose, requirements and design decisions.",
      cta: "View all projects",
    },

    process: {
      eyebrow: "How we work",
      title: "A clear process, from start to finish.",
      steps: [
        {
          title: "Understand",
          text: "We discuss your idea, audience, requirements and what the website needs to achieve.",
        },
        {
          title: "Plan",
          text: "We organize the content, define the page structure and decide what needs to be built.",
        },
        {
          title: "Design",
          text: "We work on layouts, visual direction and interface details before development begins.",
        },
        {
          title: "Develop",
          text: "We build the website and make sure its pages and interactions work as intended.",
        },
        {
          title: "Review & launch",
          text: "We check the result, fix issues and prepare the website for launch.",
        },
      ],
    },

    why: {
      eyebrow: "Working together",
      title: "Why Pixel Project?",
      items: [
        {
          title: "Design and code in one place",
          text: "We handle design and frontend development together, so details don't get lost between separate stages.",
        },
        {
          title: "A project built around your needs",
          text: "We shape the structure and design around your content, audience and the purpose of your website.",
        },
        {
          title: "A practical approach to technology",
          text: "We choose tools and technologies that make sense for the project, rather than adding complexity without a reason.",
        },
        {
          title: "Care in the details",
          text: "We pay attention to typography, spacing, responsive layouts and the small interactions people use every day.",
        },
        {
          title: "Direct communication",
          text: "You work directly with us throughout the process, from planning and design to website development.",
        },
      ],
      tile: "Design & Logic.",
    },

    cta: {
      title: "Have a project in mind?",
      text: "Tell us a little about it.",
      text2:
        "Whether you're starting a new business website or need a portfolio to present your work, let's talk about your ideas and project requirements.",
      button: "Start a conversation",
    },

    footer: {
      brand: "Pixel Project",
      tagline: "Design & Logic.",
      descriptor: "Independent Web Design & Development · Tehran, Iran",
      line: "Web design and development for individuals, brands and businesses.",
      navTitle: "Explore",
      nav: ["Home", "About", "Services", "Projects", "Contact"],
      connectTitle: "Find us online",
      connect: {
        email: "Email",
        instagram: "Instagram",
        github: "GitHub",
      },
      copyright: "© 2026 Pixel Project. All rights reserved.",
    },
  },

  fa: {
    hero: {
      eyebrow: "طراحی و توسعه وب · تهران، ایران",
      lines: ["طراحی می‌کنیم", "توسعه می‌دهیم", "به نتیجه می‌رسانیم"],
      sub: "طراحی و توسعه وب‌سایت برای افراد، برندها و کسب‌وکارها.",
      start: "شروع یک پروژه",
      work: "مشاهده پروژه‌ها",
      scroll: "پایین بروید",
    },

    about: {
      eyebrow: "درباره Pixel Project",
      title: "یک وب‌سایت خوب، با شناخت درست نیاز و هدف آن شروع می‌شود.",
      paragraphs: [
        "Pixel Project یک استودیوی مستقل طراحی و توسعه وب در تهران است. در این مجموعه با افراد، برندها و کسب‌وکارها همکاری می‌کنیم تا وب‌سایتی متناسب با نیازشان و مخاطبانی که قرار است از آن استفاده کنند، طراحی و ساخته شود.",
        "در هر پروژه، طراحی رابط کاربری و توسعه فرانت‌اند را در کنار هم پیش می‌بریم. از چیدمان صفحات تا پیاده‌سازی نهایی، هم ظاهر سایت برای ما اهمیت دارد و هم نحوه کارکرد و استفاده از آن.",
        "هر پروژه مسئله و نیازهای خودش را دارد. تلاش می‌کنیم برای هرکدام تصمیم‌های درست بگیریم و نتیجه‌ای کاربردی و قابل استفاده بسازیم.",
      ],
      tagline: ["استودیوی کوچک", "ایده‌های روشن", "اجرای دقیق"],
    },

    services: {
      eyebrow: "خدمات",
      title: "در چه زمینه‌هایی کار می‌کنیم؟",
      intro:
        "از برنامه‌ریزی ساختار صفحات تا طراحی رابط کاربری و پیاده‌سازی وب‌سایت، می‌توانیم پروژه را از ایده اولیه تا نسخه نهایی پیش ببریم.",
      items: [
        {
          title: "طراحی رابط و تجربه کاربری",
          text: "طراحی ساختار صفحات، چیدمان محتوا و رابط کاربری بر اساس هدف سایت و نیاز مخاطبان آن.",
        },
        {
          title: "توسعه وب‌سایت",
          text: "پیاده‌سازی وب‌سایت‌های واکنش‌گرا و تبدیل طرح‌های تأییدشده به صفحات قابل استفاده در موبایل و دسکتاپ.",
        },
        {
          title: "وب‌سایت کسب‌وکار",
          text: "طراحی و توسعه وب‌سایت برای معرفی کسب‌وکار، خدمات، محصولات و راه‌های ارتباط با مشتریان.",
        },
        {
          title: "وب‌سایت شخصی",
          text: "طراحی و ساخت وب‌سایت شخصی و پورتفولیو برای معرفی سوابق، مهارت‌ها، نمونه‌کارها و خدمات.",
        },
      ],
    },

    work: {
      eyebrow: "نمونه‌کارها",
      title: "بخشی از پروژه‌ها",
      intro:
        "منتخبی از پروژه‌های طراحی و توسعه وب؛ هرکدام با هدف، نیازها و تصمیم‌های طراحی متفاوت.",
      cta: "مشاهده همه پروژه‌ها",
    },

    process: {
      eyebrow: "مراحل همکاری",
      title: "از شروع کار تا انتشار وب‌سایت.",
      steps: [
        {
          title: "شناخت پروژه",
          text: "درباره ایده، مخاطبان، نیازها و هدفی که وب‌سایت باید به آن برسد صحبت می‌کنیم.",
        },
        {
          title: "برنامه‌ریزی",
          text: "محتوا و صفحات را مرتب می‌کنیم، ساختار سایت را مشخص می‌کنیم و نیازهای پروژه را می‌سنجیم.",
        },
        {
          title: "طراحی",
          text: "چیدمان صفحات، مسیر بصری و جزئیات رابط کاربری را پیش از شروع توسعه مشخص می‌کنیم.",
        },
        {
          title: "توسعه",
          text: "طرح نهایی را پیاده‌سازی می‌کنیم و صفحات و تعاملات سایت را به مرحله اجرا می‌رسانیم.",
        },
        {
          title: "بررسی و انتشار",
          text: "وب‌سایت را بررسی می‌کنیم، ایرادهای احتمالی را برطرف می‌کنیم و برای انتشار آماده می‌کنیم.",
        },
      ],
    },

    why: {
      eyebrow: "همکاری با Pixel Project",
      title: "چه چیزی این همکاری را متفاوت می‌کند؟",
      items: [
        {
          title: "طراحی و توسعه در کنار هم",
          text: "طراحی و پیاده‌سازی فرانت‌اند را در یک مسیر پیش می‌بریم تا جزئیات طرح هنگام کدنویسی از بین نروند.",
        },
        {
          title: "متناسب با نیاز پروژه",
          text: "ساختار و ظاهر وب‌سایت را بر اساس محتوا، مخاطبان و هدف واقعی همان پروژه شکل می‌دهیم.",
        },
        {
          title: "انتخاب منطقی فناوری",
          text: "ابزارها و فناوری‌ها را بر اساس نیاز پروژه انتخاب می‌کنیم، نه صرفاً برای استفاده از تکنولوژی‌های جدید.",
        },
        {
          title: "توجه به جزئیات",
          text: "از تایپوگرافی و فاصله‌گذاری تا نمایش درست صفحات در اندازه‌های مختلف و تعاملات کوچک رابط کاربری را با دقت بررسی می‌کنیم.",
        },
        {
          title: "ارتباط مستقیم",
          text: "در تمام مراحل، مستقیماً با ما در ارتباط هستید؛ از برنامه‌ریزی و طراحی تا توسعه وب‌سایت.",
        },
      ],
      tile: "Design & Logic.",
    },

    cta: {
      title: "برای پروژه‌تان برنامه‌ای دارید؟",
      text: "درباره ایده‌تان صحبت کنیم.",
      text2:
        "چه برای کسب‌وکارتان به وب‌سایت نیاز داشته باشید و چه بخواهید نمونه‌کارهایتان را در یک پورتفولیو معرفی کنید، می‌توانیم درباره ایده و نیازهای پروژه صحبت کنیم.",
      button: "شروع گفتگو",
    },

    footer: {
      brand: "Pixel Project",
      tagline: "Design & Logic.",
      descriptor: "استودیوی مستقل طراحی و توسعه وب · تهران",
      line: "طراحی و توسعه وب‌سایت برای افراد، برندها و کسب‌وکارها.",
      navTitle: "دسترسی",
      nav: ["خانه", "درباره", "خدمات", "پروژه‌ها", "تماس"],
      connectTitle: "راه‌های ارتباطی",
      connect: {
        email: "ایمیل",
        instagram: "اینستاگرام",
        github: "گیت‌هاب",
      },
      copyright: "© ۲۰۲۶ Pixel Project. تمام حقوق محفوظ است.",
    },
  },
};
