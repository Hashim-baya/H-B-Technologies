"use client";

import { useEffect } from "react";
import Link from "next/link";
import StatusPage from "@/components/page/StatusPage";

interface ErrorPageProps {
  error?: Error & { digest?: string };
  reset?: () => void;
}

export default function Error({ error, reset }: ErrorPageProps) {
  useEffect(() => {
    console.error("Server Error:", error);

    const gtag = (window as Window & { gtag?: (...args: unknown[]) => void }).gtag;
    if (typeof window !== "undefined" && gtag) {
      gtag("event", "exception", {
        description: `500 - Server Error: ${error?.message || "Unknown error"}`,
        fatal: true,
      });
    }
  }, [error]);

  return (
    <StatusPage
      code="500"
      heading="Server Error"
      message={<p>Something went wrong on our end. Our team has been notified and is working to fix it.</p>}
      actions={
        <>
          <button className="btn btnPrimary" type="button" onClick={() => reset?.()}>
            Try Again
          </button>
          <Link className="btn" href="/">
            Go Home
          </Link>
        </>
      }
    >
      {error?.digest && (
        <p className="muted">
          <small>Error Reference: {error.digest}</small>
        </p>
      )}
      <p className="muted">
        <strong>Need help?</strong>{" "}
        <Link href="/contact">Contact our support team</Link>
      </p>
    </StatusPage>
  );
}
