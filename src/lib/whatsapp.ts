import { BRAND_NAME, BUSINESS_PHONE, WHATSAPP_NUMBER } from "@/config/site";
import { fill } from "@/i18n/config";

export const hasWhatsApp = WHATSAPP_NUMBER.replace(/\D/g, "").length >= 8;
export const hasPhone = BUSINESS_PHONE.replace(/\D/g, "").length >= 8;

/** Dictionary slice needed to build WhatsApp messages. */
export type WaText = { general: string; interested: string; form: string };

/**
 * Build a wa.me link with a prefilled message.
 * If no number is configured, falls back to the contact section.
 */
export function whatsappUrl(text: string): string {
  if (!hasWhatsApp) return "#contact";
  return `https://wa.me/${WHATSAPP_NUMBER.replace(/\D/g, "")}?text=${encodeURIComponent(text)}`;
}

export const generalMessage = (wa: WaText) => fill(wa.general, { brand: BRAND_NAME });
export const enquiryMessage = (wa: WaText, topic: string) => fill(wa.interested, { brand: BRAND_NAME, topic });

export function telUrl(): string {
  return hasPhone ? `tel:${BUSINESS_PHONE.replace(/[^\d+]/g, "")}` : "#contact";
}

/** Props for anchor tags pointing at WhatsApp (new tab only when real). */
export function waLinkProps(text: string) {
  return hasWhatsApp
    ? { href: whatsappUrl(text), target: "_blank", rel: "noopener noreferrer" }
    : { href: "#contact" };
}
