"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { Maximize2 } from "lucide-react";
import { useMemo, useState } from "react";
import { galleryFilters, galleryItems, type GalleryFilter } from "@/content/gallery";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { fill } from "@/i18n/config";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Lightbox } from "@/components/ui/Lightbox";
import { cn, EASE_OUT } from "@/lib/utils";

const ratioClass = { tall: "aspect-[3/4]", wide: "aspect-[4/3]", square: "aspect-square" } as const;

export function Gallery({ t }: { t: Dictionary }) {
  const g0 = t.gallery;
  const [filter, setFilter] = useState<GalleryFilter>("all");
  const [open, setOpen] = useState<number | null>(null);

  const items = useMemo(
    () => (filter === "all" ? galleryItems : galleryItems.filter((g) => g.category === filter)),
    [filter],
  );

  return (
    <section id="work" aria-labelledby="work-title" className="section-pad relative bg-bg-2">
      <div className="container-fw">
        <SectionHeading
          id="work-title"
          index="06"
          label={g0.label}
          align="split"
          title={
            <>
              {g0.titleA}
              <span className="text-forge">{g0.titleHot}</span>
            </>
          }
          intro={
            <>
              {g0.intro} <span className="text-ink/80">{g0.introNote}</span>
            </>
          }
        />

        {/* Filters */}
        <div role="group" aria-label={g0.filterLabel} className="no-scrollbar -mx-5 mt-12 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:flex-wrap sm:px-0">
          {galleryFilters.map((c) => {
            const count = c === "all" ? galleryItems.length : galleryItems.filter((g) => g.category === c).length;
            const active = filter === c;
            return (
              <button
                key={c}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(c)}
                className={cn(
                  "relative inline-flex min-h-11 shrink-0 items-center gap-2 border px-4 font-mono text-[0.72rem] tracking-[0.12em] uppercase transition-colors",
                  active ? "border-forge text-ink" : "border-line-strong text-muted hover:border-ink hover:text-ink",
                )}
              >
                {active && <motion.span layoutId="gallery-filter" className="absolute inset-0 bg-forge/12" transition={{ duration: 0.4, ease: EASE_OUT }} />}
                <span className="relative">{g0.categories[c]}</span>
                <span className="relative text-[0.62rem] text-muted tabular-nums">{String(count).padStart(2, "0")}</span>
              </button>
            );
          })}
        </div>

        {/* Masonry */}
        <motion.ul layout className="mt-10 columns-1 gap-4 sm:columns-2 lg:columns-3 [&>li]:mb-4">
          <AnimatePresence mode="popLayout" initial={false}>
            {items.map((g, i) => (
              <motion.li
                key={g.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.45, ease: EASE_OUT }}
                className="break-inside-avoid"
              >
                <button
                  type="button"
                  onClick={() => setOpen(i)}
                  className={cn("group relative block w-full overflow-hidden bg-card text-left", ratioClass[g.ratio])}
                  aria-label={fill(g0.viewImage, { title: g0.items[g.id].title, category: g0.categories[g.category] })}
                >
                  <Image
                    src={g.image.src}
                    alt={g.image.alt}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="photo-grade object-cover transition-transform duration-[1.2s] ease-[var(--ease-forge)] group-hover:scale-[1.07] group-focus-visible:scale-[1.07]"
                  />
                  <span className="absolute inset-0 bg-bg/0 transition-colors duration-500 group-hover:bg-bg/60 group-focus-visible:bg-bg/60" />
                  <span className="absolute inset-x-0 bottom-0 flex translate-y-3 items-end justify-between gap-4 p-5 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 max-lg:translate-y-0 max-lg:bg-gradient-to-t max-lg:from-bg/85 max-lg:to-transparent max-lg:opacity-100">
                    <span>
                      <span className="tech-label block text-forge">{g0.categories[g.category]}</span>
                      <span className="mt-1 block font-display text-lg font-semibold">{g0.items[g.id].title}</span>
                    </span>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-ink/40">
                      <Maximize2 className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </span>
                  <span className="tech-label absolute top-3 right-3 bg-bg/70 px-1.5 py-0.5 text-[0.55rem]">{t.common.illustrative}</span>
                </button>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </div>

      <Lightbox t={g0} items={items} index={open} onClose={() => setOpen(null)} onIndex={setOpen} />
    </section>
  );
}
