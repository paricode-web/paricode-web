import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Inter, JetBrains_Mono, IBM_Plex_Sans_Arabic } from "next/font/google";
import "../globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollProgress from "@/components/ScrollProgress";
import { dict, isLang, locales } from "@/data/dictionary";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono-brand" });
const faFont = IBM_Plex_Sans_Arabic({
  subsets: ["arabic", "latin"],
 weight: ["400", "500", "600"],
  variable: "--font-fa-face",
  display: "swap",
});

const siteUrl = "https://YOUR-DOMAIN"; // TODO

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const d = dict[lang];
  return {
    metadataBase: new URL(siteUrl),
    title: { default: d.meta.title, template: `%s · ${d.meta.brand}` },
    description: d.meta.description,
    alternates: { languages: { en: "/en", fa: "/fa" } },
    openGraph: {
      title: d.meta.title,
      description: d.meta.description,
      images: ["/brand/github-social-preview.png"],
      type: "website",
      locale: lang === "fa" ? "fa_IR" : "en_US",
    },
    twitter: { card: "summary_large_image" },
    icons: { icon: "/brand/avatar.png" },
  };
}

// Runs before paint so there's no light/dark flash.
const themeScript = `try{var t=localStorage.getItem('theme');if(t==='dark'||(!t&&matchMedia('(prefers-color-scheme: dark)').matches))document.documentElement.classList.add('dark')}catch(e){}`;

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return (
    <html
      lang={lang}
      dir={dict[lang].dir}
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${mono.variable} ${faFont.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-screen flex flex-col">
        <ScrollProgress />
        <Header lang={lang} />
        <main className="flex-1">{children}</main>
        <Footer lang={lang} />
      </body>
    </html>
  );
}