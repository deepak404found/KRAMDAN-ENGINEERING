"use client";

import { motion, useScroll, useSpring } from "motion/react";
import { useRef } from "react";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { fill } from "@/i18n/config";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { EASE_OUT } from "@/lib/utils";

export function Process({ t }: { t: Dictionary }) {
  const p = t.process;
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 55%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });

  return (
    <section aria-labelledby="process-title" className="section-pad relative">
      <div className="container-fw">
        <SectionHeading
          id="process-title"
          index="05"
          label={p.label}
          align="split"
          title={p.title}
          intro={p.intro}
        />

        <div ref={ref} className="relative mt-16 lg:mt-24">
          {/* Track: vertical on mobile, horizontal on desktop */}
          <span className="absolute top-0 bottom-0 left-[1.4rem] w-px bg-line lg:top-[1.4rem] lg:right-0 lg:bottom-auto lg:left-0 lg:h-px lg:w-auto" aria-hidden="true" />
          <motion.span
            className="absolute top-0 bottom-0 left-[1.4rem] w-px origin-top bg-forge lg:hidden"
            style={{ scaleY: progress }}
            aria-hidden="true"
          />
          <motion.span
            className="absolute top-[1.4rem] right-0 left-0 hidden h-px origin-left bg-forge lg:block"
            style={{ scaleX: progress }}
            aria-hidden="true"
          />

          <ol className="relative grid gap-0 lg:grid-cols-4 lg:gap-8">
          {p.steps.map((s, i) => (
            <motion.li
              key={s.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-15% 0px" }}
              transition={{ duration: 0.8, ease: EASE_OUT, delay: i * 0.12 }}
              className="relative grid grid-cols-[2.8rem_1fr] gap-x-6 pb-12 last:pb-0 lg:block lg:pb-0"
            >
              <span className="relative z-10 flex h-[2.8rem] w-[2.8rem] items-center justify-center border border-line-strong bg-bg font-mono text-sm text-forge">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="lg:mt-10 lg:border-l lg:border-line lg:pl-6">
                <p className="tech-label">{fill(p.stage, { n: String(i + 1) })}</p>
                <h3 className="mt-3 font-display text-xl font-semibold sm:text-2xl">{s.title}</h3>
                <p className="mt-3 text-[0.95rem] text-muted">{s.description}</p>
              </div>
            </motion.li>
          ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
