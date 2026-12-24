import { useSuspenseQuery } from "@tanstack/react-query";
import { pageQuery } from "@/api";
import { Hero } from "@/components/site/shared";
import { legalPages } from "@/data/legal";

const slugByKind: Record<keyof typeof legalPages, string> = {
  privacy: "privacy-policy",
  terms: "terms-and-conditions",
  payment: "payment-policy",
};

export function LegalPage({ kind }: { kind: keyof typeof legalPages }) {
  const { data: doc } = useSuspenseQuery(pageQuery(slugByKind[kind]));
  const fallback = legalPages[kind];
  const hero = doc?.sections.find((s) => s.visible && s.type === "hero");
  const cards = doc?.sections.find((s) => s.visible && s.type === "cards");

  const title = hero?.type === "hero" ? hero.data.title : fallback.title;
  const description =
    hero?.type === "hero" && hero.data.subtitle ? hero.data.subtitle : fallback.description;
  const sections =
    cards?.type === "cards" && cards.data.items.length > 0
      ? cards.data.items.map((item) => ({ title: item.title, text: item.text }))
      : fallback.sections;

  return (
    <>
      <Hero title={title} description={description} eyebrow="Company policies" />
      <section className="section site-width">
        <div className="legal-notice">
          Draft for owner review · TODO: final legal text must be supplied and approved before
          publication.
        </div>
        <div className="legal-copy">
          {sections.map((s) => (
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
