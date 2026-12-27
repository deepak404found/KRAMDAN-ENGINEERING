"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { servicePanels } from "@/content/services";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn, EASE_OUT } from "@/lib/utils";

export function ServicesIntro({ t }: { t: Dictionary }) {
  return (
    <section id="services" aria-labelledby="services-title" className="section-pad relative">
      <div className="blueprint pointer-events-none absolute inset-0 opacity-50" aria-hidden="true" />
      <div className="container-fw relative">
        <SectionHeading
          id="services-title"
          index="01"
          label={t.services.label}
          align="split"
          title={
            <>
              {t.services.title1}
              <br />
              <span className="text-steel">{t.services.title2}</span>
            </>
          }
          intro={t.services.intro}
        />

        <div className="mt-16 grid gap-5 lg:mt-20 lg:grid-cols-2 lg:gap-6">
          {servicePanels.map((p, i) => {
            const hot = p.accent === "forge";
            const copy = t.services.panels[i];
            return (
              <motion.article
                key={p.id}
                initial={{ opacity: 0, y: 48, clipPath: "inset(12% 0 0 0)" }}
                whileInView={{ opacity: 1, y: 0, clipPath: "inset(0% 0 0 0)" }}
                viewport={{ once: true, margin: "-10% 0px" }}
                transition={{ duration: 1, ease: EASE_OUT, delay: i * 0.12 }}
                className="group relative flex flex-col border border-line bg-bg-2"
              >
                {/* Image */}
                <div className="brackets relative aspect-[4/3] overflow-hidden sm:aspect-[16/10]">
                  <Image
                    src={p.image.src}
                    alt={p.image.alt}
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="photo-grade object-cover transition-transform duration-[1.4s] ease-[var(--ease-forge)] group-hover:scale-[1.05]"
                    style={{ objectPosition: p.image.position }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-bg-2 via-bg-2/10 to-transparent" />
                  <div
                    className={cn(
                      "absolute inset-0 mix-blend-color opacity-25",
                      hot ? "bg-forge/40" : "bg-agri/50",
                    )}
                    aria-hidden="true"
                  />
                  <div className="absolute top-5 left-5 z-10 flex items-center gap-3 sm:top-6 sm:left-6">
                    <span className={cn("tech-label px-2 py-1 text-bg", hot ? "bg-forge" : "bg-agri text-ink")}>{p.code}</span>
                  </div>
                  <span
                    className="absolute right-5 bottom-2 font-display text-[7rem] leading-none font-extrabold text-ink/8 sm:text-[9rem]"
                    aria-hidden="true"
                  >
                    0{i + 1}
                  </span>
                </div>

                {/* Body */}
                <div className="relative flex flex-1 flex-col p-6 sm:p-9">
                  <span
                    className={cn(
                      "absolute top-0 left-6 h-px w-16 origin-left transition-transform duration-700 group-hover:scale-x-[3] sm:left-9",
                      hot ? "bg-forge" : "bg-agri-soft",
                    )}
                    aria-hidden="true"
                  />
                  <h3 className="text-display-md font-bold">{copy.title}</h3>
                  <p className="mt-4 max-w-md text-muted">{copy.description}</p>

                  <ul className="mt-8 grid border-t border-line">
                    {copy.items.map((s, si) => (
                      <li key={s} className="flex items-center justify-between border-b border-line py-3.5 text-[0.95rem]">
                        <span>{s}</span>
                        <span className="tech-label text-[0.62rem]">{String(si + 1).padStart(2, "0")}</span>
                      </li>
                    ))}
                  </ul>

                  <a
                    href={p.href}
                    className={cn(
                      "group/cta mt-9 inline-flex min-h-11 items-center gap-3 self-start font-mono text-[0.78rem] font-bold tracking-[0.14em] uppercase",
                      hot ? "text-forge" : "text-agri-soft",
                    )}
                  >
                    {copy.cta}
                    <span className="flex h-9 w-9 items-center justify-center border border-current transition-transform duration-300 group-hover/cta:rotate-45">
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
