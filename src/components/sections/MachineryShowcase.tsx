import Image from "next/image";
import { images } from "@/config/images";
import { machineryCardImages } from "@/content/services";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { fill } from "@/i18n/config";
import { Reveal } from "@/components/ui/Reveal";
import { BeforeAfter } from "@/components/ui/BeforeAfter";
import { ButtonLink, WhatsAppIcon } from "@/components/ui/Button";
import { enquiryMessage, waLinkProps } from "@/lib/whatsapp";

export function MachineryShowcase({ t }: { t: Dictionary }) {
  const m = t.machinery;
  return (
    <section id="machinery" aria-labelledby="machinery-title" className="relative bg-[#141815]">
      {/* Full-bleed field band */}
      <div className="grain relative flex min-h-[78svh] items-end overflow-hidden">
        <Image
          src={images.machineryBand.src}
          alt={images.machineryBand.alt}
          fill
          sizes="100vw"
          className="photo-grade object-cover"
          style={{ objectPosition: images.machineryBand.position }}
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,#101214_0%,rgba(20,24,21,.35)_30%,rgba(20,24,21,.55)_70%,#141815_100%)]" />
        <div className="absolute inset-0 bg-agri/15 mix-blend-multiply" aria-hidden="true" />

        <div className="container-fw relative z-10 pt-40 pb-16 sm:pb-20">
          <Reveal>
            <p className="tech-label mb-5 flex items-center gap-3">
              <span className="text-agri-soft">[ 03 ]</span>
              <span className="h-px w-8 bg-line-strong" />
              {m.label}
            </p>
            <h2 id="machinery-title" className="text-display-lg max-w-[16ch] font-bold">
              {m.titleA}
              <span className="text-agri-soft">{m.titleHot}</span>
            </h2>
          </Reveal>
          <Reveal delay={0.12} className="mt-8 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <p className="max-w-lg text-ink/80">
              {m.intro}
            </p>
            <ButtonLink variant="agri" {...waLinkProps(enquiryMessage(t.wa, m.ctaTopic))} icon={<WhatsAppIcon />}>
              {m.cta}
            </ButtonLink>
          </Reveal>
        </div>
      </div>

      {/* Service cards — horizontal strip */}
      <div className="container-fw section-pad !pt-12">
        <ul className="grid gap-px border border-agri/25 bg-agri/25 sm:grid-cols-2 lg:grid-cols-4">
          {m.cards.map((card, i) => {
            const image = machineryCardImages[i];
            const s = { ...card, image };
            return (
            <Reveal as="li" key={s.title} delay={i * 0.07} className="group flex flex-col bg-[#141815]">
              <div className="relative aspect-[5/4] overflow-hidden">
                <Image
                  src={s.image.src}
                  alt={s.image.alt}
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  className="photo-grade object-cover transition-transform duration-[1.4s] ease-[var(--ease-forge)] group-hover:scale-[1.06]"
                  style={{ objectPosition: s.image.position }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#141815] to-transparent" />
                {s.image.real && (
                  <span className="tech-label absolute top-3 left-3 bg-agri px-2 py-1 text-[0.58rem] text-ink">{t.common.ourWorkshop}</span>
                )}
              </div>
              <div className="flex flex-1 flex-col p-6">
                <span className="tech-label text-agri-soft">A—{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 font-display text-xl font-semibold">{s.title}</h3>
                <p className="mt-2 flex-1 text-sm text-muted">{s.description}</p>
                <a
                  {...waLinkProps(enquiryMessage(t.wa, s.topic))}
                  className="mt-6 inline-flex min-h-11 items-center gap-2 self-start font-mono text-[0.7rem] tracking-[0.14em] text-agri-soft uppercase underline-offset-4 hover:underline"
                  aria-label={fill(m.askAboutLabel, { item: s.title })}
                >
                  <WhatsAppIcon className="h-3.5 w-3.5" /> {m.askAbout}
                </a>
              </div>
            </Reveal>
            );
          })}
        </ul>

        {/* Restoration story + before/after */}
        <div className="mt-20 grid gap-10 lg:mt-28 lg:grid-cols-12 lg:items-center lg:gap-16">
          <Reveal className="lg:col-span-5">
            <p className="tech-label text-agri-soft">{m.restoreLabel}</p>
            <h3 className="text-display-md mt-4 font-bold">{m.restoreTitle}</h3>
            <p className="mt-5 text-muted">
              {m.restoreBody}
            </p>
            <div className="mt-8 flex items-center gap-4 border-l-2 border-agri pl-4">
              <span className="tech-label text-[0.65rem]">{m.restoreHint}</span>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-7">
            <BeforeAfter t={{ before: m.before, after: m.after, slider: m.sliderLabel }} before={images.before} after={images.after} className="aspect-[4/3] border border-agri/25 sm:aspect-[16/10]" />
            <p className="tech-label mt-3 text-[0.6rem]">{m.restoreNote}</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
