import Link from "next/link";
import AnimateIn from "@/components/AnimateIn";
import { Icon } from "@/components/Icon";
import styles from "./CtaBand.module.css";

type Action = { href: string; label: string };

interface Props {
  badge?: string;
  heading: string;
  copy?: string;
  primary: Action;
  secondary?: Action;
}

/** Closing call to action: a bold brand-red panel with two actions. */
export default function CtaBand({ badge, heading, copy, primary, secondary }: Props) {
  return (
    <section className={styles.wrap} aria-label={heading}>
      <div className="container">
        <AnimateIn variant="scale" className={styles.panel}>
          <div className={styles.rings} aria-hidden="true" />
          <div className={styles.copy}>
            {badge && <p className={styles.badge}>{badge}</p>}
            <h2 className={styles.heading}>{heading}</h2>
            {copy && <p className={styles.text}>{copy}</p>}
          </div>
          <div className={styles.actions}>
            <Link className={`btn ${styles.primary}`} href={primary.href}>
              {primary.label}
              <Icon name="arrow-right" />
            </Link>
            {secondary && (
              <Link className={`btn ${styles.secondary}`} href={secondary.href}>
                {secondary.label}
              </Link>
            )}
          </div>
        </AnimateIn>
      </div>
    </section>
  );
}
