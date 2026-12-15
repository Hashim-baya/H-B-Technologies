import type { CSSProperties, ReactNode } from "react";
import Breadcrumbs, { type BreadcrumbItem } from "@/components/Breadcrumbs";
import styles from "./PageHero.module.css";

/** Highlight the closing word(s) of a heading in brand red, as the landing page does. */
export function splitAccent(heading: string): [string, string] {
  const words = heading.trim().split(/\s+/);
  if (words.length < 2) return ["", heading.trim()];
  const accentCount = words.length > 5 ? 2 : 1;
  return [words.slice(0, -accentCount).join(" "), words.slice(-accentCount).join(" ")];
}

const enter = (i: number) => ({ "--enter-i": i } as CSSProperties);

interface Props {
  breadcrumbs: BreadcrumbItem[];
  eyebrow?: string;
  heading: string;
  lead?: string;
  /** Extra copy under the lead. */
  children?: ReactNode;
  /** Buttons / links below the copy. */
  actions?: ReactNode;
  /** Optional panel shown beside the copy on wide screens. */
  aside?: ReactNode;
  /** Large decorative mark drawn faintly behind the copy (e.g. "01", an icon). */
  mark?: ReactNode;
  /** Compact hero for text-led pages such as legal content. */
  compact?: boolean;
}

/**
 * Opening section for every internal page: breadcrumbs, eyebrow, expressive
 * heading with a red accent, lead copy, actions and an optional side panel,
 * set on a layered brand background. Content fades up on each navigation.
 */
export default function PageHero({
  breadcrumbs,
  eyebrow,
  heading,
  lead,
  children,
  actions,
  aside,
  mark,
  compact = false,
}: Props) {
  const [lead1, accent] = splitAccent(heading);

  return (
    <section className={`${styles.hero} ${compact ? styles.compact : ""}`}>
      <div className={styles.backdrop} aria-hidden="true">
        <div className={styles.grid} />
        <div className={styles.glow} />
        {mark && <div className={styles.mark}>{mark}</div>}
      </div>

      <div className={`container ${styles.inner} ${aside ? styles.withAside : ""}`}>
        <div className={styles.copy}>
          <div className="enter" style={enter(0)}>
            <Breadcrumbs items={breadcrumbs} />
          </div>
          {eyebrow && (
            <p className={`eyebrow enter ${styles.eyebrow}`} style={enter(1)}>
              {eyebrow}
            </p>
          )}
          <h1 className={`enter ${styles.heading}`} style={enter(2)}>
            {lead1 && <>{lead1} </>}
            <span className={styles.accent}>{accent}</span>
          </h1>
          {lead && (
            <p className={`enter ${styles.lead}`} style={enter(3)}>
              {lead}
            </p>
          )}
          {children && (
            <div className={`enter ${styles.extra}`} style={enter(4)}>
              {children}
            </div>
          )}
          {actions && (
            <div className={`enter ${styles.actions}`} style={enter(5)}>
              {actions}
            </div>
          )}
        </div>

        {aside && (
          <div className={`enter ${styles.aside}`} style={enter(4)}>
            {aside}
          </div>
        )}
      </div>
    </section>
  );
}
