import { BRAND_WORDMARK } from "@/config/site";
import { cn } from "@/lib/utils";

/** Mark: an anvil-cut hexagon bolt head with a single forge slot. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={cn("h-8 w-8", className)}>
      <path d="M16 2.5 27.7 9.25v13.5L16 29.5 4.3 22.75V9.25Z" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path d="M9.5 12.5h13M9.5 19.5h13" stroke="currentColor" strokeWidth="1.6" opacity=".55" />
      <rect x="9.5" y="15" width="13" height="2" fill="#F07824" />
    </svg>
  );
}

/** Wordmark: KRAMDAN + small sub-line (e.g. "Engineering · Raipur"). */
export function Logo({ className, sub }: { className?: string; sub?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5 text-ink", className)}>
      <LogoMark className="text-steel" />
      <span className="flex flex-col leading-none">
        <span className="font-display text-[1.05rem] font-bold tracking-[0.18em]">{BRAND_WORDMARK}</span>
        {sub && <span className="mt-1 font-mono text-[0.55rem] tracking-[0.22em] text-muted uppercase">{sub}</span>}
      </span>
    </span>
  );
}
