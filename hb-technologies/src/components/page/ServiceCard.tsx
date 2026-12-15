import Link from "next/link";
import { Icon } from "@/components/Icon";
import { serviceIcon } from "@/lib/service-icons";
import styles from "./ServiceCard.module.css";

interface Props {
  slug: string;
  name: string;
  summary?: string;
  /** Position in the list, shown as "01", "02"… */
  index?: number;
  tags?: string[];
  compact?: boolean;
  headingLevel?: "h2" | "h3";
}

/**
 * A service as a single link card: icon, number, name, summary, tags and
 * an "Explore" affordance. The whole card is the click target.
 */
export default function ServiceCard({ slug, name, summary, index, tags = [], compact = false, headingLevel = "h2" }: Props) {
  const Heading = headingLevel;
  return (
    <article className={`${styles.card} ${compact ? styles.compact : ""}`}>
      <div className={styles.top}>
        <span className={styles.icon} aria-hidden="true">
          <Icon name={serviceIcon(slug, name)} strokeWidth={1.6} />
        </span>
        {index !== undefined && (
          <span className={styles.num} aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
        )}
      </div>
      <Heading className={styles.name}>
        <Link href={`/services/${slug}`} className={styles.link}>
          {name}
        </Link>
      </Heading>
      {summary && <p className={styles.summary}>{summary}</p>}
      {tags.length > 0 && (
        <ul className={styles.tags} aria-label={`${name} technologies`}>
          {tags.map((t) => <li key={t}>{t}</li>)}
        </ul>
      )}
      <span className={styles.more} aria-hidden="true">
        Explore <Icon name="arrow-right" />
      </span>
    </article>
  );
}
