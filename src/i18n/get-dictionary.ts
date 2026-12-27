import type { Locale } from "./config";
import type { Dictionary } from "./dictionaries/en";

const dictionaries: Record<Locale, () => Promise<Dictionary>> = {
  en: () => import("./dictionaries/en").then((m) => m.en),
  hi: () => import("./dictionaries/hi").then((m) => m.hi),
};

export const getDictionary = (locale: Locale) => dictionaries[locale]();
export type { Dictionary };
