import Link from "next/link";
import { createPageMetadata, noIndexNoFollowRobots } from "@/lib/seo";
import StatusPage from "@/components/page/StatusPage";

/**
 * 410 Gone Error Page
 *
 * RFC 7231: The 410 (Gone) status code indicates that access to the target
 * resource is no longer available at the origin server and this condition is
 * likely to be permanent.
 *
 * Use cases:
 * - Content that has been permanently deleted
 * - Services that have been discontinued
 * - Old product versions no longer supported
 * - Deprecated API endpoints
 *
 * Difference from 404:
 * - 404: Server doesn't know if resource existed
 * - 410: Server knows resource existed but is permanently gone
 *
 * Production Implementation:
 * - Clear indication content is gone forever
 * - Alternative resources suggestion
 * - Archive/historical note if applicable
 */

export const metadata = createPageMetadata({
  title: "Resource Gone",
  description: "This resource is no longer available and has been permanently removed.",
  path: "/410",
  imageLabel: "Resource gone",
  robots: noIndexNoFollowRobots,
});

export default function Gone() {
  return (
    <StatusPage
      code="410"
      heading="Resource Gone"
      message={
        <p>
          This resource is no longer available and has been permanently removed.
          It will not be restored.
        </p>
      }
      actions={
        <Link className="btn btnPrimary" href="/">
          Go Home
        </Link>
      }
      suggestionsTitle="Looking for something?"
      suggestions={[
        { href: "/services", label: "View our current services" },
        { href: "/about", label: "Learn about VIZIA Technologies" },
        { href: "/contact", label: "Get in touch with us" },
      ]}
    />
  );
}
