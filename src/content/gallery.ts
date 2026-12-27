import { galleryImages, type SiteImage } from "@/config/images";

/** Category keys — labels live in dict.gallery.categories. */
export const galleryFilters = ["all", "almirahs", "fabrication", "machinery", "restoration"] as const;
export type GalleryFilter = (typeof galleryFilters)[number];
export type GalleryCategory = Exclude<GalleryFilter, "all">;

/** Gallery item id → title/description in dict.gallery.items[id]. */
export type GalleryId = keyof typeof galleryImages;

export type GalleryItem = {
  id: GalleryId;
  category: GalleryCategory;
  image: SiteImage;
  ratio: "tall" | "wide" | "square";
};

/** Sample entries — illustrative only. Replace with real customer projects. */
export const galleryItems: GalleryItem[] = [
  { id: "g1", category: "almirahs", image: galleryImages.g1, ratio: "wide" },
  { id: "g2", category: "restoration", image: galleryImages.g2, ratio: "square" },
  { id: "g7", category: "machinery", image: galleryImages.g7, ratio: "wide" },
  { id: "g4", category: "fabrication", image: galleryImages.g4, ratio: "tall" },
  { id: "g11", category: "restoration", image: galleryImages.g11, ratio: "square" },
  { id: "g3", category: "almirahs", image: galleryImages.g3, ratio: "wide" },
  { id: "g10", category: "machinery", image: galleryImages.g10, ratio: "tall" },
  { id: "g5", category: "fabrication", image: galleryImages.g5, ratio: "wide" },
  { id: "g12", category: "restoration", image: galleryImages.g12, ratio: "tall" },
  { id: "g8", category: "machinery", image: galleryImages.g8, ratio: "wide" },
  { id: "g9", category: "restoration", image: galleryImages.g9, ratio: "square" },
  { id: "g6", category: "fabrication", image: galleryImages.g6, ratio: "tall" },
  { id: "g13", category: "almirahs", image: galleryImages.g13, ratio: "tall" },
  { id: "g14", category: "machinery", image: galleryImages.g14, ratio: "wide" },
];
