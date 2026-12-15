"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./FloatingWhatsAppButton.module.css";
import { WhatsAppLink } from "./WhatsAppLink";

/**
 * Regions the floating button must never sit on top of: forms, the footer,
 * call-to-action buttons, links inside sentences and contact-channel lists (which carry their own
 * WhatsApp links). The button steps aside while it would overlap one of
 * them. Add data-fab-avoid to opt other areas in.
 */
const AVOID_SELECTOR = "form, footer, .btn, p a, [data-fab-avoid]";
const CLEARANCE = 8; // px of breathing room around the button

export function FloatingWhatsAppButton({ number }: { number?: string }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [overlapping, setOverlapping] = useState(false);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;

    let frame = 0;
    let settle = 0;
    const check = () => {
      frame = 0;
      // The wrapper keeps its box while faded out, so this rect stays stable.
      const b = wrap.getBoundingClientRect();
      const hit = Array.from(document.querySelectorAll(AVOID_SELECTOR)).some((el) => {
        const r = el.getBoundingClientRect();
        return (
          r.width > 0 &&
          r.left < b.right + CLEARANCE &&
          r.right > b.left - CLEARANCE &&
          r.top < b.bottom + CLEARANCE &&
          r.bottom > b.top - CLEARANCE
        );
      });
      setOverlapping(hit);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(check);
      // Scroll reveals keep moving content for ~0.7s after scrolling stops;
      // check once more when they have settled.
      window.clearTimeout(settle);
      settle = window.setTimeout(check, 800);
    };

    check();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    // Content revealed or expanded after load (animations, accordions) can move regions
    const observer = new ResizeObserver(schedule);
    observer.observe(document.body);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.clearTimeout(settle);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      observer.disconnect();
    };
  }, []);

  return (
    <div
      ref={wrapRef}
      className={`${styles.floatingWrap} ${overlapping ? styles.stepAside : ""}`}
    >
      <WhatsAppLink
        label="WhatsApp"
        ariaLabel="Chat with VIZIA Technologies on WhatsApp"
        className={styles.floatingButton}
        number={number}
      />
    </div>
  );
}
