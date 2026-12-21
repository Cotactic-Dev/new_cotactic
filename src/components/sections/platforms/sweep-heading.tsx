import styles from "./services.module.css";

/** Two-line heading with a gold/white gradient that flows left to right (CSS loop). */
export function SweepHeading({ lead, rest }: { lead: string; rest: string }) {
  return (
    <h3 className="font-display text-[clamp(2rem,3.6vw,3.25rem)] text-balance text-white">
      <span className={styles.sweep}>{lead}</span>{" "}
      <span className={`${styles.sweep} ${styles.sweepRest}`}>{rest}</span>
    </h3>
  );
}
