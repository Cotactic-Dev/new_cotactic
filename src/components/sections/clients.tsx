import Image from "next/image";
import { SectionHeading } from "@/components/shared/section-heading";
import { Marquee } from "@/components/ui/marquee";
import type { SectionProps } from "@/content/types";
import { ClientBand } from "./clients/client-band";

export function Clients({ t, locale }: SectionProps<"clients">) {
  const rowSize = Math.ceil(t.logos.length / 3);
  return (
    <ClientBand
      locale={locale}
      heading={
        <>
          <SectionHeading id="clients-title" eyebrow={t.eyebrow} heading={t.heading} tone="light" align="center" />
          <ul className="sr-only">
            {t.logos.map((logo) => <li key={logo.src}>{logo.alt}</li>)}
          </ul>
        </>
      }
    >
      {["54s", "62s", "68s"].map((duration, index) => (
        <Marquee
          key={duration}
          aria-hidden
          reverse={index === 1}
          pauseOnHover
          style={{ "--duration": duration, "--gap": "clamp(2rem, 5vw, 5rem)" } as React.CSSProperties}
          className="motion-reduce:[&>div]:flex-wrap motion-reduce:[&>div]:shrink motion-reduce:[&>div]:animate-none motion-reduce:[&>div:not(:first-child)]:hidden"
        >
          {t.logos.slice(index * rowSize, (index + 1) * rowSize).map((logo) => (
            <Image
              key={logo.src}
              {...logo}
              alt={logo.alt}
              sizes="(min-width: 640px) 64px, 48px"
              className="size-12 shrink-0 object-contain grayscale transition-[filter] duration-500 hover:grayscale-0 motion-reduce:transition-none sm:size-16"
            />
          ))}
        </Marquee>
      ))}
    </ClientBand>
  );
}
