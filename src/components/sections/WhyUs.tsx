import Image from "next/image";
import { Ruler, Wrench, Shield, UserRound, Factory, type LucideIcon } from "lucide-react";
import { images } from "@/config/images";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { Reveal } from "@/components/ui/Reveal";

const icons: LucideIcon[] = [Ruler, Wrench, Shield, UserRound, Factory];

export function WhyUs({ t }: { t: Dictionary }) {
  const w0 = t.why;
  return (
    <section aria-labelledby="why-title" className="section-pad brushed grain relative overflow-hidden">
      <div className="container-fw relative z-10 grid gap-14 lg:grid-cols-12 lg:gap-16">
        {/* Sticky left column */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <Reveal>
              <p className="tech-label mb-5 flex items-center gap-3">
                <span className="text-forge">[ 04 ]</span>
                <span className="h-px w-8 bg-line-strong" />
                {w0.label}
              </p>
              <h2 id="why-title" className="text-display-lg font-bold">
                {w0.titleA}
                <span className="text-forge">{w0.titleHot}</span>
              </h2>
              <p className="mt-6 max-w-md text-muted">
                {w0.intro}
              </p>
            </Reveal>
            <Reveal delay={0.15} className="brackets relative mt-10 hidden aspect-[4/3] overflow-hidden lg:block">
              <Image
                src={images.toolWall.src}
                alt={images.toolWall.alt}
                fill
                sizes="40vw"
                className="photo-grade object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-bg/60 to-transparent" />
            </Reveal>
          </div>
        </div>

        {/* Numbered list */}
        <ol className="border-t border-line lg:col-span-7">
          {w0.items.map((w, i) => {
            const Icon = icons[i];
            return (
              <Reveal as="li" key={w.title} delay={i * 0.05} className="group relative border-b border-line">
                <div className="grid grid-cols-[auto_1fr] gap-x-5 gap-y-2 py-8 sm:grid-cols-[4.5rem_1fr_auto] sm:items-center sm:gap-x-8 sm:py-10">
                  <span className="font-display text-4xl font-extrabold text-ink/15 transition-colors duration-500 group-hover:text-forge sm:text-5xl">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-semibold sm:text-2xl">{w.title}</h3>
                    <p className="mt-2 max-w-lg text-[0.95rem] text-muted">{w.description}</p>
                  </div>
                  <span className="col-start-2 flex h-12 w-12 items-center justify-center border border-line-strong text-steel transition-all duration-500 group-hover:rotate-90 group-hover:border-forge group-hover:text-forge sm:col-start-auto">
                    <Icon className="h-5 w-5 transition-transform duration-500 group-hover:-rotate-90" aria-hidden="true" strokeWidth={1.5} />
                  </span>
                </div>
                <span className="absolute bottom-[-1px] left-0 h-px w-full origin-left scale-x-0 bg-forge transition-transform duration-700 ease-[var(--ease-forge)] group-hover:scale-x-100" aria-hidden="true" />
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
