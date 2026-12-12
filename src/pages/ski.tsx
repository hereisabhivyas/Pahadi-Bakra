import { CTA, Hero, PageTransition } from "@/components/site/shared";
import { copy } from "@/data/siteConfig";

export function SkiPage() {
  return (
    <PageTransition>
      <Hero
        title={copy.ski.title}
        description={copy.ski.description}
        image="treks"
        eyebrow="Coming soon"
      />
      <CTA title="Interested in future ski trips?" button="Contact our team" />
    </PageTransition>
  );
}
