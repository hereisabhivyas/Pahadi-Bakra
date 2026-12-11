import { Hero } from "@/components/site/shared";
import { legalPages } from "@/data/legal";
export function LegalPage({ kind }: { kind: keyof typeof legalPages }) {
  const page = legalPages[kind];
  return (
    <>
      <Hero title={page.title} description={page.description} eyebrow="Company policies" />
      <section className="section site-width">
        <div className="legal-notice">
          Draft for owner review · TODO: final legal text must be supplied and approved before
          publication.
        </div>
        <div className="legal-copy">
          {page.sections.map((s) => (
            <section key={s.title}>
              <h2>{s.title}</h2>
              <p>{s.text}</p>
            </section>
          ))}
        </div>
      </section>
    </>
  );
}
