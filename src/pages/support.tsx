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
  return (
    <PageTransition>
      <Hero
        title="Preparation guide"
        description="Fitness, altitude, gear, insurance and documents: what to do before your trip."
        image="treks"
        eyebrow="Plan your trip"
        breadcrumb="Preparation guide"
      />
      <section className="section site-width">
        <p className="region-intro">{prepIntro}</p>
        <div className="prep-layout">
          <nav className="prep-nav" aria-label="On this page">
            {prepSections.map((s) => (
              <a key={s.id} href={`#${s.id}`}>
                {s.title}
              </a>
            ))}
          </nav>
          <div>
            {prepSections.map((s) => (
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
                        {prepFitness.map((f) => (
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
                        {prepPacking.map((p) => (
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
  return (
    <PageTransition>
      <Hero
        title={skiCopy.heroTitle}
        description={skiCopy.heroSub}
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
          description={skiCopy.intro}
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
          <h2>{skiCopy.forWhoTitle}</h2>
          <p>{skiCopy.forWho}</p>
        </div>
        <div>
          <h2>{skiCopy.safetyTitle}</h2>
          <p>{skiCopy.safety}</p>
        </div>
      </section>
      <CTA title="Want a custom ski trip?" button="Customize the tour" />
    </PageTransition>
  );
}
