import { Icon } from "@/components/Icon";
import { getWhatsAppUrl, WHATSAPP_DEFAULT_MESSAGE } from "@/lib/whatsapp";
import styles from "./ContactChannels.module.css";

interface Props {
  email: string;
  phones: string[];
  whatsapp?: string;
  heading?: string;
  headingLevel?: "h2" | "h3";
  /** Visual weight: "panel" (framed) or "plain". */
  variant?: "panel" | "plain";
}

const WhatsAppGlyph = () => (
  <svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" aria-hidden="true" focusable="false">
    <path d="M20.5 3.5A10.3 10.3 0 0 0 12.1 0C6.4 0 1.8 4.6 1.8 10.3c0 2 0.5 3.8 1.5 5.4L1 24l8.5-2.2a10.2 10.2 0 0 0 4.9 1.2h.1c5.7 0 10.3-4.6 10.3-10.3 0-2.8-1.1-5.5-3.1-7.4Zm-8.4 18a8.3 8.3 0 0 1-4.2-1.1l-.3-.2-5 1.3 1.3-4.9-.2-.3a8.4 8.4 0 0 1-1.3-4.4c0-4.6 3.7-8.3 8.3-8.3 2.2 0 4.3.9 5.8 2.4a8.1 8.1 0 0 1 2.4 5.8c0 4.6-3.7 8.3-8.3 8.3Zm4.8-6.3c-.3-.1-1.8-.9-2-1s-.4-.1-.6.1-.7 1-.9 1.2c-.2.2-.3.2-.6.1a6.9 6.9 0 0 1-2.1-1.3 7.9 7.9 0 0 1-1.4-1.8c-.1-.2 0-.4.1-.5l.4-.5c.1-.2.2-.3.2-.5 0-.1 0-.3-.1-.4s-.6-1.4-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.6.3-.2.2-.8.8-.8 1.9s.8 2.1.9 2.2c.1.1 1.6 2.5 3.9 3.5 2.3 1 2.3.7 2.7.7s1.4-.6 1.6-1.1c.2-.5.2-.9.1-1 0-.1-.2-.2-.5-.3Z" />
  </svg>
);

/** Email, phone numbers and WhatsApp as large, tappable rows. */
export default function ContactChannels({
  email,
  phones,
  whatsapp,
  heading,
  headingLevel = "h2",
  variant = "panel",
}: Props) {
  const Heading = headingLevel;
  return (
    <div className={`${styles.channels} ${variant === "panel" ? styles.panel : ""}`}>
      {heading && <Heading className={styles.heading}>{heading}</Heading>}
      <ul className={styles.list} data-fab-avoid="">
        <li>
          <a className={styles.row} href={`mailto:${email}`}>
            <span className={styles.icon} aria-hidden="true"><Icon name="mail" strokeWidth={1.8} /></span>
            <span className={styles.text}>
              <span className={styles.label}>Email</span>
              <span className={styles.value}>{email}</span>
            </span>
            <Icon name="arrow-right" className={styles.arrow} />
          </a>
        </li>
        {phones.length > 0 && (
          <li className={styles.row}>
            <span className={styles.icon} aria-hidden="true"><Icon name="phone" strokeWidth={1.8} /></span>
            <span className={styles.text}>
              <span className={styles.label}>Phone</span>
              <span className={styles.phones}>
                {phones.map((phone, i) => (
                  <a key={`${phone}-${i}`} className={styles.value} href={`tel:${phone.replace(/\s+/g, "")}`}>
                    {phone}
                  </a>
                ))}
              </span>
            </span>
          </li>
        )}
        <li>
          <a
            className={`${styles.row} ${styles.whatsapp}`}
            href={getWhatsAppUrl(WHATSAPP_DEFAULT_MESSAGE, whatsapp)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with VIZIA Technologies on WhatsApp (opens in a new tab)"
          >
            <span className={styles.icon} aria-hidden="true"><WhatsAppGlyph /></span>
            <span className={styles.text}>
              <span className={styles.label}>WhatsApp</span>
              <span className={styles.value}>Chat with Us on WhatsApp</span>
            </span>
            <Icon name="external" className={styles.arrow} />
          </a>
        </li>
      </ul>
    </div>
  );
}
