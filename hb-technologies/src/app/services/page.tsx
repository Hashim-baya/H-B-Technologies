import type { Metadata } from "next";
import Link from "next/link";
import { loadSiteContent } from "@/lib/content";
import { buildItemListJsonLd, buildSchemaGraph, buildWebPageJsonLd } from "@/lib/seo";
import { isPublished } from "@/lib/content-schema";
import { createManagedMetadata, pageSeo } from "@/lib/page-seo";
import AnimateIn from "@/components/AnimateIn";
import { Icon } from "@/components/Icon";
import PageHero from "@/components/page/PageHero";
import ServiceCard from "@/components/page/ServiceCard";
import CtaBand from "@/components/page/CtaBand";
import styles from "./services.module.css";

const SEO_FALLBACK = {
  title: "Software, AI & Cybersecurity Services",
  description:
    "Explore secure web, mobile, AI, data, cloud, cyber security, IoT, automation, and network engineering services from VIZIA Technologies.",
};

export async function generateMetadata(): Promise<Metadata> {
  return createManagedMetadata(await loadSiteContent(), "services", {
    ...SEO_FALLBACK,
    path: "/services",
    imageLabel: "Technology services",
    keywords: [
      "software development services",
      "AI development services",
      "cyber security services",
      "IoT solutions",
      "network engineering services",
    ],
  });
}

export const revalidate = 0;

export default async function ServicesPage() {
  const c = await loadSiteContent();
  const { heading, lead } = c.services_page;
  const items = c.services_page.items.filter(isPublished);
  const seo = pageSeo(c, "services", SEO_FALLBACK);
  const itemListJsonLd = buildItemListJsonLd(
    "VIZIA Technologies Services",
    items.map((service) => ({
      name: service.name,
      description: service.summary,
      path: `/services/${service.slug}`,
    }))
  );
  const servicesJsonLd = buildSchemaGraph([
    buildWebPageJsonLd({ name: seo.title, description: seo.description, path: "/services" }),
    itemListJsonLd,
  ]);

  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
        eyebrow="What we do"
        heading={heading}
        lead={lead}
        mark={String(items.length).padStart(2, "0")}
        actions={
          <>
            <Link className="btn btnPrimary" href="/book-consultation">
              Book a consultation <Icon name="arrow-right" />
            </Link>
            <a className="btn" href="#service-list">
              Browse services <Icon name="arrow-down" />
            </a>
          </>
        }
        aside={
          items.length > 0 ? (
            <nav className={styles.index} aria-label="Service index">
              <p className={styles.indexTitle}>
                <span>{items.length}</span> disciplines
              </p>
              <ul className={styles.indexList}>
                {items.map((s) => (
                  <li key={s.slug}>
                    <Link href={`/services/${s.slug}`}>{s.name}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ) : undefined
        }
      />

      <section id="service-list" className={`section ${styles.listSection}`} aria-label="All services">
        <div className="container">
          <div className={styles.grid}>
            {items.map((s, i) => (
              <AnimateIn key={s.slug} delay={(i % 3) * 90} variant="up" className={styles.cell}>
                <ServiceCard
                  slug={s.slug}
                  name={s.name}
                  summary={s.summary}
                  index={i}
                  tags={(s.technologies ?? []).slice(0, 3)}
                />
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        badge={c.cta.badge}
        heading={c.cta.heading}
        copy={c.cta.copy}
        primary={{ href: "/book-consultation", label: "Book a consultation" }}
        secondary={{ href: "/contact", label: "Contact the team" }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesJsonLd) }}
      />
    </>
  );
}
