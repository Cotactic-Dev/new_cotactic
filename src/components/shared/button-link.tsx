import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

type Variant = "gold" | "ghost" | "ink";

const variants: Record<Variant, string> = {
  gold: "btn-cotactic",
  ghost: "btn-ghost",
  ink: "btn-ink",
};

/** Pill link-button. External links (http) get target=_blank + rel=noopener automatically. */
export function ButtonLink({ variant = "gold", className, children, href, ...props }: ComponentPropsWithoutRef<"a"> & { variant?: Variant; href: string }) {
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener" } : {})}
      {...props}
      className={cn(variants[variant], className)}
    >
      {children}
    </a>
  );
}
