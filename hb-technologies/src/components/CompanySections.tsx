import Link from "next/link";
import AnimateIn from "@/components/AnimateIn";
import TeamCard from "@/components/TeamCard";
import { Icon } from "@/components/Icon";
import SectionHeader from "@/components/page/SectionHeader";
import CtaBand from "@/components/page/CtaBand";
import { ChipList } from "@/components/page/Lists";
import styles from "./CompanySections.module.css";
import type { SiteContent } from "@/lib/content";
import { isPublished } from "@/lib/content-schema";

/**
 * Company story sections for /about (what we deliver, why VIZIA, industries,
 * stack, team, CTA). Key statistics are shown in the About hero.
 * All content is managed through site-content (admin editor / Supabase).
 */
export default function CompanySections({ content: c }: { content: SiteContent }) {
  const members = c.team?.members?.filter(isPublished) ?? [];
  return (
    <>
      {/* ── What we deliver ── */}
      <section className={`section ${styles.deliver}`} aria-labelledby="deliver-heading">
        <div className="container">
          <SectionHeader id="deliver-heading" eyebrow={c.deliver.badge} heading={c.deliver.heading} intro={c.deliver.intro} layout="split" />
          <div className={styles.deliverGrid}>
            {c.deliver.cards.map((card, i) => (
              <AnimateIn key={card.title} delay={i * 110} variant="up" className={styles.cell}>
                <Link href={card.href} className={styles.deliverCard}>
                  <span className={styles.deliverNum} aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                  <span className={styles.deliverIcon} aria-hidden="true"><Icon name={card.icon} strokeWidth={1.6} /></span>
                  <h3 className={styles.cardTitle}>{card.title}</h3>
                  <p className={styles.cardDesc}>{card.desc}</p>
                  <span className={styles.cardArrow}>
                    Explore {card.title} <Icon name="arrow-right" />
                  </span>
                </Link>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── Why VIZIA: sticky intro beside a feature list ── */}
      <section className={`section sectionTech ${styles.why}`} aria-labelledby="why-heading">
        <div className={`container ${styles.whyGrid}`}>
          <div className={styles.whyIntro}>
            <SectionHeader id="why-heading" eyebrow={c.why.badge} heading={c.why.heading} intro={c.why.intro} className={styles.flushHeader} />
          </div>
          <ul className={styles.whyList}>
            {c.why.items.map((d, i) => (
              <AnimateIn key={d.title} tag="li" delay={i * 80} variant="right" className={styles.whyItem}>
                <span className={styles.whyIcon} aria-hidden="true"><Icon name={d.icon} strokeWidth={1.7} /></span>
                <div>
                  <h3 className={styles.whyTitle}>{d.title}</h3>
                  <p className={styles.cardDesc}>{d.copy}</p>
                </div>
              </AnimateIn>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Industries: light panel for contrast ── */}
      <section className={`section sectionLight ${styles.industries}`} aria-labelledby="industries-heading">
        <div className="container">
          <SectionHeader id="industries-heading" eyebrow={c.industries.badge} heading={c.industries.heading} intro={c.industries.intro} layout="split" />
          <div className={styles.industryGrid}>
            {c.industries.items.map((ind, i) => (
              <AnimateIn key={ind.name} delay={(i % 3) * 90} variant="up" className={styles.cell}>
                <article className={styles.industryCard}>
                  <span className={styles.industryIcon} aria-hidden="true"><Icon name={ind.icon} strokeWidth={1.7} /></span>
                  <h3 className={styles.industryName}>{ind.name}</h3>
                  <p className={styles.industryDesc}>{ind.desc}</p>
                </article>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── Technology stack ── */}
      <section className={`section ${styles.stack}`} aria-labelledby="stack-heading">
        <div className="container">
          <SectionHeader id="stack-heading" eyebrow={c.stack.badge} heading={c.stack.heading} intro={c.stack.intro} layout="split" />
          <div className={styles.stackGrid}>
            {c.stack.items.map((cat, i) => (
              <AnimateIn key={cat.title} delay={i * 80} variant="up" className={styles.cell}>
                <article className={styles.stackCard}>
                  <h3 className={styles.stackTitle}>{cat.title}</h3>
                  <ChipList items={cat.items} label={cat.title} />
                </article>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── Team ── */}
      {c.team?.enabled && members.length > 0 && (
        <section className={`section ${styles.team}`} aria-labelledby="team-heading">
          <div className="container">
            <SectionHeader id="team-heading" eyebrow={c.team.badge} heading={c.team.heading} intro={c.team.intro} layout="center" />
            <div className={styles.teamGrid}>
              {members.map((m, i) => (
                <AnimateIn key={`${m.name}-${i}`} delay={i * 100} variant="up">
                  <TeamCard member={m} />
                </AnimateIn>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── CTA ── */}
      <CtaBand
        badge={c.cta.badge}
        heading={c.cta.heading}
        copy={c.cta.copy}
        primary={{ href: "/book-consultation", label: "Book a consultation" }}
        secondary={{ href: "/services", label: "Explore all services" }}
      />
    </>
  );
}
