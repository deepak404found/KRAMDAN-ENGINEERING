"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { cn, EASE_OUT } from "@/lib/utils";
import { fill } from "@/i18n/config";

/**
 * Original line drawing of an everyday household steel almirah, drawn like a
 * workshop elevation sheet. Lets visitors switch between common layouts.
 * No sizes or prices are stated — dimensions read "to your size".
 */

type Variant = "two" | "three" | "custom";

const VARIANT_IDS: Variant[] = ["two", "three", "custom"];

type BlueprintText = {
  sheet: string;
  notToScale: string;
  groupLabel: string;
  yourSize: string;
  drawingLabel: string;
  variants: { label: string; caption: string }[];
};

// Drawing geometry (viewBox 0 0 420 560)
const BODY = { x: 70, y: 70, w: 260, h: 400 };
const draw = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: (i: number) => ({
    pathLength: 1,
    opacity: 1,
    transition: { pathLength: { duration: 1.1, ease: EASE_OUT, delay: 0.15 + i * 0.08 }, opacity: { duration: 0.2, delay: 0.15 + i * 0.08 } },
  }),
};

function Doors({ n, w }: { n: number; w: number }) {
  const { x, y, h } = BODY;
  const dw = w / n;
  return (
    <g>
      {Array.from({ length: n }).map((_, i) => {
        const dx = x + i * dw;
        const isLeftHalf = i < n / 2;
        const handleX = isLeftHalf ? dx + dw - 16 : dx + 12;
        const hingeX = isLeftHalf ? dx + 4 : dx + dw - 8;
        return (
          <g key={i}>
            {/* Door leaf */}
            <motion.rect variants={draw} custom={2 + i} x={dx + 6} y={y + 30} width={dw - 12} height={h - 60} fill="none" stroke="currentColor" strokeWidth="1.4" />
            {/* Pressed panel lines */}
            <motion.rect variants={draw} custom={3 + i} x={dx + 18} y={y + 50} width={dw - 36} height={h / 2 - 70} fill="none" stroke="currentColor" strokeOpacity=".35" strokeWidth="1" />
            <motion.rect variants={draw} custom={3 + i} x={dx + 18} y={y + h / 2 + 4} width={dw - 36} height={h / 2 - 74} fill="none" stroke="currentColor" strokeOpacity=".35" strokeWidth="1" />
            {/* Handle */}
            <motion.rect variants={draw} custom={5 + i} x={handleX} y={y + h / 2 - 34} width="4" height="60" rx="2" fill="none" stroke="#F07824" strokeWidth="1.6" />
            {/* Hinges */}
            {[y + 60, y + h / 2 - 6, y + h - 80].map((hy) => (
              <motion.rect key={hy} variants={draw} custom={6 + i} x={hingeX} y={hy} width="4" height="20" fill="none" stroke="currentColor" strokeOpacity=".6" strokeWidth="1" />
            ))}
          </g>
        );
      })}
      {/* Keyhole on the centre seam / first door */}
      <motion.circle variants={draw} custom={7} cx={x + (n === 3 ? dw * 2 : dw) - 22} cy={y + h / 2 + 46} r="5" fill="none" stroke="#F07824" strokeWidth="1.4" />
    </g>
  );
}

function Dim({ x1, y1, x2, y2, label, vertical = false }: { x1: number; y1: number; x2: number; y2: number; label: string; vertical?: boolean }) {
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  return (
    <g className="text-steel">
      <motion.line variants={draw} custom={8} x1={x1} y1={y1} x2={x2} y2={y2} stroke="currentColor" strokeOpacity=".7" strokeWidth="1" strokeDasharray="4 4" />
      {vertical ? (
        <>
          <line x1={x1 - 6} y1={y1} x2={x1 + 6} y2={y1} stroke="currentColor" strokeOpacity=".7" />
          <line x1={x2 - 6} y1={y2} x2={x2 + 6} y2={y2} stroke="currentColor" strokeOpacity=".7" />
        </>
      ) : (
        <>
          <line x1={x1} y1={y1 - 6} x2={x1} y2={y1 + 6} stroke="currentColor" strokeOpacity=".7" />
          <line x1={x2} y1={y2 - 6} x2={x2} y2={y2 + 6} stroke="currentColor" strokeOpacity=".7" />
        </>
      )}
      <motion.text
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        x={vertical ? mx + 10 : mx}
        y={vertical ? my : my - 10}
        fill="currentColor"
        fontFamily="var(--font-space-mono)"
        fontSize="11"
        letterSpacing="1.5"
        textAnchor={vertical ? "start" : "middle"}
        transform={vertical ? `rotate(90 ${mx + 10} ${my})` : undefined}
      >
        {label}
      </motion.text>
    </g>
  );
}

