import { ConsultationForm } from "@/components/ConsultationForm";
import type { Metadata } from "next";
import Link from "next/link";
import AnimateIn from "@/components/AnimateIn";
import { Icon } from "@/components/Icon";
import PageHero from "@/components/page/PageHero";
import ContactChannels from "@/components/page/ContactChannels";
import { CheckList } from "@/components/page/Lists";
import { buildSchemaGraph, buildWebPageJsonLd } from "@/lib/seo";
import { loadSiteContent } from "@/lib/content";
import { createManagedMetadata, pageSeo } from "@/lib/page-seo";
import e from "@/styles/engage.module.css";

export const revalidate = 0;

const SEO_FALLBACK = {
  title: "Book a Technology Consultation",
  description:
    "Book a consultation with VIZIA Technologies to scope secure software, AI automation, cyber security, cloud, or IoT delivery.",
};

export async function generateMetadata(): Promise<Metadata> {
  return createManagedMetadata(await loadSiteContent(), "book_consultation", {
    ...SEO_FALLBACK,
    path: "/book-consultation",
    imageLabel: "Book consultation",
    keywords: [
      "book technology consultation",
      "software project consultation",
      "AI consultation",
      "cyber security consultation",
    ],
  });
}

export default async function BookConsultationPage() {
  const c = await loadSiteContent();
  const page = c.book_page;
  const seo = pageSeo(c, "book_consultation", SEO_FALLBACK);
  const bookConsultationSchema = buildSchemaGraph([
    buildWebPageJsonLd({ name: seo.title, description: seo.description, path: "/book-consultation" }),
  ]);

  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Book consultation" }]}
        eyebrow="Consultation"
        heading={page.heading}
        lead={page.lead || undefined}
        mark={<Icon name="calendar" />}
      />

      <section className={e.section} aria-label="Consultation request">
        <div className={`container ${e.layout}`}>
          <AnimateIn variant="up" className={e.formPanel}>
            <div className={e.formHead}>
              <span className={e.formIcon} aria-hidden="true"><Icon name="calendar" strokeWidth={1.8} /></span>
              <div>
                <h2 className={e.formTitle}>Request a slot</h2>
                <p className={e.formSub}>Share a few details and we&apos;ll come back with times and next steps.</p>
              </div>
            </div>
            <ConsultationForm source="book-consultation" />
          </AnimateIn>

          <div className={e.sideCol}>
            <AnimateIn variant="right" delay={100} className={`${e.sidePanel} ${e.sideAccent}`}>
              <h2 className={e.sideTitle}>What to prepare</h2>
              <CheckList items={page.prepare} />
              {page.note && <p className={e.sideNote}>{page.note}</p>}
            </AnimateIn>

            <AnimateIn variant="right" delay={180}>
              <ContactChannels
                heading="Prefer to talk now?"
                email={c.contact.email}
                phones={c.contact.phones}
                whatsapp={c.contact.whatsapp}
              />
              <p className={e.sideNote}>
                Or send a general enquiry through the <Link href="/contact">contact page</Link>.
              </p>
            </AnimateIn>
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(bookConsultationSchema) }}
      />
    </>
  );
}
