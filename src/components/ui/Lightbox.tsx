"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useEffect, useRef } from "react";
import type { GalleryItem } from "@/content/gallery";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { fill } from "@/i18n/config";

type Props = {
  t: Dictionary["gallery"];
  items: GalleryItem[];
  index: number | null;
  onClose: () => void;
  onIndex: (i: number) => void;
};

export function Lightbox({ t, items, index, onClose, onIndex }: Props) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const touchX = useRef<number | null>(null);
  const open = index !== null;
  const item = open ? items[index] : null;

  const go = (d: number) => {
    if (index === null) return;
    onIndex((index + d + items.length) % items.length);
  };

  useEffect(() => {
    if (!open) return;
    const prevFocus = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialogRef.current?.querySelector<HTMLElement>("[data-autofocus]")?.focus();
    return () => {
      document.body.style.overflow = prevOverflow;
      prevFocus?.focus();
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
      if (e.key === "Tab" && dialogRef.current) {
        const f = dialogRef.current.querySelectorAll<HTMLElement>("button");
        const a = f[0];
        const z = f[f.length - 1];
        if (e.shiftKey && document.activeElement === a) {
          e.preventDefault();
          z.focus();
        } else if (!e.shiftKey && document.activeElement === z) {
          e.preventDefault();
          a.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  return (
    <AnimatePresence>
      {item && index !== null && (
        <motion.div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label={fill(t.lightbox.label, { title: t.items[item.id].title, n: String(index + 1), total: String(items.length) })}
          className="fixed inset-0 z-[60] flex flex-col bg-bg/96 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touchX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
            touchX.current = null;
          }}
        >
          <div className="container-fw flex h-16 shrink-0 items-center justify-between">
            <span className="tech-label tabular-nums">
              {String(index + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
            </span>
            <button
              type="button"
              data-autofocus
              onClick={onClose}
              aria-label={t.lightbox.close}
              className="flex h-11 w-11 items-center justify-center border border-line-strong hover:border-ink"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-20" onClick={onClose}>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={item.id}
                className="relative h-full max-h-[78svh] w-full max-w-6xl"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.3 }}
                onClick={(e) => e.stopPropagation()}
              >
                <Image src={item.image.src} alt={item.image.alt} fill sizes="(min-width: 1280px) 1152px, 100vw" className="object-contain" />
              </motion.div>
            </AnimatePresence>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                go(-1);
              }}
              aria-label={t.lightbox.prev}
              className="absolute left-2 flex h-12 w-12 items-center justify-center border border-line-strong bg-bg/70 hover:border-forge hover:text-forge sm:left-6"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                go(1);
              }}
              aria-label={t.lightbox.next}
              className="absolute right-2 flex h-12 w-12 items-center justify-center border border-line-strong bg-bg/70 hover:border-forge hover:text-forge sm:right-6"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          <div className="container-fw shrink-0 py-5 sm:py-6">
            <p className="tech-label text-forge">{t.categories[item.category]}</p>
            <p className="mt-1 font-display text-lg font-semibold">{t.items[item.id].title}</p>
            <p className="text-sm text-muted">{t.items[item.id].description}</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
