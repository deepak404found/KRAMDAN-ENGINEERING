import { Clock, MapPin, Phone, ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import {
  BUSINESS_ADDRESS,
  BUSINESS_HOURS,
  BUSINESS_PHONE,
  GOOGLE_MAPS_URL,
  WHATSAPP_NUMBER,
} from "@/config/site";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { Reveal } from "@/components/ui/Reveal";
import { WhatsAppIcon } from "@/components/ui/Button";
import { generalMessage, telUrl, waLinkProps } from "@/lib/whatsapp";
import type { Dictionary } from "@/i18n/dictionaries/en";

function Row({ icon, label, children }: { icon: ReactNode; label: string; children: ReactNode }) {
  return (
    <li className="grid grid-cols-[2.75rem_1fr] items-start gap-4 border-b border-line py-5">
      <span className="flex h-11 w-11 items-center justify-center border border-line-strong text-steel" aria-hidden="true">
        {icon}
      </span>
      <div>
        <p className="tech-label text-[0.62rem]">{label}</p>
        <div className="mt-1 text-ink">{children}</div>
      </div>
    </li>
  );
}

export function Contact({ t }: { t: Dictionary }) {
  const c = t.contact;
  return (
    <section id="contact" aria-labelledby="contact-title" className="section-pad grain relative overflow-hidden bg-bg-2">
      <div className="blueprint pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />
      <div className="container-fw relative z-10 grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <Reveal>
            <p className="tech-label mb-5 flex items-center gap-3">
              <span className="text-forge">[ 08 ]</span>
              <span className="h-px w-8 bg-line-strong" />
              {c.label}
            </p>
            <h2 id="contact-title" className="text-display-lg font-bold">
              {c.titleA}
              <span className="text-forge">{c.titleHot}</span>
            </h2>
            <p className="mt-6 max-w-md text-muted">
              {c.intro}
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <ul className="mt-10 border-t border-line">
              <Row icon={<Phone className="h-4 w-4" />} label={c.phone}>
                <a href={telUrl()} className="hover:text-forge">{BUSINESS_PHONE || t.placeholder.phone}</a>
              </Row>
              <Row icon={<WhatsAppIcon />} label={c.whatsapp}>
                <a {...waLinkProps(generalMessage(t.wa))} className="hover:text-forge">{WHATSAPP_NUMBER ? `+${WHATSAPP_NUMBER}` : t.placeholder.whatsapp}</a>
              </Row>
              <Row icon={<MapPin className="h-4 w-4" />} label={c.workshop}>
                <address className="not-italic">{BUSINESS_ADDRESS || t.placeholder.address}</address>
                {GOOGLE_MAPS_URL && (
                  <a href={GOOGLE_MAPS_URL} target="_blank" rel="noopener noreferrer" className="tech-label mt-2 inline-flex items-center gap-1 text-forge hover:underline">
                    {c.maps} <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </a>
                )}
              </Row>
              <Row icon={<Clock className="h-4 w-4" />} label={c.hours}>
                {BUSINESS_HOURS ? c.hoursValue : t.placeholder.hours}
              </Row>
            </ul>
          </Reveal>
        </div>

        <Reveal delay={0.15} className="lg:col-span-7">
          <EnquiryForm t={t.form} wa={t.wa} />
        </Reveal>
      </div>
    </section>
  );
}
