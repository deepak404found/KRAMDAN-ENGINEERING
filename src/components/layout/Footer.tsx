import { Logo } from "@/components/ui/Logo";
import {
  BRAND_NAME,
  BUSINESS_ADDRESS,
  BUSINESS_LOCATION,
  BUSINESS_PHONE,
  NAV_LINKS,
  WHATSAPP_NUMBER,
} from "@/config/site";
import { servicePanels } from "@/content/services";
import { generalMessage, telUrl, waLinkProps } from "@/lib/whatsapp";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { fill } from "@/i18n/config";

async function CopyrightYear() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}

export function Footer({ t }: { t: Dictionary }) {
  const f = t.footer;
  const inCity = BUSINESS_LOCATION ? fill(t.about.inCity, { city: t.place.city }) : "";
  return (
    <footer className="brushed grain border-t border-line">
      <div className="container-fw relative z-10 pt-20 pb-10">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo sub={t.brand.logoSub} />
            <p className="mt-6 max-w-sm text-sm text-muted">
              {fill(f.description, { inCity })}
            </p>
            <p className="mt-6 font-display text-lg font-semibold">{t.brand.tagline}</p>
          </div>

          <nav aria-label={f.navigate} className="lg:col-span-2">
            <h3 className="tech-label mb-5">{f.navigate}</h3>
            <ul className="space-y-3 text-sm">
              {NAV_LINKS.map((l) => (
                <li key={l.id}>
                  <a href={l.href} className="text-muted transition-colors hover:text-ink">{t.nav[l.key]}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <h3 className="tech-label mb-5">{f.services}</h3>
            <ul className="space-y-3 text-sm">
              {servicePanels.flatMap((p, pi) =>
                t.services.panels[pi].items.slice(0, 3).map((s) => (
                  <li key={s}>
                    <a href={p.href} className="text-muted transition-colors hover:text-ink">{s}</a>
                  </li>
                )),
              )}
            </ul>
          </div>

          <address className="not-italic lg:col-span-3">
            <h3 className="tech-label mb-5">{f.contact}</h3>
            <ul className="space-y-3 text-sm text-muted">
              <li>
                <span className="tech-label mr-2 text-[0.62rem]">{f.tel}</span>
                <a href={telUrl()} className="transition-colors hover:text-ink">{BUSINESS_PHONE || t.placeholder.phone}</a>
              </li>
              <li>
                <span className="tech-label mr-2 text-[0.62rem]">{f.wa}</span>
                <a {...waLinkProps(generalMessage(t.wa))} className="transition-colors hover:text-ink">{WHATSAPP_NUMBER ? `+${WHATSAPP_NUMBER}` : t.placeholder.whatsapp}</a>
              </li>
              <li>
                <span className="tech-label mr-2 text-[0.62rem]">{f.addr}</span>
                {BUSINESS_ADDRESS || t.placeholder.address}
              </li>
            </ul>
          </address>
        </div>

        <div className="ticks mt-16 opacity-60" aria-hidden="true" />
        <div className="mt-6 flex flex-col gap-3 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© <CopyrightYear /> {BRAND_NAME}. {f.rights}</p>
          <p className="tech-label text-[0.62rem]">{f.photoNote}</p>
        </div>
      </div>
    </footer>
  );
}
