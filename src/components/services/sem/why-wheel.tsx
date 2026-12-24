"use client";

import type { SemContent } from "@/content/types";

/** STUB (ticket SEM-WHEEL): "ทำไมต้อง COTACTIC" scroll wheel. Replace the body; keep the export and props. */
export function SemWhyWheel({ t, counter }: { t: SemContent["why"]; counter: string }) {
  return (
    <ol data-counter={counter}>
      {t.items.map((item) => (
        <li key={item.title}><h3>{item.title}</h3><p>{item.body}</p></li>
      ))}
    </ol>
  );
}
