import Link from "next/link";
import { createPageMetadata, noIndexNoFollowRobots } from "@/lib/seo";
import StatusPage from "@/components/page/StatusPage";

export const metadata = createPageMetadata({
  title: "Page Not Found",
  description: "This VIZIA Technologies page was not found. Return home or explore our secure software and technology services.",
  path: "/404",
  imageLabel: "Page not found",
  robots: noIndexNoFollowRobots,
});

export default function NotFound() {
  return (
    <StatusPage
      code="404"
      heading="Page not found"
      message={<p>The page you’re looking for doesn’t exist or was moved.</p>}
      actions={
        <Link className="btn btnPrimary" href="/">
          Go home
        </Link>
      }
      suggestions={[
        { href: "/services", label: "Explore our services" },
        { href: "/about", label: "About VIZIA Technologies" },
        { href: "/contact", label: "Contact us" },
      ]}
    />
  );
}
