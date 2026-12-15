import type { Metadata } from "next";
import Link from "next/link";

import { ConsultationForm } from "@/components/ConsultationForm";
import AnimateIn from "@/components/AnimateIn";
import { Icon } from "@/components/Icon";
import PageHero from "@/components/page/PageHero";
import ContactChannels from "@/components/page/ContactChannels";
import { StepList } from "@/components/page/Lists";
import { loadSiteContent } from "@/lib/content";
import { buildContactPageJsonLd, buildSchemaGraph } from "@/lib/seo";
import { createManagedMetadata, pageSeo } from "@/lib/page-seo";
import e from "@/styles/engage.module.css";

export const revalidate = 0;

const SEO_FALLBACK = {
  title: "Contact Our Engineering Team",
  description:
    "Contact VIZIA Technologies to discuss secure software, AI automation, cyber security, IoT, or enterprise infrastructure projects.",
};

export async function generateMetadata(): Promise<Metadata> {
  return createManagedMetadata(await loadSiteContent(), "contact", {
    ...SEO_FALLBACK,
    path: "/contact",
    imageLabel: "Contact engineering",
    keywords: [
      "contact VIZIA Technologies",
      "software consultation",
      "cyber security consultation",
      "AI project consultation",
    ],
  });
}

export default async function ContactPage() {
  const c = await loadSiteContent();
  const CONTACT_EMAIL = c.contact.email;
  const CONTACT_PHONES = c.contact.phones;
  const page = c.contact_page;
  const seo = pageSeo(c, "contact", SEO_FALLBACK);
  const contactSchema = buildSchemaGraph([
    buildContactPageJsonLd({ name: seo.title, description: seo.description, path: "/contact" }),
  ]);

  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
        eyebrow="Get in touch"
        heading={page.heading}
        lead={page.lead || undefined}
        aside={
          <ContactChannels
            heading="Email & Phone"
            email={CONTACT_EMAIL}
            phones={CONTACT_PHONES}
            whatsapp={c.contact.whatsapp}
          />
        }
      />

      <section className={e.section} aria-label="Contact form">
        <div className={`container ${e.layout}`}>
          <AnimateIn variant="up" className={e.formPanel}>
            <div className={e.formHead}>
              <span className={e.formIcon} aria-hidden="true"><Icon name="message" strokeWidth={1.8} /></span>
              <div>
                <h2 className={e.formTitle}>Send a message</h2>
                <p className={e.formSub}>Tell us about your project. Fields marked optional can be left blank.</p>
              </div>
            </div>
            <ConsultationForm source="contact" />
          </AnimateIn>

          <div className={e.sideCol}>
            <AnimateIn variant="right" delay={100} className={e.sidePanel}>
              <h2 className={e.sideTitle}>What happens next</h2>
              <StepList items={page.next_steps} />
              <p className={e.sideNote}>
                Prefer a scheduled call? <Link href="/book-consultation">Book a consultation</Link> or explore our <Link href="/services">service offerings</Link>.
              </p>
            </AnimateIn>

            <AnimateIn variant="right" delay={180} className={e.sidePanel}>
              <h2 className={e.sideTitle}>Response Time</h2>
              <dl className={e.times}>
                {page.response_times.map((r, i) => (
                  <div key={i} className={e.time}>
                    <dt>
                      <Icon name="clock" strokeWidth={1.8} />
                      {r.label}
                    </dt>
                    <dd>{r.value}</dd>
                  </div>
                ))}
              </dl>
              {page.response_note && <p className={e.sideNote}>{page.response_note}</p>}
            </AnimateIn>
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactSchema) }}
      />
    </>
  );
}