export function AlmirahBlueprint({ t, className }: { t: BlueprintText; className?: string }) {
  const [variant, setVariant] = useState<Variant>("two");
  const active = t.variants[VARIANT_IDS.indexOf(variant)];
  const doors = variant === "three" ? 3 : 2;
  const w = variant === "three" ? BODY.w + 60 : BODY.w;
  const offsetX = variant === "three" ? -30 : 0;

  return (
    <div className={cn("brushed grain relative flex flex-col overflow-hidden border border-line", className)}>
      <div className="blueprint pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />

      {/* Sheet header */}
      <div className="relative z-10 flex items-center justify-between border-b border-line px-5 py-3 sm:px-6">
        <span className="tech-label text-[0.62rem]">{t.sheet}</span>
        <span className="tech-label hidden text-[0.62rem] sm:inline">{t.notToScale}</span>
      </div>

      {/* Variant switch */}
      <div role="radiogroup" aria-label={t.groupLabel} className="relative z-10 flex gap-2 px-5 pt-5 sm:px-6">
        {VARIANT_IDS.map((id, vi) => {
          const v = { id, label: t.variants[vi].label };
          return (
          <button
            key={v.id}
            type="button"
            role="radio"
            aria-checked={variant === v.id}
            onClick={() => setVariant(v.id)}
            className={cn(
              "relative min-h-11 flex-1 border px-3 font-mono text-[0.68rem] tracking-[0.12em] uppercase transition-colors sm:flex-none sm:px-4",
              variant === v.id ? "border-forge text-ink" : "border-line-strong text-muted hover:border-ink hover:text-ink",
            )}
          >
            {variant === v.id && <motion.span layoutId="alm-variant" className="absolute inset-0 bg-forge/12" transition={{ duration: 0.35, ease: EASE_OUT }} />}
            <span className="relative">{v.label}</span>
          </button>
          );
        })}
      </div>

      {/* Drawing */}
      <div className="relative z-10 flex flex-1 items-center justify-center px-4 py-4">
        <AnimatePresence mode="wait">
          <motion.svg
            key={variant}
            viewBox="0 0 420 560"
            role="img"
            aria-label={fill(t.drawingLabel, { variant: active.label })}
            className="h-auto w-full max-w-[400px] text-ink"
            initial="hidden"
            animate="visible"
            exit={{ opacity: 0, transition: { duration: 0.2 } }}
          >
            <g transform={`translate(${offsetX} 0)`}>
              {/* Body */}
              <motion.rect variants={draw} custom={0} x={BODY.x} y={BODY.y} width={w} height={BODY.h} fill="none" stroke="currentColor" strokeWidth="2" />
              {/* Top cap */}
              <motion.path variants={draw} custom={1} d={`M${BODY.x - 8} ${BODY.y} h${w + 16} v-12 h-${w + 16} Z`} fill="none" stroke="currentColor" strokeWidth="1.6" />
              {/* Base plinth + feet */}
              <motion.path
                variants={draw}
                custom={1}
                d={`M${BODY.x - 4} ${BODY.y + BODY.h} h${w + 8} v16 h-${w + 8} Z M${BODY.x + 10} ${BODY.y + BODY.h + 16} v10 h18 v-10 M${BODY.x + w - 28} ${BODY.y + BODY.h + 16} v10 h18 v-10`}
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
              />
              <Doors n={doors} w={w} />

              {/* Dimensions */}
              <Dim x1={BODY.x} y1={BODY.y + BODY.h + 54} x2={BODY.x + w} y2={BODY.y + BODY.h + 54} label={variant === "custom" ? `W · ${t.yourSize}` : "W"} />
              <Dim x1={BODY.x + w + 34} y1={BODY.y - 12} x2={BODY.x + w + 34} y2={BODY.y + BODY.h + 26} label={variant === "custom" ? `H · ${t.yourSize}` : "H"} vertical />

              {variant === "custom" && (
                <motion.g
                  className="text-forge"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: [0, 1, 0.5, 1] }}
                  transition={{ delay: 1.1, duration: 1.4 }}
                >
                  <rect x={BODY.x - 18} y={BODY.y - 28} width={w + 36} height={BODY.h + 72} fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="6 6" />
                </motion.g>
              )}
            </g>
          </motion.svg>
        </AnimatePresence>
      </div>

      {/* Caption */}
      <div className="relative z-10 border-t border-line px-5 py-4 sm:px-6">
        <AnimatePresence mode="wait">
          <motion.p
            key={variant}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.3 }}
            className="text-sm text-ink/85"
            aria-live="polite"
          >
            {active.caption}
          </motion.p>
        </AnimatePresence>
      </div>
    </div>
  );
}
