"use client";

import { motion } from "motion/react";
import { WhatsAppIcon } from "@/components/ui/Button";
import { generalMessage, waLinkProps } from "@/lib/whatsapp";
import type { Dictionary } from "@/i18n/dictionaries/en";

export function FloatingWhatsApp({ t }: { t: Dictionary }) {
  return (
    <motion.a
      {...waLinkProps(generalMessage(t.wa))}
      aria-label={t.hero.ctaWhatsapp}
      initial={{ opacity: 0, scale: 0.8, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 1.6, duration: 0.5 }}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.95 }}
      className="group fixed right-4 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-[#0b2e17] shadow-[0_10px_30px_-8px_rgba(37,211,102,0.55)] sm:right-6"
      style={{ bottom: "max(1rem, env(safe-area-inset-bottom))" }}
    >
      <span className="absolute inset-0 animate-ping rounded-full bg-[#25D366] opacity-20 [animation-duration:2.8s]" aria-hidden="true" />
      <WhatsAppIcon className="relative h-7 w-7" />
    </motion.a>
  );
}
