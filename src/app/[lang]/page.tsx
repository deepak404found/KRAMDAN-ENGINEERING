import { notFound } from "next/navigation";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { Hero } from "@/components/sections/Hero";
import { ServicesIntro } from "@/components/sections/ServicesIntro";
import { MetalShowcase } from "@/components/sections/MetalShowcase";
import { MachineryShowcase } from "@/components/sections/MachineryShowcase";
import { WhyUs } from "@/components/sections/WhyUs";
import { Process } from "@/components/sections/Process";
import { Gallery } from "@/components/sections/Gallery";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { CutDivider } from "@/components/ui/CutDivider";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";

export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = await getDictionary(lang);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:bg-forge focus:px-4 focus:py-3 focus:font-mono focus:text-sm focus:text-bg"
      >
        {t.common.skip}
      </a>
      <Navbar t={t} lang={lang} />
      <main id="main">
        <Hero t={t} />
        <ServicesIntro t={t} />
        <CutDivider label="SEC 01 → 02" />
        <MetalShowcase t={t} />
        <MachineryShowcase t={t} />
        <WhyUs t={t} />
        <Process t={t} />
        <Gallery t={t} />
        <About t={t} />
        <CutDivider label="SEC 07 → 08" className="pb-px" />
        <Contact t={t} />
      </main>
      <Footer t={t} />
      <FloatingWhatsApp t={t} />
    </>
  );
}
