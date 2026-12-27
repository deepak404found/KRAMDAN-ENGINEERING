import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Inter, Noto_Sans_Devanagari, Sora, Space_Mono } from "next/font/google";
import "./globals.css";
import { MotionProvider } from "@/components/ui/MotionProvider";
import {
  BRAND_NAME,
  BUSINESS_ADDRESS,
  BUSINESS_ADDRESS_PARTS,
  BUSINESS_GEO,
  BUSINESS_LOCATION,
  BUSINESS_PHONE,
  ESTABLISHED_YEAR,
  GOOGLE_MAPS_URL,
  SEO_KEYWORDS,
  SITE_URL,
} from "@/config/site";
import { images } from "@/config/images";
import { fill, hasLocale, localeMeta, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";

const sora = Sora({ subsets: ["latin"], variable: "--font-sora", weight: ["400", "600", "700", "800"], display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const spaceMono = Space_Mono({ subsets: ["latin"], variable: "--font-space-mono", weight: ["400", "700"], display: "swap" });
// Devanagari glyphs for Hindi — used as a per-glyph fallback after the Latin fonts.
const devanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  variable: "--font-devanagari",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
  preload: false,
});

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = await getDictionary(lang);
  const vars = { brand: BRAND_NAME, location: t.place.location };
  const title = fill(BUSINESS_LOCATION ? t.meta.title : t.meta.titleNoLocation, vars);
  const description = fill(t.meta.description, vars);
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: title, template: `%s · ${BRAND_NAME}` },
    description,
    keywords: SEO_KEYWORDS,
    applicationName: BRAND_NAME,
    alternates: {
      canonical: `/${lang}`,
      languages: { ...Object.fromEntries(locales.map((l) => [localeMeta[l].htmlLang, `/${l}`])), "x-default": "/en" },
    },
    openGraph: {
      type: "website",
      siteName: BRAND_NAME,
      title,
      description,
      url: `/${lang}`,
      locale: localeMeta[lang].ogLocale,
      alternateLocale: locales.filter((l) => l !== lang).map((l) => localeMeta[l].ogLocale),
    },
    twitter: { card: "summary_large_image", title, description },
    robots: { index: true, follow: true },
    formatDetection: { telephone: true },
  };
}

export const viewport: Viewport = {
  themeColor: "#101214",
  colorScheme: "dark",
};

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = await getDictionary(lang);

  // Built only from static values in src/config + dictionaries — no user input.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: BRAND_NAME,
    description: fill(t.meta.description, { brand: BRAND_NAME, location: t.place.location }),
    url: `${SITE_URL}/${lang}`,
    inLanguage: localeMeta[lang].htmlLang,
    image: images.hero.src,
    ...(BUSINESS_PHONE ? { telephone: BUSINESS_PHONE } : {}),
    ...(BUSINESS_ADDRESS
      ? {
          address: {
            "@type": "PostalAddress",
            ...Object.fromEntries(Object.entries(BUSINESS_ADDRESS_PARTS).filter(([, v]) => v)),
          },
        }
      : {}),
    ...(GOOGLE_MAPS_URL ? { hasMap: GOOGLE_MAPS_URL } : {}),
    geo: { "@type": "GeoCoordinates", ...BUSINESS_GEO },
    foundingDate: String(ESTABLISHED_YEAR),
    ...(BUSINESS_LOCATION ? { areaServed: BUSINESS_LOCATION } : {}),
    makesOffer: [...t.almirah.services.map((s) => s.title), ...t.services.panels[1].items.slice(0, 2)].map((name) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name },
    })),
  };

  return (
    <html data-scroll-behavior="smooth"
      lang={localeMeta[lang].htmlLang}
      className={`${sora.variable} ${inter.variable} ${spaceMono.variable} ${devanagari.variable}`}
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
