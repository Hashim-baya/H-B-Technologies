import { loadSiteContent, type AboutCard } from "@/lib/content";
import type { Metadata } from "next";
import { buildAboutPageJsonLd, buildSchemaGraph } from "@/lib/seo";
import { createManagedMetadata, pageSeo } from "@/lib/page-seo";
import AnimateIn from "@/components/AnimateIn";
import CompanySections from "@/components/CompanySections";
import PageHero from "@/components/page/PageHero";
import SectionHeader from "@/components/page/SectionHeader";
import { CheckList, StepList } from "@/components/page/Lists";
import styles from "./about.module.css";

const SEO_FALLBACK = {
  title: "About Our Engineering Team",
  description:
    "Meet the security-first engineering team building scalable software, AI systems, cyber security solutions, and enterprise infrastructure.",
};

export async function generateMetadata(): Promise<Metadata> {
  return createManagedMetadata(await loadSiteContent(), "about", {
    ...SEO_FALLBACK,
    path: "/about",
    imageLabel: "About VIZIA",
    keywords: [
      "about VIZIA Technologies",
      "software engineering company",
      "security-first engineering team",
      "AI development company",
    ],
  });
}

export const revalidate = 0;



export default async function AboutPage() {
  const c = await loadSiteContent();
  const about = c.about;
  const seo = pageSeo(c, "about", SEO_FALLBACK);
  const aboutSchema = buildSchemaGraph([
    buildAboutPageJsonLd({ name: seo.title, description: seo.description, path: "/about" }),
  ]);

  // Cards are managed in the editor; each type gets its own composition.
  const stories = about.cards.filter((card) => card.type === "paragraph");
  const lists = about.cards.filter((card) => card.type === "list");
  const processes = about.cards.filter((card) => card.type === "numbered-list");
  const [intro, ...statements] = stories;

  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
        eyebrow="About us"
        heading={about.heading}
        lead={about.lead}
        mark="V"
        aside={
          c.stats.length > 0 ? (
            <dl className={styles.stats}>
              {c.stats.map((stat, i) => (
                <div key={`${stat.label}-${i}`} className={styles.stat}>
                  <dt className={styles.statLabel}>{stat.label}</dt>
                  <dd className={styles.statValue}>
                    {stat.value}
                    <span>{stat.suffix}</span>
                  </dd>
                </div>
              ))}
            </dl>
          ) : undefined
        }
      />

      {intro && (
        <section className={styles.story} aria-labelledby="about-card-0">
          <div className={`container ${styles.storyGrid}`}>
            <AnimateIn variant="left" className={styles.storyLabel}>
              <span className={styles.storyNum} aria-hidden="true">01</span>
              <h2 id="about-card-0">{intro.title}</h2>
            </AnimateIn>
            <AnimateIn variant="up" delay={120} className={styles.storyBody}>
              <CardBody card={intro} large />
            </AnimateIn>
          </div>
        </section>
      )}

      {statements.map((card, i) => (
        <section key={`${card.title}-${i}`} className={styles.statementWrap} aria-labelledby={`about-statement-${i}`}>
          <div className="container">
            <AnimateIn variant="scale" className={styles.statement}>
              <p className="eyebrow" id={`about-statement-${i}`}>{card.title}</p>
              <CardBody card={card} statement />
            </AnimateIn>
          </div>
        </section>
      ))}

      {lists.length > 0 && (
        <section className={`section sectionTech ${styles.principles}`} aria-label="How we work">
          <div className="container">
            <div className={styles.listGrid}>
              {lists.map((card, i) => (
                <AnimateIn key={`${card.title}-${i}`} delay={i * 110} variant="up" className={styles.listCell}>
                  <article className={styles.listCard}>
                    <span className={styles.listNum} aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                    <h2 className={styles.listTitle}>{card.title}</h2>
                    <CardBody card={card} />
                  </article>
                </AnimateIn>
              ))}
            </div>
          </div>
        </section>
      )}

      {processes.map((card, i) => (
        <section key={`${card.title}-${i}`} className={`section ${styles.process}`} aria-labelledby={`about-process-${i}`}>
          <div className="container">
            <SectionHeader id={`about-process-${i}`} eyebrow="How we deliver" heading={card.title} />
            <AnimateIn variant="up" delay={100}>
              {card.items?.length ? (
                <StepList items={card.items} layout="horizontal" />
              ) : (
                <CardBody card={card} />
              )}
            </AnimateIn>
          </div>
        </section>
      ))}

      <CompanySections content={c} />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutSchema) }}
      />
    </>
  );
}

/** Renders an editor-managed About card body according to its type. */
function CardBody({ card, large = false, statement = false }: { card: AboutCard; large?: boolean; statement?: boolean }) {
  if (card.type === "paragraph") {
    const cls = statement ? styles.statementText : large ? styles.bodyLarge : styles.bodyText;
    return (
      <>
        {card.content?.split("\n\n").map((p, i) => (
          <p key={i} className={cls}>{p}</p>
        ))}
      </>
    );
  }
  if (card.type === "numbered-list") return <StepList items={card.items ?? []} />;
  return <CheckList items={card.items ?? []} className={styles.check} />;
}
