import { ArrowUpRight } from "lucide-react";
import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

type Variant = "gold" | "ghost" | "ink";

const variants: Record<Variant, string> = {
  gold: "btn-cotactic",
  ghost: "border border-line-dark text-white hover:border-gold hover:text-gold",
  ink: "bg-ink text-white hover:bg-navy",
};

/** Pill link-button. External links (http) get target=_blank + rel=noopener automatically. */
export function ButtonLink({ variant = "gold", className, children, href, ...props }: ComponentPropsWithoutRef<"a"> & { variant?: Variant; href: string }) {
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener" } : {})}
      {...props}
      className={cn(
        variant === "gold"
          ? variants.gold
          : "group inline-flex min-h-12 items-center gap-2 rounded-full px-6 text-sm font-medium tracking-wide transition-colors duration-300",
        variant !== "gold" && variants[variant],
        className,
      )}
    >
      {children}
      {variant !== "gold" && (
        <ArrowUpRight aria-hidden className="size-4 transition-transform duration-300 ease-[var(--ease-expo)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      )}
    </a>
  );
}
