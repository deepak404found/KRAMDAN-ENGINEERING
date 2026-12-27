"use client";

import { useRouter } from "next/navigation";
import { Languages } from "lucide-react";
import { LOCALE_COOKIE, fill, localeMeta, locales, type Locale } from "@/i18n/config";
import { cn } from "@/lib/utils";

type Props = {
  lang: Locale;
  label: string;
  switchTo: string;
  className?: string;
  size?: "sm" | "lg";
};

/**
 * EN / हिं toggle. Plain links to /en and /hi (crawlable), keeping the current
 * section hash, and remembering the choice in a cookie for the root redirect.
 */
function remember(l: Locale) {
  document.cookie = `${LOCALE_COOKIE}=${l}; path=/; max-age=31536000; samesite=lax`;
}

export function LanguageSwitcher({ lang, label, switchTo, className, size = "sm" }: Props) {
  const router = useRouter();

  return (
    <div role="group" aria-label={label} className={cn("flex items-center border border-line-strong", className)}>
      {size === "lg" && <Languages className="mx-3 h-4 w-4 text-muted" aria-hidden="true" />}
      {locales.map((l) => {
        const active = l === lang;
        return (
          <a
            key={l}
            href={`/${l}`}
            hrefLang={localeMeta[l].htmlLang}
            lang={localeMeta[l].htmlLang}
            aria-current={active ? "true" : undefined}
            aria-label={active ? localeMeta[l].label : fill(switchTo, { lang: localeMeta[l].label })}
            onClick={(e) => {
              remember(l);
              if (active) return;
              e.preventDefault();
              router.push(`/${l}`, { scroll: false });
            }}
            className={cn(
              "flex items-center justify-center font-mono transition-colors",
              size === "sm" ? "h-11 min-w-11 px-2.5 text-[0.72rem]" : "h-12 flex-1 px-4 text-sm",
              active ? "bg-ink/10 text-ink" : "text-muted hover:text-ink",
            )}
          >
            {size === "sm" ? localeMeta[l].short : localeMeta[l].label}
          </a>
        );
      })}
    </div>
  );
}
