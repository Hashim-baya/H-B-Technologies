import Link from "next/link";
import Image from "next/image";
import styles from "./SiteFooter.module.css";
import { WhatsAppLink } from "./WhatsAppLink";
import { Icon } from "./Icon";
import type { SiteContent } from "@/lib/content";

export function SiteFooter({ content }: { content: SiteContent }) {
  const { footer, contact } = content;
  return (
    <footer className={styles.footer}>
      {/* Red accent line */}
      <div className={styles.accentLine} />

      <div className={`container ${styles.grid}`}>
        {/* ── Brand column ── */}
        <div className={styles.brandCol}>
          <Link href="/" className={styles.brand} aria-label="VIZIA Technologies home">
            <Image
              src="/vizia-logo.png"
              alt=""
              className={styles.logoImg}
              width={349}
              height={285}
              sizes="80px"
            />
            <span className={styles.brandLabel} aria-hidden="true">
              <span className={styles.brandName}><span className={styles.brandV}>V</span>IZIA</span>
              <span className={styles.brandTag}>Technologies</span>
            </span>
          </Link>

          <p className={styles.tagline}>
            {footer.tagline}
          </p>
        </div>

        {/* ── Company links ── */}
        <div>
          <h2 className={styles.colHeading}>Company</h2>
          <nav aria-label="Footer company" className={styles.linkList}>
            {footer.company_links.map((l, i) => (
              <Link key={`${l.href}-${i}`} href={l.href} className={styles.link}>
                {l.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* ── Services links ── */}
        <div>
          <h2 className={styles.colHeading}>Services</h2>
          <nav aria-label="Footer services" className={styles.linkList}>
            {footer.service_links.map((l, i) => (
              <Link key={`${l.href}-${i}`} href={l.href} className={styles.link}>
                {l.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* ── Contact ── */}
        <div className={styles.contact}>
          <h2 className={styles.colHeading}>Get in touch</h2>
          <div className={styles.contactLinks}>
            <a href={`mailto:${contact.email}`} className={styles.contactLink}>
              <Icon name="mail" strokeWidth={1.8} />
              <span>{contact.email}</span>
            </a>
            {contact.phones.map((phone, i) => (
              <a
                key={`${phone}-${i}`}
                href={`tel:${phone.replace(/\s+/g, "")}`}
                className={styles.contactLink}
              >
                <Icon name="phone" strokeWidth={1.8} />
                <span>{phone}</span>
              </a>
            ))}
            <WhatsAppLink
              label="Chat on WhatsApp"
              ariaLabel="Chat with VIZIA Technologies on WhatsApp"
              className={styles.whatsapp}
              variant="inline"
              number={contact.whatsapp}
            />
          </div>
        </div>
      </div>

      <div className={`container ${styles.bottom}`}>
        <p className={styles.meta}>
          © {new Date().getFullYear()} {footer.copyright}
        </p>
        <a href="#main-content" className={styles.toTop}>
          Back to top <Icon name="arrow-up" />
        </a>
      </div>
    </footer>
  );
}
