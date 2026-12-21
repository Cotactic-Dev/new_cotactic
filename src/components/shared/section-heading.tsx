import { cn } from "@/lib/utils";
import { Reveal } from "@/components/shared/reveal";
import { LetterDodge } from "@/components/text-fx/letter-dodge";

type Props = {
  id: string;
  eyebrow?: string;
  heading: string;
  align?: "left" | "center";
  tone?: "dark" | "light";
  className?: string;
};

/** Eyebrow (<p>) + the section's single <h2>. Pass `id` = `${sectionId}-title` for aria-labelledby.
 *  tone="dark" = on navy/night (white text); tone="light" = on ivory/paper/gold (ink text). */
export function SectionHeading({ id, eyebrow, heading, align = "left", tone = "dark", className }: Props) {
  return (
    <div className={cn(align === "center" && "mx-auto text-center", className)}>
      {eyebrow ? <Reveal><p className={cn("eyebrow mb-4", tone === "light" && "text-stone")}>{eyebrow}</p></Reveal> : null}
      <Reveal delay={0.08}>
      <h2
        id={id}
        className={cn("max-w-[22ch] text-[clamp(1.875rem,3.4vw,3.25rem)]", align === "center" && "mx-auto", tone === "dark" ? "text-white" : "text-ink")}
      >
        <LetterDodge text={heading} />
      </h2>
      </Reveal>
    </div>
  );
}
