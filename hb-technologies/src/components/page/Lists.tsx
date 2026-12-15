import type { CSSProperties } from "react";
import { Icon } from "@/components/Icon";
import styles from "./Lists.module.css";

const idx = (i: number) => ({ "--i": i } as CSSProperties);

/** Items with a red check mark. */
export function CheckList({ items, className = "" }: { items: string[]; className?: string }) {
  return (
    <ul className={`${styles.checkList} ${className}`}>
      {items.map((item, i) => (
        <li key={`${item}-${i}`} style={idx(i)}>
          <span className={styles.check} aria-hidden="true"><Icon name="check" strokeWidth={2.5} /></span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

/** Ordered steps joined by a vertical rule ("horizontal" lays them out in a row on wide screens). */
export function StepList({
  items,
  layout = "vertical",
  className = "",
}: {
  items: string[];
  layout?: "vertical" | "horizontal";
  className?: string;
}) {
  return (
    <ol className={`${styles.steps} ${layout === "horizontal" ? styles.stepsRow : ""} ${className}`}>
      {items.map((item, i) => (
        <li key={`${item}-${i}`} className={styles.step} style={idx(i)}>
          <span className={styles.stepNum} aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
          <span className={styles.stepText}>{item}</span>
        </li>
      ))}
    </ol>
  );
}

/** Compact tags, e.g. technologies or keywords. */
export function ChipList({ items, className = "", label }: { items: string[]; className?: string; label?: string }) {
  return (
    <ul className={`${styles.chips} ${className}`} aria-label={label}>
      {items.map((item, i) => (
        <li key={`${item}-${i}`} className={styles.chip}>{item}</li>
      ))}
    </ul>
  );
}
