import { SiFacebook, SiGoogle, SiInstagram, SiLine, SiTiktok, SiX, SiYoutube } from "@icons-pack/react-simple-icons";
import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { KineticRows } from "@/components/text-fx/kinetic-rows";
import type { PlatformKey, SectionProps } from "@/content/types";

const brands = {
  facebook: ["Facebook", SiFacebook],
  instagram: ["Instagram", SiInstagram],
  google: ["Google", SiGoogle],
  youtube: ["YouTube", SiYoutube],
  tiktok: ["TikTok", SiTiktok],
  line: ["LINE", SiLine],
  linkedin: ["LinkedIn", null],
  x: ["X", SiX],
} as const;

function PlatformPill({ platform }: { platform: PlatformKey }) {
  const [name, Icon] = brands[platform];
  return (
    <span role="img" aria-label={name} className="grid size-[0.8em] place-items-center rounded-full bg-navy-2 text-white">
      {Icon ? <Icon size="0.4em" aria-hidden /> : <span className="font-display text-[0.45em] font-bold normal-case">in</span>}
    </span>
  );
}

export function Platforms({ t, locale }: SectionProps<"platforms">) {
  return (
    <Section id="platforms" aria-labelledby="platforms-title" lang={locale} contained={false} className="bg-night py-18 lg:py-28">
      <div className="container-page text-center">
        <SectionHeading id="platforms-title" eyebrow={t.eyebrow} heading={t.heading} align="center" />
        <p className="mx-auto mt-5 max-w-[60ch] text-fog lg:text-lg">{t.quote}</p>
      </div>
      <ul className="sr-only">
        {t.rows.flatMap(({ items }) => items).map((item, index) => (
          <li key={index}>{"word" in item ? item.word : brands[item.platform][0]}</li>
        ))}
      </ul>
      <KineticRows
        className="mt-14 text-[clamp(3.5rem,10vw,9rem)] text-white lg:mt-20"
        rows={t.rows.map((row) => ({
          ...row,
          items: row.items.map((item) => "word" in item ? item.word :
            <PlatformPill key={item.platform} platform={item.platform} />),
        }))}
      />
    </Section>
  );
}
