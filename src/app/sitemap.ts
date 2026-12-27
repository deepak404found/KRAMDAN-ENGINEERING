import type { MetadataRoute } from "next";
import { SITE_URL } from "@/config/site";
import { locales } from "@/i18n/config";

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(locales.map((l) => [l, `${SITE_URL}/${l}`]));
  return locales.map((l) => ({
    url: `${SITE_URL}/${l}`,
    changeFrequency: "monthly",
    priority: 1,
    alternates: { languages },
  }));
}
