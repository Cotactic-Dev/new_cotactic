"use client";

import { useState, type ReactNode } from "react";
import { InkBleed } from "@/components/text-fx/ink-bleed";
import { SignatureDraw } from "@/components/text-fx/signature-draw";
import type { Locale } from "@/content/types";
import { cn } from "@/lib/utils";

type Props = { quote: string; locale: Locale; children: ReactNode };

export function Testimonial({ quote, locale, children }: Props) {
  const [signed, setSigned] = useState(false);

  return (
    <figure className="py-12 first:pt-0 last:pb-0 lg:py-16">
      <blockquote className={cn(
        "font-display text-[clamp(1.5rem,2.8vw,2.5rem)] text-white",
        locale === "th" ? "leading-[1.4]" : "leading-tight",
      )}>
        <InkBleed text={quote} onFinish={() => setSigned(true)} />
      </blockquote>
      <figcaption className="mt-7 grid w-fit grid-cols-[3rem_auto] items-center gap-x-4 [&>img]:row-span-2">
        {children}
        <SignatureDraw play={signed} className="h-auto w-32 text-gold" />
      </figcaption>
    </figure>
  );
}
