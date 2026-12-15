import type { Service } from "@/content/services";
import { getServiceBySlug } from "@/content/services";
import Link from "next/link";
import { notFound } from "next/navigation";
import AnimateIn from "@/components/AnimateIn";
import { Icon } from "@/components/Icon";
import PageHero from "@/components/page/PageHero";
import CtaBand from "@/components/page/CtaBand";
import { CheckList, ChipList, StepList } from "@/components/page/Lists";
import ServiceGlance from "@/components/service/ServiceGlance";
import { serviceIcon } from "@/lib/service-icons";
import d from "@/components/service/ServiceDetail.module.css";
import { absoluteUrl, buildBreadcrumbJsonLd, buildSchemaGraph, buildServiceJsonLd, buildWebPageJsonLd } from "@/lib/seo";
import { getCanonicalServiceSlug } from "@/lib/url-governance";

type Props = {
  slug: string;
};

function buildSeoSummary(service: Service) {
  const keywords = service.keywords.slice(0, 4).join(", ");
  return `${service.name} services for teams that need ${keywords}. We design secure, SEO-ready, and scalable delivery plans tailored to your business goals.`;
}

function buildAudience(service: Service) {
  return [
    `Businesses that need ${service.name.toLowerCase()} with strong security and performance foundations.`,
    `Teams that want SEO-friendly, conversion-focused digital experiences backed by reliable engineering.`,
    `Organizations that need a clear roadmap, predictable delivery, and long-term maintainability.`,
  ];
}

export default function ServiceDetailPage({ slug }: Props) {
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const seoSummary = buildSeoSummary(service);
  const audience = buildAudience(service);
  const canonicalSlug = getCanonicalServiceSlug(service.slug);
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: service.name, path: `/services/${canonicalSlug}` },
  ]);
  const serviceUrl = absoluteUrl(`/services/${canonicalSlug}`);
  const jsonLd = buildSchemaGraph([
    buildWebPageJsonLd({
      name: `${service.name} Services`,
      description: service.summary,
      path: `/services/${canonicalSlug}`,
      mainEntityId: `${serviceUrl}#service`,
    }),
    buildServiceJsonLd({
      slug: service.slug,
      title: service.name,
      description: service.summary,
      keywords: service.keywords,
    }),
    breadcrumbJsonLd,
  ]);

  const icon = serviceIcon(service.slug, service.name);

  return (
    <>
      <PageHero
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: service.name },
        ]}
        eyebrow="Professional service"
        heading={service.name}
        lead={service.summary}
        mark={<Icon name={icon} />}
        actions={
          <>
            <Link className="btn btnPrimary" href="/book-consultation">
              Book consultation <Icon name="arrow-right" />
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
              { href: "#challenge", label: "Challenge & approach" },
              { href: "#why", label: "Why clients choose us" },
              { href: "#capabilities", label: "Capabilities & audience" },
              { href: "#focus", label: "SEO and content focus" },
            ]}
          />
        }
      >
        <p>{seoSummary}</p>
      </PageHero>

      <section id="challenge" className={d.section} aria-label="Challenge and delivery approach">
        <div className={`container ${d.pair}`}>
          <AnimateIn variant="left">
            <article className={d.panel}>
              <div className={d.panelHead}>
                <span className={d.panelIcon} aria-hidden="true"><Icon name="compass" /></span>
                <h2>What this service solves</h2>
              </div>
              <p className={d.panelNote}>
                We focus on reducing risk, improving search visibility, and delivering a
                better user experience with measurable business outcomes.
              </p>
              <CheckList items={service.problem} />
            </article>
          </AnimateIn>
          <AnimateIn variant="right" delay={100}>
            <article className={`${d.panel} ${d.panelAccent}`}>
              <div className={d.panelHead}>
                <span className={d.panelIcon} aria-hidden="true"><Icon name="rocket" /></span>
                <h2>Delivery approach</h2>
              </div>
              <p className={d.panelNote}>
                Every engagement is planned around security-first delivery, scalable
                implementation, and clear acceptance criteria.
              </p>
              <StepList items={service.solution} />
            </article>
          </AnimateIn>
        </div>
      </section>

      <section id="why" className={`${d.section} ${d.sectionAlt}`} aria-labelledby="why-heading">
        <div className="container">
          <AnimateIn variant="up" className={d.relatedHead}>
            <div>
              <p className="eyebrow">Outcomes</p>
              <h2 id="why-heading">Why clients choose VIZIA Technologies</h2>
            </div>
          </AnimateIn>
          <ul className={d.benefits}>
            {service.benefits.map((item, i) => (
              <AnimateIn key={item} tag="li" delay={i * 90} variant="up">
                <div className={d.benefit}>
                  <span className={d.benefitNum} aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                  <p>{item}</p>
                </div>
              </AnimateIn>
            ))}
          </ul>
        </div>
      </section>

      <section id="capabilities" className={d.section} aria-label="Capabilities and audience">
        <div className={`container ${d.pair}`}>
          <AnimateIn variant="left">
            <article className={d.panel}>
              <div className={d.panelHead}>
                <span className={d.panelIcon} aria-hidden="true"><Icon name="layers" /></span>
                <h2>Core technologies and capabilities</h2>
              </div>
              <CheckList items={service.technologies} />
            </article>
          </AnimateIn>
          <AnimateIn variant="right" delay={100}>
            <article className={d.panel}>
              <div className={d.panelHead}>
                <span className={d.panelIcon} aria-hidden="true"><Icon name="users" /></span>
                <h2>Who this service is for</h2>
              </div>
              <CheckList items={audience} />
            </article>
          </AnimateIn>
        </div>
      </section>

      <section id="focus" className={`${d.section} ${d.sectionAlt}`} aria-labelledby="focus-heading">
        <div className={`container ${d.split}`}>
          <AnimateIn variant="up" className={d.splitLabel}>
            <p className="eyebrow">Focus areas</p>
            <h2 id="focus-heading">SEO and content focus</h2>
          </AnimateIn>
          <AnimateIn variant="up" delay={100}>
            <p className={d.bodyText}>
              {service.name}, {service.keywords.join(", ")}, secure development,
              performance optimization, and conversion-focused digital delivery.
            </p>
            <ChipList items={service.keywords} label={`${service.name} focus keywords`} />
          </AnimateIn>
        </div>
      </section>

      <CtaBand
        badge="Next step"
        heading="Talk to an engineer"
        copy={`Get a scoped plan, timeline, and delivery strategy for ${service.name.toLowerCase()}.`}
        primary={{ href: "/book-consultation", label: "Book consultation" }}
        secondary={{ href: "/contact", label: "Contact us" }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
