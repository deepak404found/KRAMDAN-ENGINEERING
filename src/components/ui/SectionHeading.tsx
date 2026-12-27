import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

type Props = {
  index: string;
  label: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "left" | "split";
  tone?: "forge" | "agri";
  className?: string;
  id?: string;
};

export function SectionHeading({ index, label, title, intro, align = "left", tone = "forge", className, id }: Props) {
  return (
    <div
      className={cn(
        "grid gap-6",
        align === "split" && "lg:grid-cols-12 lg:items-end lg:gap-10",
        className,
      )}
    >
      <Reveal className={cn(align === "split" && "lg:col-span-7")}>
        <p className="tech-label mb-5 flex items-center gap-3">
          <span className={tone === "forge" ? "text-forge" : "text-agri-soft"}>[ {index} ]</span>
          <span className="h-px w-8 bg-line-strong" />
          {label}
        </p>
        <h2 id={id} className="text-display-lg font-bold">
          {title}
        </h2>
      </Reveal>
      {intro && (
        <Reveal delay={0.1} className={cn("max-w-xl text-muted", align === "split" && "lg:col-span-5 lg:pb-2")}>
          {intro}
        </Reveal>
      )}
    </div>
  );
}
