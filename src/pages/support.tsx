import { useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowUpRight,
  Backpack,
  Footprints,
  Leaf,
  Route,
  Search,
  ShieldCheck,
  Users,
  type LucideIcon,
} from "lucide-react";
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
  const [query, setQuery] = useState("");
  const groups = useMemo(() => {
    const q = query.trim().toLowerCase();
    return faqGroups
      .map((g) => ({
        ...g,
        items: g.items.filter((i) => !q || `${i.q} ${i.a}`.toLowerCase().includes(q)),
      }))
      .filter((g) => g.items.length);
  }, [query]);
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

const approachVisual: Record<string, { image: string; icon: LucideIcon }> = {
  Planning: { image: "custom", icon: Route },
  "Guides and team": { image: "toti", icon: Users },
  "Safety in the mountains": { image: "snow", icon: ShieldCheck },
  Equipment: { image: "customComfort", icon: Backpack },
  "Small groups": { image: "customSupport", icon: Footprints },
  "Local communities and the environment": { image: "field", icon: Leaf },
};
const bigNumbers = [
  { n: "2018", t: "The year we started" },
  { n: "6", t: "Regions we work in" },
  { n: "4 to 8", t: "Guests on a trek" },
  { n: "3 to 5", t: "Guests on a serious climb" },
];

export function ApproachPage() {
  const rows = approach.blocks.slice(0, 3);
  const cards = approach.blocks.slice(3);
  return (
    <PageTransition>
      <Hero
        title={approach.heroTitle}
        description={approach.heroSub}
        image="field"
        eyebrow="Our approach"
        breadcrumb="Our approach"
      />
      <section className="section site-width ap-statement">
        <Reveal>
          <div className="eyebrow text-primary">How we work</div>
          <p>
            We do not try to be the biggest operator. We try to be precise, reliable and honest,
            with experienced leaders, structured planning and disciplined execution.
          </p>
        </Reveal>
      </section>
      <section className="section site-width pt-0 ap-rows">
        {rows.map((b, i) => {
          const v = approachVisual[b.title];
          return (
            <Reveal key={b.title} className={`ap-row ${i % 2 ? "is-flipped" : ""}`}>
              <div className="ap-row-image">
                <Photo image={v?.image ?? "field"} />
                <span className="ap-row-num">0{i + 1}</span>
              </div>
              <div className="ap-row-text">
                {v && <v.icon aria-hidden="true" />}
                <h2>{b.title}</h2>
                <p>{b.text}</p>
              </div>
            </Reveal>
          );
        })}
      </section>
      <section className="section ap-cards-section">
        <div className="site-width">
          <SectionHeading eyebrow="And also" title="Three more things we hold to." />
          <Reveal className="ap-cards">
            {cards.map((b, i) => {
              const v = approachVisual[b.title];
              return (
                <article key={b.title}>
                  <div className="ap-card-image">
                    <Photo image={v?.image ?? "field"} />
                  </div>
                  <span className="ap-card-num">0{i + 4}</span>
                  {v && <v.icon aria-hidden="true" />}
                  <h3>{b.title}</h3>
                  <p>{b.text}</p>
                </article>
              );
            })}
          </Reveal>
        </div>
      </section>
      <section className="ap-numbers">
        <div className="site-width">
          {bigNumbers.map((x) => (
            <div key={x.t}>
              <strong>{x.n}</strong>
              <span>{x.t}</span>
            </div>
          ))}
        </div>
      </section>
      <CTA title={approach.ctaTitle} text={approach.ctaText} button="Contact us" />
    </PageTransition>
  );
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
