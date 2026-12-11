import { PageHero } from "@/components/page/page-hero";
import { PillLink } from "@/components/page/primitives";

export default function NotFound() {
  return (
    <PageHero
      crumbs={[{ label: "Page not found" }]}
      titleLead="Page not"
      titleAccent="found"
      intro={<p>The page you are looking for does not exist or has moved.</p>}
      className="min-h-[80svh]"
    >
      <PillLink href="/" variant="light">
        Back to Home
      </PillLink>
      <PillLink href="/contact-us" variant="outline">
        Contact Us
      </PillLink>
    </PageHero>
  );
}
