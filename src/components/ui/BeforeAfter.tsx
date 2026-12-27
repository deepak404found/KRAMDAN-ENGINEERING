"use client";

import Image from "next/image";
import { useState } from "react";
import type { SiteImage } from "@/config/images";
import { cn } from "@/lib/utils";

type Props = { before: SiteImage; after: SiteImage; className?: string; t: { before: string; after: string; slider: string } };

/** Accessible before/after comparison: drag, tap or use arrow keys (native range input). */
export function BeforeAfter({ before, after, className, t }: Props) {
  const [pos, setPos] = useState(50);

  return (
    <div
      className={cn("relative select-none overflow-hidden bg-card touch-pan-y", className)}
    >
      <Image src={after.src} alt={after.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="photo-grade object-cover" draggable={false} />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <Image src={before.src} alt={before.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover sepia-[.35] saturate-50" draggable={false} />
      </div>

      <span className="tech-label absolute top-4 left-4 bg-bg/75 px-2 py-1 text-[0.62rem] text-ink">{t.before}</span>
      <span className="tech-label absolute top-4 right-4 bg-agri px-2 py-1 text-[0.62rem] text-ink">{t.after}</span>

      <div className="pointer-events-none absolute inset-y-0" style={{ left: `${pos}%` }}>
        <div className="absolute inset-y-0 -ml-px w-0.5 bg-ink" />
      </div>
      <input
        type="range"
        min={0}
        max={100}
        value={Math.round(pos)}
        onChange={(e) => setPos(Number(e.target.value))}
        aria-label={t.slider}
        className="peer absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
      />
      <div
        className="pointer-events-none absolute top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-ink bg-bg/80 backdrop-blur peer-focus-visible:outline-2 peer-focus-visible:outline-forge"
        style={{ left: `${pos}%` }}
        aria-hidden="true"
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5 text-ink" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="m9 6-6 6 6 6M15 6l6 6-6 6" />
        </svg>
      </div>
    </div>
  );
}
