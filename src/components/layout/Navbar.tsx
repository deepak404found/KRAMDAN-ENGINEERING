"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { Menu, X, ArrowUpRight, Phone } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { NAV_LINKS, BUSINESS_PHONE, BRAND_NAME } from "@/config/site";
import { Logo } from "@/components/ui/Logo";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { fill, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { WhatsAppIcon } from "@/components/ui/Button";
import { cn, EASE_OUT } from "@/lib/utils";
import { generalMessage, telUrl, waLinkProps } from "@/lib/whatsapp";

export function Navbar({ t, lang }: { t: Dictionary; lang: Locale }) {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("top");
  const { scrollY } = useScroll();
  const drawerRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useMotionValueEvent(scrollY, "change", (y) => setSolid(y > 40));

  // Active section highlight
  useEffect(() => {
    // Sub-sections roll up to their nav item.
    const alias: Record<string, string> = { almirahs: "services", machinery: "services" };
    const ids = [...NAV_LINKS.map((l) => l.id), ...Object.keys(alias)];
    const els = ids.map((id) => document.getElementById(id)).filter((e): e is HTMLElement => !!e);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(alias[e.target.id] ?? e.target.id));
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const close = useCallback(() => {
    setOpen(false);
    toggleRef.current?.focus();
  }, []);

  // Drawer: scroll lock, Esc, focus trap
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const first = drawerRef.current?.querySelector<HTMLElement>("a,button");
    first?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "Tab" && drawerRef.current) {
        const f = drawerRef.current.querySelectorAll<HTMLElement>("a,button");
        const a = f[0];
        const z = f[f.length - 1];
        if (e.shiftKey && document.activeElement === a) {
          e.preventDefault();
          z.focus();
        } else if (!e.shiftKey && document.activeElement === z) {
          e.preventDefault();
          a.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, close]);

  return (
    <>
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-[56] transition-[background-color,border-color,backdrop-filter] duration-500",
        solid || open ? "border-b border-line bg-bg/92 backdrop-blur-md" : "border-b border-transparent bg-transparent",
      )}
    >
      <nav aria-label="Primary" className="container-fw flex h-18 items-center justify-between gap-6 lg:h-20">
        <a href="#top" aria-label={fill(t.nav.backToTop, { brand: BRAND_NAME })} className="shrink-0">
          <Logo sub={t.brand.logoSub} />
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((l) => (
            <li key={l.id}>
              <a
                href={l.href}
                aria-current={active === l.id ? "true" : undefined}
                className={cn(
                  "relative px-4 py-2 text-[0.9rem] transition-colors",
                  active === l.id ? "text-ink" : "text-muted hover:text-ink",
                )}
              >
                {t.nav[l.key]}
                {active === l.id && (
                  <motion.span layoutId="nav-active" className="absolute inset-x-4 -bottom-0.5 h-px bg-forge" transition={{ duration: 0.4, ease: EASE_OUT }} />
                )}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <LanguageSwitcher lang={lang} label={t.common.language} switchTo={t.common.switchTo} />
          <a
            href="#contact"
            className="hidden min-h-11 items-center gap-2 bg-forge px-5 font-mono text-[0.75rem] font-bold tracking-[0.14em] text-bg uppercase transition-colors hover:bg-ink sm:inline-flex"
          >
            {t.common.getQuote} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
            className="inline-flex h-11 w-11 items-center justify-center border border-line-strong text-ink lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>
    </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            ref={drawerRef}
            role="dialog"
            aria-modal="true"
            aria-label={t.nav.menu}
            className="brushed fixed inset-x-0 top-18 bottom-0 z-[55] overflow-y-auto border-t border-line lg:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.5, ease: EASE_OUT }}
          >
            <div className="container-fw flex min-h-full flex-col py-8">
              <ul className="flex flex-col">
                {NAV_LINKS.map((l, i) => (
                  <motion.li
                    key={l.id}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + i * 0.05, duration: 0.5, ease: EASE_OUT }}
                    className="border-b border-line"
                  >
                    <a href={l.href} onClick={() => setOpen(false)} className="flex items-baseline justify-between py-5">
                      <span className="font-display text-3xl font-semibold">{t.nav[l.key]}</span>
                      <span className="tech-label">0{i + 1}</span>
                    </a>
                  </motion.li>
                ))}
              </ul>
              <div className="mt-auto grid gap-3 pt-10">
                <LanguageSwitcher lang={lang} label={t.common.language} switchTo={t.common.switchTo} size="lg" />
                <a href="#contact" onClick={() => setOpen(false)} className="flex min-h-13 items-center justify-center gap-2 bg-forge font-mono text-sm font-bold tracking-[0.14em] text-bg uppercase">
                  {t.common.getQuote} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <div className="grid grid-cols-2 gap-3">
                  <a {...waLinkProps(generalMessage(t.wa))} onClick={() => setOpen(false)} className="flex min-h-13 items-center justify-center gap-2 border border-line-strong font-mono text-xs tracking-[0.12em] uppercase">
                    <WhatsAppIcon /> {t.common.whatsapp}
                  </a>
                  <a href={telUrl()} onClick={() => setOpen(false)} className="flex min-h-13 items-center justify-center gap-2 border border-line-strong font-mono text-xs tracking-[0.12em] uppercase">
                    <Phone className="h-4 w-4" aria-hidden="true" /> {t.common.call}
                  </a>
                </div>
                <p className="tech-label pt-2 text-center">{BUSINESS_PHONE || t.placeholder.phone}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
