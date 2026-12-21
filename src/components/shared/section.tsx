import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

export type SectionProps = ComponentPropsWithoutRef<"section"> & { contained?: boolean; padded?: boolean };

/** Every home section uses this (or its own <section> with the same id + aria-labelledby). */
export function Section({ contained = true, padded = true, className, children, ...props }: SectionProps) {
  return (
    <section {...props} className={cn("relative overflow-x-clip", padded && "py-16 lg:py-24", className)}>
      {contained ? <div className="container-page">{children}</div> : children}
    </section>
  );
}
