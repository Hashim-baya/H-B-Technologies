import Link from "next/link";

import AnimateIn from "@/components/AnimateIn";
import PageHero from "@/components/page/PageHero";
import { createPageMetadata, noIndexFollowRobots } from "@/lib/seo";
import styles from "./privacy.module.css";

export const metadata = createPageMetadata({
  title: "Privacy Policy",
  description: "Learn how VIZIA Technologies handles contact submissions, analytics, cookies, and privacy choices.",
  path: "/privacy-policy",
  robots: noIndexFollowRobots,
});

const SECTIONS = [
  { id: "information", title: "Information we receive" },
  { id: "cookies", title: "Cookies and analytics" },
  { id: "questions", title: "Questions" },
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        compact
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]}
        eyebrow="Legal"
        heading="Privacy Policy"
        lead="VIZIA Technologies uses information submitted through its forms and contact channels to respond to enquiries and deliver requested services."
      />

      <section className={styles.section}>
        <div className={`container ${styles.layout}`}>
          <nav className={styles.toc} aria-label="Privacy policy sections">
            <p className={styles.tocTitle}>On this page</p>
            <ol>
              {SECTIONS.map((s, i) => (
                <li key={s.id}>
                  <a href={`#${s.id}`}>
                    <span aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                    {s.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className={styles.body}>
            <AnimateIn tag="article" variant="up" className={styles.block}>
              <h2 id="information"><span aria-hidden="true">01</span>Information we receive</h2>
              <p>
                Contact and consultation forms may collect the details you choose to submit, such as your name, email address, phone number, company, and project requirements.
              </p>
            </AnimateIn>

            <AnimateIn tag="article" variant="up" className={styles.block}>
              <h2 id="cookies"><span aria-hidden="true">02</span>Cookies and analytics</h2>
              <p>
                Optional analytics and measurement tools may be enabled through the site&apos;s consent controls. You can reject optional categories or change your choices through the cookie preferences interface.
              </p>
            </AnimateIn>

            <AnimateIn tag="article" variant="up" className={styles.block}>
              <h2 id="questions"><span aria-hidden="true">03</span>Questions</h2>
              <p>
                For privacy questions or requests about information you submitted, please <Link href="/contact">contact VIZIA Technologies</Link>.
              </p>
            </AnimateIn>
          </div>
        </div>
      </section>
    </>
  );
}
