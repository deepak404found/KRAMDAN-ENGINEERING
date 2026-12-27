"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowDown, ArrowRight } from "lucide-react";
import { useRef } from "react";
import { images } from "@/config/images";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { ButtonLink, WhatsAppIcon } from "@/components/ui/Button";
import { EASE_OUT } from "@/lib/utils";
import { generalMessage, waLinkProps } from "@/lib/whatsapp";

export function Hero({ t }: { t: Dictionary }) {
  const lines = t.hero.lines;
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "18%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "-12%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section
      id="top"
      ref={ref}
      aria-labelledby="hero-title"
      className="grain relative flex min-h-[100svh] items-end overflow-hidden bg-bg"
    >
      {/* Photo with controlled zoom + parallax */}
      <motion.div className="absolute inset-0 -z-0" style={{ y: imgY }}>
        <motion.div
          className="absolute inset-0"
          initial={{ scale: 1.18 }}
          animate={{ scale: 1.04 }}
          transition={{ duration: 2.8, ease: EASE_OUT }}
        >
          <Image
            src={images.hero.src}
            alt={images.hero.alt}
            fill
            preload
            sizes="100vw"
            quality={75}
            className="photo-grade object-cover"
            style={{ objectPosition: images.hero.position }}
          />
        </motion.div>
      </motion.div>

      {/* Cinematic grade */}
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(16,18,20,.72)_0%,rgba(16,18,20,.25)_35%,rgba(16,18,20,.55)_65%,#101214_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_45%,rgba(240,120,36,.16),transparent_55%)]" />
      <div className="absolute inset-y-0 left-0 w-2/3 bg-[linear-gradient(90deg,rgba(16,18,20,.85),transparent)]" />

      {/* Frame marks */}
      <div className="pointer-events-none absolute inset-x-0 top-24 z-10 hidden lg:block" aria-hidden="true">
        <div className="container-fw flex justify-between">
          <span className="tech-label">{t.hero.frameLeft}</span>
          <span className="tech-label">{t.hero.frameRight}</span>
        </div>
      </div>

      <motion.div style={{ y: contentY, opacity: fade }} className="container-fw relative z-10 pt-36 pb-24 sm:pb-28 lg:pb-32">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8, ease: EASE_OUT }}
          className="tech-label mb-7 flex flex-wrap items-center gap-x-3 gap-y-2 text-steel"
        >
          <span className="inline-block h-2 w-2 bg-forge" aria-hidden="true" />
          {t.hero.tag1}
          <span className="text-forge" aria-hidden="true">|</span>
          {t.hero.tag2}
        </motion.p>

        <h1 id="hero-title" className="text-display-xl max-w-[14ch] font-extrabold">
          <span className="sr-only">{t.hero.full}</span>
          {lines.map((line, li) => (
            <span key={li} className="block overflow-hidden pb-[0.06em]" aria-hidden="true">
              <motion.span
                className="block"
                initial={{ y: "110%" }}
                animate={{ y: "0%" }}
                transition={{ delay: 0.45 + li * 0.14, duration: 1.05, ease: EASE_OUT }}
              >
                {line.map((w, wi) => (
                  <span key={wi} className={"hot" in w && w.hot ? "text-forge" : undefined}>{w.text}</span>
                ))}
              </motion.span>
            </span>
          ))}
        </h1>

        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-end">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.95, duration: 0.9, ease: EASE_OUT }}
            className="max-w-xl text-base text-ink/80 sm:text-lg lg:col-span-6"
          >
            {t.hero.description}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.9, ease: EASE_OUT }}
            className="flex flex-col gap-3 sm:flex-row lg:col-span-6 lg:justify-end"
          >
            <ButtonLink href="#services" icon={<ArrowRight className="h-4 w-4" />}>{t.hero.ctaServices}</ButtonLink>
            <ButtonLink variant="whatsapp" {...waLinkProps(generalMessage(t.wa))} icon={<WhatsAppIcon />}>{t.hero.ctaWhatsapp}</ButtonLink>
          </motion.div>
        </div>
      </motion.div>

      {/* Bottom rail */}
      <div className="absolute inset-x-0 bottom-0 z-10 border-t border-line">
        <div className="container-fw flex h-14 items-center justify-between pr-24 sm:pr-28">
          <span className="tech-label hidden sm:block">{t.brand.descriptor}</span>
          <a href="#services" className="group flex items-center gap-3" aria-label={t.hero.scrollLabel}>
            <span className="tech-label transition-colors group-hover:text-ink">{t.hero.scroll}</span>
            <span className="relative h-8 w-px overflow-hidden bg-line-strong" aria-hidden="true">
              <span className="absolute inset-x-0 top-0 h-1/2 animate-scroll-cue bg-forge" />
            </span>
            <ArrowDown className="h-3.5 w-3.5 text-muted sm:hidden" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
