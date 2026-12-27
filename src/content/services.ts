import { images, type SiteImage } from "@/config/images";

/**
 * Non-text data for the service sections. Text for each entry lives at the
 * same index in the dictionaries (src/i18n/dictionaries/*.ts).
 */

export const servicePanels: { id: string; code: string; href: string; image: SiteImage; accent: "forge" | "agri" }[] = [
  { id: "metal", code: "SVC—01", href: "#almirahs", image: images.serviceMetal, accent: "forge" },
  { id: "machinery", code: "SVC—02", href: "#machinery", image: images.serviceMachinery, accent: "agri" },
];

/** dict.almirah.tiles[i] */
export const almirahTileImages: SiteImage[] = [
  images.almirahRepair,
  images.almirahFabrication,
  images.almirahLock,
  images.householdFabrication,
];

/** dict.machinery.cards[i] */
export const machineryCardImages: SiteImage[] = [images.tractor, images.implement, images.engineParts, images.mechanicalRepair];
