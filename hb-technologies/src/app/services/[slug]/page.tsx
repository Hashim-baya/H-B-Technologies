import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { services as staticServices } from "@/content/services";
import { loadSiteContent } from "@/lib/content";
import { isPublished } from "@/lib/content-schema";
import BuiltinServicePage from "@/components/ServiceDetailPage";
import AnimateIn from "@/components/AnimateIn";
import { Icon } from "@/components/Icon";
import PageHero from "@/components/page/PageHero";
import ServiceCard from "@/components/page/ServiceCard";
import CtaBand from "@/components/page/CtaBand";
import { CheckList, StepList } from "@/components/page/Lists";
import ServiceGlance from "@/components/service/ServiceGlance";
import { serviceIcon } from "@/lib/service-icons";
import d from "@/components/service/ServiceDetail.module.css";
import {
  absoluteUrl,
  buildBreadcrumbJsonLd,
  buildSchemaGraph,
  buildServiceJsonLd,
  buildWebPageJsonLd,
  createServiceMetadata,
  createStaticServiceMetadata,
} from "@/lib/seo";

export const revalidate = 0;

type ServiceView = {
  slug: string;
  title: string;
  short_description: string;
  full_description: string;
  technologies: string[];
  benefits: string[];
  case_examples: string[];
  keywords: string[];
  seo_title?: string;
  seo_description?: string;
};

type Resolved =
  | { kind: "managed"; service: ServiceView }
  | { kind: "builtin"; slug: string }
  | null;

/**
 * Services edited in the admin editor always win. A managed service that is
 * unpublished is not shown at all. Built-in pages (src/content/services.ts)
 * remain only for slugs the editor does not manage.
 */
