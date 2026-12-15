"use client";

import React, { useEffect, useRef, ReactNode, CSSProperties, type JSX } from "react";

interface Props {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  /** Delay in ms before the reveal starts (use for staggering siblings). */
  delay?: number;
  variant?: "up" | "left" | "right" | "scale" | "fade";
  threshold?: number;
  tag?: keyof JSX.IntrinsicElements;
}

const VARIANT_CLASS: Record<NonNullable<Props["variant"]>, string> = {
  up: "reveal",
  left: "revealLeft",
  right: "revealRight",
  scale: "revealScale",
  fade: "revealFade",
};

/**
 * Reveals its children once they scroll into view, using opacity and
 * transform only (no layout work). Users who prefer reduced motion, and
 * browsers without IntersectionObserver, get the content immediately.
 */
export default function AnimateIn({
  children,
  className = "",
  style,
  delay = 0,
  variant = "up",
  threshold = 0.15,
  tag: Tag = "div",
}: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || typeof IntersectionObserver === "undefined") {
      el.classList.add("revealed");
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        // Elements taller than the viewport may never reach the ratio, so a
        // quarter of the viewport in view also counts as "visible".
        const enough =
          entry.intersectionRatio >= threshold ||
          entry.intersectionRect.height >= window.innerHeight * 0.25;
        if (entry.isIntersecting && enough) {
          el.style.transitionDelay = `${delay}ms`;
          el.classList.add("revealed");
          observer.unobserve(el);
        }
      },
      // Start slightly before the element is fully in view so scrolling
      // never waits on content.
      { threshold: [0, 0.05, 0.1, threshold, 0.5], rootMargin: "0px 0px -6% 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [delay, threshold]);

  const AnyTag = Tag as "div";
  return (
    <AnyTag
      ref={ref as React.RefObject<HTMLDivElement>}
      className={`${VARIANT_CLASS[variant]} ${className}`.trim()}
      style={style}
    >
      {children}
    </AnyTag>
  );
}
