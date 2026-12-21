import Image from "next/image";
import { InkBleed } from "@/components/text-fx/ink-bleed";
import { SignatureDraw } from "@/components/text-fx/signature-draw";
import type { SectionProps } from "@/content/types";
import { cn } from "@/lib/utils";

type Props = {
  item: SectionProps<"testimonials">["t"]["items"][number];
  gold: boolean;
  active?: boolean;
  /** Fires when the quote has finished writing in. */
  onDone?: () => void;
};

export function Testimonial({ item: { name, quote, logo }, gold, active, onDone }: Props) {
  return (
    <figure className={cn(
      "flex h-full flex-col justify-between rounded-lg border border-navy/15 p-6 text-navy sm:p-10 lg:px-16 lg:py-[clamp(2rem,5svh,4rem)]",
      gold ? "bg-gold" : "bg-paper",
    )}>
      <span aria-hidden className="h-[0.48em] font-display text-[clamp(6rem,10vw,10rem)] leading-none">“</span>
      <blockquote className="my-8 font-display text-[clamp(1.5rem,2.6vw,2.4rem)] leading-[1.4] text-balance">
        {active === undefined ? quote : <InkBleed text={quote} active={active} onFinish={onDone} />}
      </blockquote>
      <figcaption className="flex items-center gap-4 border-t border-navy/15 pt-6">
        <Image {...logo} alt={logo.alt} sizes="64px" className="size-16 rounded-lg border border-line bg-paper object-contain" />
        <div>
          <h3 className="text-xl sm:text-2xl">{name}</h3>
          <SignatureDraw play={active ?? true} className="h-auto w-28 text-navy sm:w-36" />
        </div>
      </figcaption>
    </figure>
  );
}
