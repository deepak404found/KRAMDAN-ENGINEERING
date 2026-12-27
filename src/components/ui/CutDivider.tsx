"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils";

/**
 * Section divider inspired by a plasma/grinder cut: a hot spark travels
 * across a steel seam, leaving a glowing kerf that cools to grey.
 */
export function CutDivider({ label, className, tone = "forge" }: { label?: string; className?: string; tone?: "forge" | "agri" }) {
  const hot = tone === "forge" ? "#F07824" : "#8FB36B";
  return (
    <div className={cn("container-fw", className)} aria-hidden="true">
      <div className="relative flex items-center gap-4">
        {label && <span className="tech-label shrink-0">{label}</span>}
        <div className="relative h-px flex-1 overflow-visible bg-line">
          <motion.div
            className="absolute inset-y-0 left-0 origin-left"
            style={{ background: `linear-gradient(90deg, rgb(174 183 188 / .5), ${hot})`, width: "100%" }}
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 1.6, ease: [0.65, 0, 0.35, 1] }}
          />
          <motion.span
            className="absolute top-1/2 -mt-[3px] h-1.5 w-1.5 rounded-full"
            style={{ background: hot, boxShadow: `0 0 12px 3px ${hot}` }}
            initial={{ left: "0%", opacity: 0 }}
            whileInView={{ left: "100%", opacity: [0, 1, 1, 0] }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 1.6, ease: [0.65, 0, 0.35, 1] }}
          />
        </div>
        <span className="tech-label shrink-0 tabular-nums">± 0.5</span>
      </div>
    </div>
  );
}
