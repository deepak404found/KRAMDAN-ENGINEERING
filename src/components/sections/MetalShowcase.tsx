import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { almirahTileImages } from "@/content/services";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { AlmirahBlueprint } from "@/components/ui/AlmirahBlueprint";
import { ButtonLink, WhatsAppIcon } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import { enquiryMessage, waLinkProps } from "@/lib/whatsapp";
import { fill } from "@/i18n/config";

/** Bento layout for the workshop photo tiles (desktop 12-col). */
const tiles = [
  { wrap: "lg:col-span-6 lg:row-span-2", img: "aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[460px]", sizes: "(min-width: 1024px) 50vw, 100vw" },
  { wrap: "lg:col-span-6", img: "aspect-[16/9]", sizes: "(min-width: 1024px) 50vw, 100vw" },
  { wrap: "sm:col-span-1 lg:col-span-3", img: "aspect-[4/3] lg:aspect-[5/4]", sizes: "(min-width: 1024px) 25vw, 50vw" },
  { wrap: "sm:col-span-1 lg:col-span-3", img: "aspect-[4/3] lg:aspect-[5/4]", sizes: "(min-width: 1024px) 25vw, 50vw" },
];

export function MetalShowcase({ t }: { t: Dictionary }) {
  const a = t.almirah;
  return (
    <section id="almirahs" aria-labelledby="almirah-title" className="section-pad relative bg-bg">
      <div className="container-fw">
        <SectionHeading
          id="almirah-title"
          index="02"
          label={a.label}
          align="split"
          title={
            <>
              {a.titleA}
              <span className="text-forge">{a.titleHot}</span>
              {a.titleB}
            </>
          }
          intro={a.intro}
        />

        {/* Drawing + services */}
        <div className="mt-16 grid gap-10 lg:mt-20 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-7">
            <AlmirahBlueprint t={a.blueprint} className="h-full min-h-[560px]" />
          </Reveal>

          <div className="flex flex-col lg:col-span-5">
            <ol className="border-t border-line">
              {a.services.map((s, i) => (
                <Reveal as="li" key={s.title} delay={i * 0.05} className="group relative border-b border-line">
                  <a
                    {...waLinkProps(enquiryMessage(t.wa, s.topic))}
                    className="grid grid-cols-[2.5rem_1fr_auto] items-start gap-4 py-5 sm:py-6"
                    aria-label={fill(t.common.enquireAbout, { item: s.title })}
                  >
                    <span className="pt-1 font-mono text-xs text-forge">{String(i + 1).padStart(2, "0")}</span>
                    <span>
                      <span className="block font-display text-lg font-semibold sm:text-xl">{s.title}</span>
                      <span className="mt-1.5 block text-sm text-muted">{s.description}</span>
                    </span>
                    <span className="mt-1 flex h-9 w-9 items-center justify-center border border-line-strong text-muted transition-all duration-300 group-hover:rotate-45 group-hover:border-forge group-hover:text-forge">
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </a>
                  <span className="absolute bottom-[-1px] left-0 h-px w-full origin-left scale-x-0 bg-forge transition-transform duration-700 ease-[var(--ease-forge)] group-hover:scale-x-100" aria-hidden="true" />
                </Reveal>
              ))}
            </ol>

            <Reveal delay={0.2} className="mt-8 border-l-2 border-forge pl-5">
              <p className="text-ink/90">{a.promptTitle}</p>
              <p className="mt-1 text-sm text-muted">{a.promptBody}</p>
            </Reveal>
            <Reveal delay={0.25} className="mt-6">
              <ButtonLink {...waLinkProps(enquiryMessage(t.wa, a.ctaTopic))} icon={<WhatsAppIcon />}>
                {a.cta}
              </ButtonLink>
            </Reveal>
          </div>
        </div>

        {/* From the workshop */}
        <div className="mt-20 flex items-center gap-4 lg:mt-28">
          <span className="tech-label shrink-0">{a.fromWorkshop}</span>
          <span className="h-px flex-1 bg-line" aria-hidden="true" />
        </div>
        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-12 lg:gap-6">
          {a.tiles.map((item, i) => {
            const image = almirahTileImages[i];
            return (
            <Reveal as="li" key={item.title} delay={(i % 2) * 0.08} className={cn("flex flex-col", i < 2 && "sm:col-span-2", tiles[i].wrap)}>
              <article className="group flex h-full flex-col">
                <div className={cn("relative overflow-hidden bg-card", tiles[i].img)}>
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes={tiles[i].sizes}
                    className="photo-grade object-cover transition-transform duration-[1.4s] ease-[var(--ease-forge)] group-hover:scale-[1.06]"
                    style={{ objectPosition: image.position }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-bg/85 via-bg/10 to-transparent" />
                  <span className="tech-label absolute top-4 left-4 bg-bg/70 px-2 py-1 text-[0.6rem] text-steel backdrop-blur-sm">
                    M—{String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-6">
                    <div>
                      <h3 className="font-display text-lg font-semibold sm:text-xl">{item.title}</h3>
                      <p className={cn("mt-1 max-w-sm text-sm text-ink/75", i > 1 && "lg:hidden xl:block")}>{item.description}</p>
                    </div>
                    <a
                      {...waLinkProps(enquiryMessage(t.wa, item.topic))}
                      className="flex h-11 w-11 shrink-0 items-center justify-center border border-ink/40 bg-bg/40 backdrop-blur-sm transition-colors hover:border-forge hover:text-forge"
                      aria-label={fill(t.common.enquireAbout, { item: item.title })}
                    >
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
            );
          })}
        </ul>
        <p className="tech-label mt-4 text-[0.6rem]">{a.stockNote}</p>
      </div>
    </section>
  );
}
