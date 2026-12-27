/**
 * ─────────────────────────────────────────────────────────────
 *  SITE CONFIGURATION — single source of truth for business info.
 *  Replace every value marked `REPLACE` before going live.
 *  Leave a value as an empty string to hide it gracefully.
 *  All visitor-facing *text* (English / Hindi) lives in src/i18n/dictionaries.
 * ─────────────────────────────────────────────────────────────
 */

/** Brand name (same in every language). Wordmark = big logo text. */
export const BRAND_NAME = "Kramdan Engineering";
export const BRAND_WORDMARK = "KRAMDAN";

/** REPLACE — display format, e.g. "+91 98765 43210" */
export const BUSINESS_PHONE = "+91 98261 75298";
/** WhatsApp — digits only with country code (same number as the phone). */
export const WHATSAPP_NUMBER = "919826175298";
/** Workshop address (as provided by the owner). */
export const BUSINESS_ADDRESS =
  "Thethewar Yadav Samaj Parisar, Mahadev Ghat, Beside Kharun River, Patan Road, Raipura, Raipur, Chhattisgarh 492013";
/** Structured parts of the address — used for local SEO / LocalBusiness data. */
export const BUSINESS_ADDRESS_PARTS = {
  streetAddress: "Thethewar Yadav Samaj Parisar, Mahadev Ghat, Beside Kharun River, Patan Road, Raipura",
  addressLocality: "Raipur",
  addressRegion: "Chhattisgarh",
  postalCode: "492013",
  addressCountry: "IN",
};
/** Workshop map pin (as provided by the owner). */
export const BUSINESS_GEO = { latitude: 21.2178533, longitude: 81.5903576 };
export const GOOGLE_MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${BUSINESS_GEO.latitude},${BUSINESS_GEO.longitude}`;
/** Year the workshop was established (as provided by the owner). */
export const ESTABLISHED_YEAR = 2015;
/**
 * Only the opening time is known. Set to "" to hide. The displayed (translated)
 * text is `contact.hoursValue` in each dictionary — update both when confirmed.
 */
export const BUSINESS_HOURS = "Opens 10:00 AM";
/** Town / district served. Used in SEO titles, descriptions and structured data. */
export const BUSINESS_LOCATION = "Raipur, Chhattisgarh";
/** REPLACE — production URL once deployed on Vercel / custom domain */
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://kramdan-engineering.vercel.app";

/** Nav anchors. `key` maps to the `nav` labels in the dictionaries. */
export const NAV_LINKS = [
  { key: "home", href: "#top", id: "top" },
  { key: "services", href: "#services", id: "services" },
  { key: "work", href: "#work", id: "work" },
  { key: "about", href: "#about", id: "about" },
  { key: "contact", href: "#contact", id: "contact" },
] as const;

/** Search keywords (both languages). */
export const SEO_KEYWORDS = [
  "steel almirah",
  "steel almirah maker",
  "almirah repair",
  "custom almirah",
  "steel cupboard for home",
  "metal fabrication",
  "agricultural machinery repair",
  "tractor repair",
  "rotavator repair",
  "farm equipment maintenance",
  "welding workshop",
  "स्टील अलमारी",
  "अलमारी रिपेयर",
  "ट्रैक्टर रिपेयर",
  "रोटावेटर रिपेयर",
  ...(BUSINESS_LOCATION
    ? [`steel almirah ${BUSINESS_LOCATION}`, `almirah repair ${BUSINESS_LOCATION}`, `tractor repair ${BUSINESS_LOCATION}`, "Raipura Raipur", "स्टील अलमारी रायपुर"]
    : []),
];
