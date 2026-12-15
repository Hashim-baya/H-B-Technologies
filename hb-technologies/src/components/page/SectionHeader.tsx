import type { ReactNode } from "react";
import AnimateIn from "@/components/AnimateIn";
import styles from "./SectionHeader.module.css";

interface Props {
  eyebrow?: string;
  heading: string;
  intro?: ReactNode;
  id?: string;
  /** "split" puts the intro beside the heading on wide screens. */
  layout?: "stack" | "split" | "center";
  className?: string;
}

/** Consistent section introduction: eyebrow, heading and intro copy. */
export default function SectionHeader({ eyebrow, heading, intro, id, layout = "stack", className = "" }: Props) {
  return (
    <AnimateIn variant="up" className={`${styles.header} ${styles[layout]} ${className}`}>
      <div className={styles.titleBlock}>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h2 id={id} className={styles.heading}>{heading}</h2>
      </div>
      {intro && <div className={styles.intro}>{intro}</div>}
    </AnimateIn>
  );
}
