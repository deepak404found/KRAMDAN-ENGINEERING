import Image from "next/image";
import { images } from "@/config/images";
import { Reveal } from "@/components/ui/Reveal";
import { BUSINESS_LOCATION, ESTABLISHED_YEAR } from "@/config/site";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { fill } from "@/i18n/config";

export function About({ t }: { t: Dictionary }) {
  const a = t.about;
  const inCity = BUSINESS_LOCATION ? fill(a.inCity, { city: t.place.city }) : "";
  return (
    <section id="about" aria-labelledby="about-title" className="section-pad relative overflow-hidden">
      <div className="container-fw grid gap-14 lg:grid-cols-12 lg:gap-12">
        {/* Image composition */}
        <div className="relative lg:col-span-6">
          <Reveal className="brackets relative aspect-[4/3] overflow-hidden sm:aspect-[16/10] lg:aspect-[4/3]">
            <Image
              src={images.aboutMain.src}
              alt={images.aboutMain.alt}
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="photo-grade object-cover"
              style={{ objectPosition: images.aboutMain.position }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-bg/50 to-transparent" />
            {images.aboutMain.real && (
              <span className="tech-label absolute bottom-4 left-4 z-10 bg-forge px-2 py-1 text-[0.6rem] text-bg">{t.common.ourWorkshop}</span>
            )}
          </Reveal>
          <Reveal
            delay={0.2}
            className="absolute -bottom-24 right-4 hidden aspect-[3/4] w-[28%] overflow-hidden border-8 border-bg sm:block lg:-right-8"
          >
            <Image src={images.aboutDetail.src} alt={images.aboutDetail.alt} fill sizes="20vw" className="object-cover grayscale" />
          </Reveal>
          <span className="tech-label absolute top-5 -left-1 hidden origin-top-left -rotate-90 translate-y-40 lg:block" aria-hidden="true">
            {a.fig}
          </span>
        </div>

        {/* Story */}
        <div className="flex flex-col justify-center lg:col-span-5 lg:col-start-8">
          <Reveal>
            <p className="tech-label mb-5 flex items-center gap-3">
              <span className="text-forge">[ 07 ]</span>
              <span className="h-px w-8 bg-line-strong" />
              {a.label}
            </p>
            <h2 id="about-title" className="text-display-lg font-bold">
              {a.titleA}
              <span className="text-steel">{a.titleB}</span>
            </h2>
          </Reveal>

          <Reveal delay={0.1} className="mt-8 space-y-5 text-muted">
            <p>{fill(a.p1, { inCity })}</p>
            <p>{a.p2}</p>
          </Reveal>

          {ESTABLISHED_YEAR && (
            <Reveal delay={0.15} className="mt-8 flex items-baseline gap-4">
              <span className="font-display text-5xl font-extrabold text-forge">{ESTABLISHED_YEAR}</span>
              <span className="tech-label">{a.established}{BUSINESS_LOCATION ? ` · ${t.place.city}` : ""}</span>
            </Reveal>
          )}

          <Reveal delay={0.2} className="mt-8 grid grid-cols-2 border-t border-line">
            <div className="border-r border-line py-6 pr-6">
              <p className="tech-label text-forge">{a.col1Title}</p>
              <p className="mt-2 text-sm text-ink/85">{a.col1Body}</p>
            </div>
            <div className="py-6 pl-6">
              <p className="tech-label text-agri-soft">{a.col2Title}</p>
              <p className="mt-2 text-sm text-ink/85">{a.col2Body}</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
