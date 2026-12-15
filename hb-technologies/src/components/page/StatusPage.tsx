import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { Icon } from "@/components/Icon";
import styles from "./StatusPage.module.css";

type Suggestion = { href: string; label: string };

interface Props {
  code: string;
  heading: string;
  message: ReactNode;
  actions: ReactNode;
  suggestionsTitle?: string;
  suggestions?: Suggestion[];
  children?: ReactNode;
}

const enter = (i: number) => ({ "--enter-i": i } as CSSProperties);

/** Error / status page (404, 410, 500) in the internal-page visual language. */
export default function StatusPage({ code, heading, message, actions, suggestionsTitle, suggestions = [], children }: Props) {
  return (
    <section className={styles.wrap}>
      <div className={styles.backdrop} aria-hidden="true" />
      <div className={`container ${styles.inner}`}>
        <p className={`${styles.code} enter`} style={enter(0)} aria-hidden="true">{code}</p>
        <div className={styles.copy}>
          <p className="eyebrow enter" style={enter(1)}>Error {code}</p>
          <h1 className={`${styles.heading} enter`} style={enter(2)}>{heading}</h1>
          <div className={`${styles.message} enter`} style={enter(3)}>{message}</div>
          {children && <div className="enter" style={enter(3)}>{children}</div>}
          <div className={`${styles.actions} enter`} style={enter(4)}>{actions}</div>

          {suggestions.length > 0 && (
            <nav className={`${styles.suggest} enter`} style={enter(5)} aria-labelledby="status-suggestions">
              <h2 id="status-suggestions" className={styles.suggestTitle}>{suggestionsTitle ?? "Looking for something?"}</h2>
              <ul>
                {suggestions.map((s) => (
                  <li key={s.href}>
                    <Link href={s.href}>
                      {s.label}
                      <Icon name="arrow-right" />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </div>
      </div>
    </section>
  );
}
