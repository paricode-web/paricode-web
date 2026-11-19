import type { MetadataRoute } from "next";
const base = "https://YOUR-DOMAIN";
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/projects", "/about", "/contact"];
  return ["en", "fa"].flatMap((l) => pages.map((p) => ({ url: `${base}/${l}${p}`, alternates: { languages: { en: `${base}/en${p}`, fa: `${base}/fa${p}` } } })));
}
