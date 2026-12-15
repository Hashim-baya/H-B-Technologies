"use client";

import { useEffect, useRef } from "react";

export default function ScrollProgress() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frameId = 0;

    const onScroll = () => {
      cancelAnimationFrame(frameId);
      frameId = window.requestAnimationFrame(() => {
        const { scrollTop, scrollHeight, clientHeight } = document.documentElement;
        const total = scrollHeight - clientHeight;
        const progress = total > 0 ? Math.min(scrollTop / total, 1) : 0;
        if (barRef.current) {
          // transform only: no layout work on scroll
          barRef.current.style.transform = `scaleX(${progress})`;
        }
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div
      ref={barRef}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        zIndex: 200,
        height: "3px",
        width: "100%",
        transform: "scaleX(0)",
        transformOrigin: "left center",
        background: "linear-gradient(90deg, #C8102E, #FF6B6B)",
        pointerEvents: "none",
        willChange: "transform",
      }}
      aria-hidden="true"
    />
  );
}