async function resolveService(slug: string): Promise<Resolved> {
  const c = await loadSiteContent();
  const item = c.services_page.items.find((s) => s.slug === slug);
  const builtin = staticServices.find((s) => s.slug === slug);

  if (item) {
    if (!isPublished(item)) return null;
    return {
      kind: "managed",
      service: {
        slug: item.slug,
        title: item.name,
        short_description: item.summary,
        full_description: item.full_description,
        technologies: item.technologies ?? [],
        benefits: item.benefits ?? [],
        case_examples: item.case_examples ?? [],
        keywords: item.keywords?.length ? item.keywords : builtin?.keywords ?? [],
        seo_title: item.seo_title?.trim() || undefined,
        seo_description: item.seo_description?.trim() || undefined,
      },
    };
  }

  return builtin ? { kind: "builtin", slug } : null;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const resolved = await resolveService(slug);
  if (!resolved) return {};
  if (resolved.kind === "builtin") return createStaticServiceMetadata(slug);

  const service = resolved.service;
  return createServiceMetadata({
    slug: service.slug,
    title: service.seo_title ?? service.title,
    description: service.seo_description ?? service.short_description,
    keywords: service.keywords,
  });
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const resolved = await resolveService(slug);
  if (!resolved) notFound();
  if (resolved.kind === "builtin") return <BuiltinServicePage slug={resolved.slug} />;
  const service = resolved.service;

  const siteContent = await loadSiteContent();
  const related = siteContent.services_page.items
    .filter((s) => s.slug !== service.slug && isPublished(s))
    .slice(0, 3)
    .map((s) => ({ slug: s.slug, title: s.name, summary: s.summary }));

  const serviceUrl = absoluteUrl(`/services/${service.slug}`);
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: service.title, path: `/services/${service.slug}` },
  ]);
  const jsonLd = buildSchemaGraph([
    buildWebPageJsonLd({
      name: `${service.title} Services`,
      description: service.short_description,
      path: `/services/${service.slug}`,
      mainEntityId: `${serviceUrl}#service`,
    }),
    buildServiceJsonLd({
      slug: service.slug,
      title: service.title,
      description: service.short_description,
    }),
    breadcrumbJsonLd,
  ]);

  const icon = serviceIcon(service.slug, service.title);
  const caseExamples = service.case_examples.length
    ? service.case_examples
    : [
        "Secure implementation with validated inputs and access control",
        "Performance and SEO improvements for production traffic",
        "Deployment hardening and monitoring for reliable operations",
      ];

  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Services", href: "/services" }, { label: service.title }]}
        eyebrow="Service"
        heading={service.title}
        lead={service.short_description}
        mark={<Icon name={icon} />}
        actions={
          <>
            <Link className="btn btnPrimary" href="/book-consultation">
              Book a consultation <Icon name="arrow-right" />
            </Link>
            <Link className="btn" href="/services">
              All services
            </Link>
          </>
        }
        aside={
          <ServiceGlance
            icon={icon}
            links={[
              { href: "#overview", label: "Overview" },
              { href: "#benefits", label: "Benefits" },
              { href: "#technologies", label: "Technologies & case examples" },
              ...(related.length ? [{ href: "#related", label: "Related services" }] : []),
            ]}
          />
        }
      />

      <section id="overview" className={d.section} aria-labelledby="overview-heading">
        <div className={`container ${d.split}`}>
          <AnimateIn variant="up" className={d.splitLabel}>
            <p className="eyebrow">{service.title}</p>
            <h2 id="overview-heading">Overview</h2>
          </AnimateIn>
          <AnimateIn variant="up" delay={100}>
            <p className={d.bodyLarge}>{service.full_description}</p>
          </AnimateIn>
        </div>
      </section>

      <section id="benefits" className={`${d.section} ${d.sectionAlt}`} aria-labelledby="benefits-heading">
        <div className="container">
          <AnimateIn variant="up" className={d.relatedHead}>
            <div>
              <p className="eyebrow">Outcomes</p>
              <h2 id="benefits-heading">Benefits</h2>
            </div>
          </AnimateIn>
          {service.benefits.length ? (
            <ul className={d.benefits}>
              {service.benefits.map((b, i) => (
                <AnimateIn key={b} tag="li" delay={i * 90} variant="up">
                  <div className={d.benefit}>
                    <span className={d.benefitNum} aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                    <p>{b}</p>
                  </div>
                </AnimateIn>
              ))}
            </ul>
          ) : (
            <p className="muted">
              Security-first delivery, improved reliability, and clearer operations.
            </p>
          )}
        </div>
      </section>

      <section id="technologies" className={d.section} aria-label="Technologies and case examples">
        <div className={`container ${d.pair}`}>
          <AnimateIn variant="left">
            <article className={d.panel}>
              <div className={d.panelHead}>
                <span className={d.panelIcon} aria-hidden="true"><Icon name="layers" /></span>
                <h2>Technologies used</h2>
              </div>
              {service.technologies.length ? (
                <CheckList items={service.technologies} />
              ) : (
                <p className="muted">Selected based on your requirements.</p>
              )}
            </article>
          </AnimateIn>
          <AnimateIn variant="right" delay={100}>
            <article className={`${d.panel} ${d.panelAccent}`}>
              <div className={d.panelHead}>
                <span className={d.panelIcon} aria-hidden="true"><Icon name="file" /></span>
                <h2>Case examples</h2>
              </div>
              <StepList items={caseExamples} />
            </article>
          </AnimateIn>
        </div>
      </section>

      {related.length ? (
        <section id="related" className={`${d.section} ${d.sectionAlt}`} aria-labelledby="related-heading">
          <div className="container">
            <AnimateIn variant="up" className={d.relatedHead}>
              <div>
                <p className="eyebrow">Keep exploring</p>
                <h2 id="related-heading">Related services</h2>
                <p>Explore additional capabilities that complement this engagement.</p>
              </div>
              <Link className="arrowLink" href="/services">
                All services <Icon name="arrow-right" />
              </Link>
            </AnimateIn>
            <div className={d.related}>
              {related.map((s, i) => (
                <AnimateIn key={s.slug} delay={i * 90} variant="up">
                  <ServiceCard slug={s.slug} name={s.title} summary={s.summary} compact headingLevel="h3" />
                </AnimateIn>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <CtaBand
        badge="Next step"
        heading="Talk to an engineer"
        copy="Get a scoped plan, timeline, and security considerations for this service."
        primary={{ href: "/book-consultation", label: "Book a consultation" }}
        secondary={{ href: "/contact", label: "Contact us" }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
