import { useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { faqsQuery, pageQuery } from "@/api";
import { SectionRenderer } from "@/components/sections/section-renderer";
import { ArrowUpRight, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  CTA,
  Hero,
  PageTransition,
  Photo,
  Reveal,
  SectionHeading,
} from "@/components/site/shared";
import {
  approach,
  faqGroups,
  prepFitness,
  prepIntro,
  prepPacking,
  prepSections,
  skiCopy,
} from "@/data/support";

export function PreparationPage() {
  const { data: doc } = useSuspenseQuery(pageQuery("preparation-guide"));
  const hero = doc?.sections.find((s) => s.visible && s.type === "hero");
  const introSec = doc?.sections.find((s) => s.visible && s.id === "prep-intro");
  const fitnessCard = doc?.sections.find((s) => s.visible && s.id === "prep-fitness");
  const packingCard = doc?.sections.find((s) => s.visible && s.id === "prep-packing");
  const proseSections =
    doc?.sections.filter(
      (s) => s.visible && s.type === "richText" && s.id !== "prep-intro",
    ) ?? [];

  const title = hero?.type === "hero" ? hero.data.title : "Preparation guide";
  const description =
    hero?.type === "hero" && hero.data.subtitle
      ? hero.data.subtitle
      : "Fitness, altitude, gear, insurance and documents: what to do before your trip.";
  const image = (hero?.type === "hero" && hero.data.image) || "treks";
  const eyebrow = (hero?.type === "hero" && hero.data.eyebrow) || "Plan your trip";
  const introText =
    introSec?.type === "richText" && introSec.data.body[0] ? introSec.data.body[0] : prepIntro;

  const fitnessRows =
    fitnessCard?.type === "cards" && fitnessCard.data.items.length > 0
      ? fitnessCard.data.items.map((item) => {
          const [means = "", train = ""] = item.text.split(" || ");
          return { level: item.title, means, train };
        })
      : prepFitness;

  const packingRows =
    packingCard?.type === "cards" && packingCard.data.items.length > 0
      ? packingCard.data.items.map((item) => ({ group: item.title, items: item.text }))
      : prepPacking;

  const sectionsList: { id: string; title: string; body?: string }[] =
    doc && proseSections.length > 0
      ? [
          {
            id: "fitness",
            title:
              fitnessCard?.type === "cards" && fitnessCard.data.heading
                ? fitnessCard.data.heading
                : "1. Fitness",
            body: "Match your training to the trip's Fitness Level.",
          },
          ...proseSections
            .filter((s) => s.type === "richText")
            .slice(0, 2)
            .map((s) => ({
              id: s.type === "richText" ? (s.data.eyebrow ?? s.id) : s.id,
              title: s.type === "richText" ? (s.data.heading ?? "") : "",
              body: s.type === "richText" ? s.data.body.join(" ") : undefined,
            })),
          {
            id: "packing",
            title:
              packingCard?.type === "cards" && packingCard.data.heading
                ? packingCard.data.heading
                : "4. Packing list (all trips)",
          },
          ...proseSections
            .filter((s) => s.type === "richText")
            .slice(2)
            .map((s) => ({
              id: s.type === "richText" ? (s.data.eyebrow ?? s.id) : s.id,
              title: s.type === "richText" ? (s.data.heading ?? "") : "",
              body: s.type === "richText" ? s.data.body.join(" ") : undefined,
            })),
        ]
      : prepSections;

  return (
    <PageTransition>
      <Hero
        title={title}
        description={description}
        image={image}
        eyebrow={eyebrow}
        breadcrumb="Preparation guide"
      />
      <section className="section site-width">
        <p className="region-intro">{introText}</p>
        <div className="prep-layout">
          <nav className="prep-nav" aria-label="On this page">
            {sectionsList.map((s) => (
              <a key={s.id} href={`#${s.id}`}>
                {s.title}
              </a>
            ))}
          </nav>
          <div>
            {sectionsList.map((s) => (
              <section key={s.id} id={s.id} className="detail-section prep-section">
                <h2>{s.title}</h2>
                {s.body && <p>{s.body}</p>}
                {s.id === "fitness" && (
                  <div className="table-scroll">
                    <table className="data-table">
                      <thead>
                        <tr>
                          <th scope="col">Level on the trip page</th>
                          <th scope="col">What it means</th>
                          <th scope="col">Training to do</th>
                        </tr>
                      </thead>
                      <tbody>
                        {fitnessRows.map((f) => (
                          <tr key={f.level}>
                            <th scope="row">{f.level}</th>
                            <td>{f.means}</td>
                            <td>{f.train}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
                {s.id === "packing" && (
                  <div className="table-scroll">
                    <table className="data-table">
                      <tbody>
                        {packingRows.map((p) => (
                          <tr key={p.group}>
                            <th scope="row">{p.group}</th>
                            <td>{p.items}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
            ))}
          </div>
        </div>
      </section>
      <CTA title="Ready! Book Now" button="Book now" />
    </PageTransition>
  );
}

export function FaqPage() {
  const { data: faqGroups } = useSuspenseQuery(faqsQuery);
  const [query, setQuery] = useState("");
  const groups = useMemo(() => {
    const q = query.trim().toLowerCase();
    return faqGroups
      .map((g) => ({
        ...g,
        items: g.items.filter((i) => !q || `${i.q} ${i.a}`.toLowerCase().includes(q)),
      }))
      .filter((g) => g.items.length);
  }, [query, faqGroups]);
  return (
    <PageTransition>
      <Hero
        title="Frequently asked questions"
        description="Booking, fitness, planning and safety, answered plainly."
        image="climbs"
        eyebrow="Plan your trip"
        breadcrumb="FAQ"
      />
      <section className="section site-width faq-layout">
        <label className="faq-search">
          <Search aria-hidden="true" />
          <input
            type="search"
            placeholder="Search the questions"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search the FAQ"
          />
        </label>
        {groups.length === 0 && (
          <p>No question matches “{query}”. Write to us and we will answer it.</p>
        )}
        {groups.map((g) => (
          <div key={g.title} className="faq-group">
            <h2>{g.title}</h2>
            {g.items.map((i, idx) => (
              <Accordion key={i.q} title={i.q} open={idx === 0 && !query}>
                <p>{i.a}</p>
              </Accordion>
            ))}
          </div>
        ))}
      </section>
      <CTA title="Still have a question?" button="Contact us" />
    </PageTransition>
  );
}

/** Renders a page built from sections, or a friendly message if the page is missing. */
export function SectionPage({ slug }: { slug: string }) {
  const { data: page } = useSuspenseQuery(pageQuery(slug));
  return (
    <PageTransition>
      {page ? (
        <SectionRenderer sections={page.sections} />
      ) : (
        <section className="section site-width thank-you">
          <h1>This page is not available.</h1>
          <p>It may have moved. You can head back to the home page or contact us.</p>
        </section>
      )}
    </PageTransition>
  );
}

export function ApproachPage() {
  return <SectionPage slug="our-approach" />;
}

export function ThankYouPage() {
  return (
    <PageTransition>
      <section className="section site-width thank-you">
        <div className="eyebrow text-primary">Message received</div>
        <h1>Thank you, we have your message.</h1>
        <p>
          A member of the team will reply within one working day on WhatsApp or email. Weekdays 9 AM
          to 7 PM IST, weekends 9 AM to 2 PM IST.
        </p>
        <div className="hero-actions">
          <Button asChild>
            <Link to="/">Back to Home</Link>
          </Button>
          <Button asChild variant="outline">
            <Link to="/regions">
              View regions <ArrowUpRight />
            </Link>
          </Button>
        </div>
      </section>
    </PageTransition>
  );
}

export function SkiHubPage({
  rows,
}: {
  rows: {
    name: string;
    region: string;
    regionSlug: string;
    days: number;
    price?: number;
    slug?: string;
    level: string;
  }[];
}) {
  const { data: doc } = useSuspenseQuery(pageQuery("ski"));
  const hubSec = doc?.sections.find((s) => s.visible && s.id === "ski-hub");
  const detailsCard = doc?.sections.find((s) => s.visible && s.id === "ski-details");
  const cta = doc?.sections.find((s) => s.visible && s.type === "cta");

  const heroTitle =
    hubSec?.type === "richText" && hubSec.data.heading ? hubSec.data.heading : skiCopy.heroTitle;
  const heroSub =
    hubSec?.type === "richText" && hubSec.data.body[0] ? hubSec.data.body[0] : skiCopy.heroSub;
  const intro =
    hubSec?.type === "richText" && hubSec.data.body[1] ? hubSec.data.body[1] : skiCopy.intro;
  const detailItems =
    detailsCard?.type === "cards" && detailsCard.data.items.length >= 2
      ? detailsCard.data.items
      : [
          { title: skiCopy.forWhoTitle, text: skiCopy.forWho },
          { title: skiCopy.safetyTitle, text: skiCopy.safety },
        ];
  const ctaTitle = cta?.type === "cta" ? cta.data.title : "Want a custom ski trip?";

  return (
    <PageTransition>
      <Hero
        title={heroTitle}
        description={heroSub}
        image="snow"
        eyebrow="Ski touring and ski mountaineering"
      >
        <Button asChild>
          <a href="#ski-trips">
            View ski trips <ArrowUpRight />
          </a>
        </Button>
      </Hero>
      <section className="section site-width">
        <SectionHeading
          eyebrow="Ski tours"
          title="Backcountry skiing, done properly."
          description={intro}
        />
      </section>
      <section className="section site-width pt-0" id="ski-trips">
        <SectionHeading eyebrow="Ski trips" title="Four ways to ski the Himalaya." />
        <div className="ski-grid">
          {rows.map((r) => {
            const body = (
              <>
                <span className="trip-region">{r.region}</span>
                <h3>{r.name}</h3>
                <p>
                  {r.days} days · {r.level}
                </p>
                <strong>{r.price ? `₹${r.price.toLocaleString("en-IN")}` : "On request"}</strong>
                <span className="text-link">
                  {r.slug ? "View trip" : "Enquire for details"} <ArrowUpRight />
                </span>
              </>
            );
            return r.slug ? (
              <Link key={r.name} to="/ski/$slug" params={{ slug: r.slug }} className="ski-card">
                {body}
              </Link>
            ) : (
              <Link key={r.name} to="/contact" className="ski-card">
                {body}
              </Link>
            );
          })}
        </div>
      </section>
      <section className="section site-width pt-0 two-columns">
        <div>
          <h2>{detailItems[0]?.title}</h2>
          <p>{detailItems[0]?.text}</p>
        </div>
        <div>
          <h2>{detailItems[1]?.title}</h2>
          <p>{detailItems[1]?.text}</p>
        </div>
      </section>
      <CTA title={ctaTitle} button="Customize the tour" />
    </PageTransition>
  );
}
