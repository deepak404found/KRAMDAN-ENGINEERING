"use client";

import { ArrowRight, CheckCircle2 } from "lucide-react";
import { useId, useState, type FormEvent } from "react";
import { BRAND_NAME } from "@/config/site";
import { WhatsAppIcon } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import { fill } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { hasWhatsApp, whatsappUrl, type WaText } from "@/lib/whatsapp";

type Fields = { name: string; phone: string; service: string; message: string };
type Errors = Partial<Record<keyof Fields, string>>;
type FormText = Dictionary["form"];

function validate(f: Fields, t: FormText): Errors {
  const e: Errors = {};
  if (f.name.trim().length < 2) e.name = t.errors.name;
  const digits = f.phone.replace(/\D/g, "");
  if (digits.length < 10 || digits.length > 13) e.phone = t.errors.phone;
  if (!f.service) e.service = t.errors.service;
  if (f.message.trim().length < 10) e.message = t.errors.message;
  return e;
}

export function EnquiryForm({ t, wa }: { t: FormText; wa: WaText }) {
  const uid = useId();
  const [fields, setFields] = useState<Fields>({ name: "", phone: "", service: "", message: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  const message = () =>
    fill(wa.form, {
      brand: BRAND_NAME,
      name: fields.name.trim(),
      phone: fields.phone.trim(),
      service: fields.service,
      message: fields.message.trim(),
    });

  const set = (k: keyof Fields) => (e: { target: { value: string } }) => {
    setFields((f) => ({ ...f, [k]: e.target.value }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const errs = validate(fields, t);
    setErrors(errs);
    const firstKey = Object.keys(errs)[0];
    if (firstKey) {
      document.getElementById(`${uid}-${firstKey}`)?.focus();
      return;
    }
    if (hasWhatsApp) window.open(whatsappUrl(message()), "_blank", "noopener,noreferrer");
    setSent(true);
  };

  const fieldCls = (k: keyof Fields) =>
    cn(
      "peer w-full border-0 border-b bg-transparent px-0 pt-7 pb-3 text-base text-ink outline-none transition-colors placeholder:text-transparent focus:border-forge",
      errors[k] ? "border-red-400" : "border-line-strong",
    );
  const labelCls =
    "pointer-events-none absolute top-1 left-0 font-mono text-[0.68rem] tracking-[0.16em] text-muted uppercase";

  const err = (k: keyof Fields) =>
    errors[k] ? (
      <p id={`${uid}-${k}-err`} role="alert" className="mt-2 text-sm text-red-300">
        {errors[k]}
      </p>
    ) : null;

  if (sent) {
    return (
      <div className="flex h-full flex-col items-start justify-center gap-5 border border-line bg-card/40 p-8 sm:p-10" role="status">
        <CheckCircle2 className="h-10 w-10 text-forge" aria-hidden="true" />
        <h3 className="font-display text-2xl font-semibold">{hasWhatsApp ? t.sentTitle : t.sentTitleNoWa}</h3>
        <p className="text-muted">{hasWhatsApp ? t.sentBody : t.sentBodyNoWa}</p>
        {hasWhatsApp && (
          <a
            href={whatsappUrl(message())}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center gap-2 bg-[#25D366] px-5 font-mono text-xs font-bold tracking-[0.14em] text-[#0b2e17] uppercase"
          >
            <WhatsAppIcon /> {t.openWhatsapp}
          </a>
        )}
        <button type="button" onClick={() => setSent(false)} className="tech-label underline underline-offset-4 hover:text-ink">
          {t.another}
        </button>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={onSubmit} aria-label={t.label} className="grid gap-8 border border-line bg-card/40 p-6 sm:p-10">
      <div className="grid gap-8 sm:grid-cols-2">
        <div className="relative">
          <input id={`${uid}-name`} name="name" autoComplete="name" placeholder={t.name} value={fields.name} onChange={set("name")} aria-invalid={!!errors.name} aria-describedby={errors.name ? `${uid}-name-err` : undefined} className={fieldCls("name")} />
          <label htmlFor={`${uid}-name`} className={labelCls}>{t.name} *</label>
          {err("name")}
        </div>
        <div className="relative">
          <input id={`${uid}-phone`} name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder={t.phone} value={fields.phone} onChange={set("phone")} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? `${uid}-phone-err` : undefined} className={fieldCls("phone")} />
          <label htmlFor={`${uid}-phone`} className={labelCls}>{t.phone} *</label>
          {err("phone")}
        </div>
      </div>

      <fieldset aria-describedby={errors.service ? `${uid}-service-err` : undefined}>
        <legend className="font-mono text-[0.68rem] tracking-[0.16em] text-muted uppercase">{t.service} *</legend>
        <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {t.services.map((s, i) => (
            <label
              key={s}
              className={cn(
                "flex min-h-12 cursor-pointer items-center justify-center border px-3 text-center text-sm transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-forge",
                fields.service === s ? "border-forge bg-forge/10 text-ink" : "border-line-strong text-muted hover:border-ink hover:text-ink",
              )}
            >
              <input
                id={i === 0 ? `${uid}-service` : undefined}
                type="radio"
                name="service"
                value={s}
                checked={fields.service === s}
                onChange={set("service")}
                className="sr-only"
              />
              {s}
            </label>
          ))}
        </div>
        {err("service")}
      </fieldset>

      <div className="relative">
        <textarea id={`${uid}-message`} name="message" rows={4} placeholder={t.message} value={fields.message} onChange={set("message")} aria-invalid={!!errors.message} aria-describedby={errors.message ? `${uid}-message-err` : undefined} className={cn(fieldCls("message"), "resize-y")} />
        <label htmlFor={`${uid}-message`} className={labelCls}>{t.message} *</label>
        {err("message")}
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-xs text-xs text-muted">{t.note}</p>
        <button type="submit" className="group inline-flex min-h-13 items-center justify-center gap-3 bg-forge px-7 font-mono text-[0.78rem] font-bold tracking-[0.14em] text-bg uppercase transition-colors hover:bg-ink">
          {t.submit} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </button>
      </div>
    </form>
  );
}
