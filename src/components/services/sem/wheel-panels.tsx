import { Check, MousePointerClick, Search, Target, Users } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * One abstract UI panel per "why Cotactic" item (team, keyword, bidding, landing page). Shapes and icons only:
 * no text, no figures, so nothing reads as a real report. Decorative (aria-hidden by the caller).
 */
const Bar = ({ className }: { className?: string }) => <span className={cn("block h-2 rounded-full bg-white/15", className)} />;

function Frame({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn("relative flex aspect-[5/4] w-full flex-col overflow-hidden rounded-[24px] border border-line-dark bg-white/[0.04] p-5 shadow-2xl shadow-black/30 sm:p-6", className)}>
      <div className="mb-5 flex gap-1.5">
        <span className="size-2.5 rounded-full bg-white/20" />
        <span className="size-2.5 rounded-full bg-white/20" />
        <span className="size-2.5 rounded-full bg-gold/70" />
      </div>
      <div className="relative flex min-h-0 flex-1 flex-col">{children}</div>
    </div>
  );
}

function Team() {
  return (
    <Frame>
      <div className="flex items-center gap-2">
        {[0, 1, 2].map((i) => <span key={i} className="size-9 rounded-full border-2 border-navy-2 bg-[#C7D2DB]/40 first:ml-0 -ml-3" />)}
        <span className="-ml-3 grid size-9 place-items-center rounded-full border-2 border-navy-2 bg-gold text-navy"><Users className="size-4" /></span>
        <Bar className="ml-3 w-24" />
      </div>
      <div className="mt-6 grid gap-3">
        <div className="w-3/5 space-y-2 rounded-2xl rounded-tl-sm bg-white/[0.07] p-3.5"><Bar className="w-full" /><Bar className="w-2/3" /></div>
        <div className="ml-auto w-1/2 space-y-2 rounded-2xl rounded-tr-sm bg-gold p-3.5"><Bar className="w-full bg-navy/25" /><Bar className="w-1/2 bg-navy/25" /></div>
        <div className="w-2/3 space-y-2 rounded-2xl rounded-tl-sm bg-white/[0.07] p-3.5"><Bar className="w-5/6" /><Bar className="w-1/3" /></div>
      </div>
    </Frame>
  );
}

function Keyword() {
  const rows = ["w-3/4", "w-2/3", "w-5/6", "w-1/2"];
  return (
    <Frame>
      <div className="flex h-11 items-center gap-3 rounded-full bg-white px-4 text-navy">
        <Search className="size-4 shrink-0" />
        <span className="block h-2 w-1/2 rounded-full bg-navy/20" />
      </div>
      <ul className="mt-5 grid gap-2.5">
        {rows.map((w, i) => (
          <li key={w} className={cn("flex items-center gap-3 rounded-xl px-3.5 py-3", i === 1 ? "bg-gold/15 ring-1 ring-gold/60" : "bg-white/[0.04]")}>
            <span className={cn("grid size-5 shrink-0 place-items-center rounded-full", i === 1 ? "bg-gold text-navy" : "border border-white/20")}>
              {i === 1 && <Check className="size-3" strokeWidth={3} />}
            </span>
            <Bar className={cn(w, i === 1 && "bg-gold/70")} />
          </li>
        ))}
      </ul>
    </Frame>
  );
}

function Bidding() {
  const bars = ["h-[78%]", "h-[62%]", "h-[90%]", "h-[38%]", "h-[70%]"];
  return (
    <Frame>
      <Bar className="w-28" />
      <div className="mt-6 flex flex-1 items-end gap-3 border-b border-line-dark pb-px sm:gap-4">
        {bars.map((h, i) => (
          <div key={h} className={cn("relative flex-1 rounded-t-xl", h, i === 3 ? "bg-gold" : "bg-white/10")}>
            {i === 3 && (
              <span className="absolute -top-12 left-1/2 grid size-9 -translate-x-1/2 place-items-center rounded-full bg-white text-navy shadow-lg">
                <Target className="size-4" />
              </span>
            )}
          </div>
        ))}
      </div>
    </Frame>
  );
}

function Landing() {
  return (
    <Frame>
      <div className="flex items-center justify-between">
        <Bar className="w-16" />
        <div className="flex gap-2"><Bar className="w-8" /><Bar className="w-8" /><Bar className="w-8" /></div>
      </div>
      <div className="mt-5 grid flex-1 grid-cols-5 items-center gap-4 rounded-2xl bg-white/[0.05] p-4">
        <div className="col-span-3 space-y-2.5">
          <span className="block h-3 w-full rounded-full bg-white/30" />
          <span className="block h-3 w-2/3 rounded-full bg-white/30" />
          <Bar className="mt-3 w-5/6" />
          <span className="mt-4 inline-flex h-8 items-center gap-1.5 rounded-full bg-gold px-3 text-navy">
            <MousePointerClick className="size-3.5" /><span className="block h-1.5 w-10 rounded-full bg-navy/30" />
          </span>
        </div>
        <div className="col-span-2 aspect-square rounded-xl bg-[linear-gradient(160deg,#163E71_0%,#041936_100%)] ring-1 ring-white/10" />
      </div>
      <div className="mt-4 grid grid-cols-3 gap-3">
        {[0, 1, 2].map((i) => <div key={i} className="h-10 rounded-xl bg-white/[0.05]" />)}
      </div>
    </Frame>
  );
}

export const WHEEL_PANELS = [Team, Keyword, Bidding, Landing];
