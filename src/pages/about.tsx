import { useSuspenseQuery } from "@tanstack/react-query";
import { guidesQuery } from "@/api";
import { copy } from "@/data/siteConfig";
import { Hero, GuideCard, SectionHeading, CTA, PageTransition } from "@/components/site/shared";
export function AboutPage() {
  const { data: guides } = useSuspenseQuery(guidesQuery);
  return (
    <PageTransition>
      <Hero
        title={copy.about.title}
        description={copy.about.intro}
        image="climbs"
        eyebrow="Our team · Our approach"
      />
      <section className="section site-width">
        <div className="editorial-grid">
          {copy.about.sections.map((s) => (
            <article key={s.title}>
              <h2>{s.title}</h2>
              <p>{s.text}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="section border-t border-stone">
        <div className="site-width">
          <SectionHeading
            eyebrow="People, not just credentials"
            title="Meet your mountain partners."
          />
          <div className="guide-grid team-full">
            {guides.map((g) => (
              <GuideCard guide={g} key={g.id} />
            ))}
          </div>
        </div>
      </section>
      <CTA title="Good journeys start with the right people." button="Meet us in conversation" />
    </PageTransition>
  );
}
