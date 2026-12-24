import { Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import {
  ArrowUpRight,
  Backpack,
  CalendarDays,
  Compass,
  Footprints,
  Leaf,
  Map as MapIcon,
  Mountain,
  Route,
  ShieldCheck,
  Users,
  type LucideIcon,
} from "lucide-react";
import { tripsQuery } from "@/api";
import { Button } from "@/components/ui/button";
import { Hero, Photo, Reveal, SectionHeading, TripCard } from "@/components/site/shared";
import type { IconName, PageButton, PageSection } from "@/types";

const icons: Record<IconName, LucideIcon> = {
  route: Route,
  users: Users,
  shield: ShieldCheck,
  backpack: Backpack,
  footprints: Footprints,
  leaf: Leaf,
  mountain: Mountain,
  compass: Compass,
  calendar: CalendarDays,
  map: MapIcon,
};

/** Internal paths use the router (no full reload); anything else is a normal link. */
function SmartLink({ button, variant }: { button: PageButton; variant?: "outline" }) {
  const internal = button.href.startsWith("/");
  return (
    <Button asChild variant={variant} className={variant ? "hero-outline" : undefined}>
      {internal ? (
        <Link to={button.href as never}>
          {button.label} <ArrowUpRight />
        </Link>
      ) : (
        <a href={button.href} rel="noopener noreferrer">
          {button.label} <ArrowUpRight />
        </a>
      )}
    </Button>
  );
}

function TripGridSection({ data }: { data: Extract<PageSection, { type: "tripGrid" }>["data"] }) {
  const { data: trips } = useSuspenseQuery(
    tripsQuery({ type: data.tripType, region: data.region }),
  );
  return (
    <section className="section site-width">
      <SectionHeading eyebrow={data.eyebrow ?? "Trips"} title={data.heading} />
      <Reveal className="trip-grid">
        {trips.slice(0, data.limit ?? 6).map((t) => (
          <TripCard key={t.slug} trip={t} />
        ))}
      </Reveal>
    </section>
  );
}

function renderSection(section: PageSection) {
  switch (section.type) {
    case "hero": {
      const d = section.data;
      return (
        <Hero
          key={section.id}
          title={d.title}
          description={d.subtitle}
          image={d.image}
          eyebrow={d.eyebrow}
        >
          {d.buttons?.map((b, i) => (
            <SmartLink key={b.label} button={b} variant={i > 0 ? "outline" : undefined} />
          ))}
        </Hero>
      );
    }
    case "richText": {
      const d = section.data;
      return (
        <section key={section.id} className="section site-width ap-statement">
          <Reveal>
            {d.eyebrow && <div className="eyebrow text-primary">{d.eyebrow}</div>}
            {d.heading && <h2 className="rp-h2">{d.heading}</h2>}
            {d.body.map((p, i) => (
              <p key={i} className={d.size === "lead" ? "" : "prose-block"}>
                {p}
              </p>
            ))}
          </Reveal>
        </section>
      );
    }
    case "imageText": {
      const d = section.data;
      const Icon = d.icon ? icons[d.icon] : undefined;
      return (
        <section key={section.id} className="section site-width pt-0 ap-rows">
          <Reveal className={`ap-row ${d.flip ? "is-flipped" : ""}`}>
            <div className="ap-row-image">
              <Photo image={d.image} />
              {d.number && <span className="ap-row-num">{d.number}</span>}
            </div>
            <div className="ap-row-text">
              {Icon && <Icon aria-hidden="true" />}
              <h2>{d.heading}</h2>
              {d.body.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </Reveal>
        </section>
      );
    }
    case "cards": {
      const d = section.data;
      return (
        <section key={section.id} className="section ap-cards-section">
          <div className="site-width">
            {d.heading && <SectionHeading eyebrow={d.eyebrow ?? ""} title={d.heading} />}
            <Reveal className="ap-cards">
              {d.items.map((item) => {
                const Icon = item.icon ? icons[item.icon] : undefined;
                return (
                  <article key={item.title}>
                    {item.image && (
                      <div className="ap-card-image">
                        <Photo image={item.image} />
                      </div>
                    )}
                    {item.number && <span className="ap-card-num">{item.number}</span>}
                    {Icon && <Icon aria-hidden="true" />}
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </article>
                );
              })}
            </Reveal>
          </div>
        </section>
      );
    }
    case "stats":
      return (
        <section key={section.id} className="ap-numbers">
          <div className="site-width">
            {section.data.items.map((x) => (
              <div key={x.label}>
                <strong>{x.value}</strong>
                <span>{x.label}</span>
              </div>
            ))}
          </div>
        </section>
      );
    case "quote":
      return (
        <section key={section.id} className="section site-width ap-statement">
          <Reveal>
            <blockquote>
              <p>“{section.data.text}”</p>
              {section.data.author && <cite>{section.data.author}</cite>}
            </blockquote>
          </Reveal>
        </section>
      );
    case "gallery":
      return (
        <section key={section.id} className="section site-width">
          {section.data.heading && (
            <SectionHeading eyebrow="Gallery" title={section.data.heading} />
          )}
          <Reveal className="section-gallery">
            {section.data.images.map((img, i) => (
              <Photo key={i} image={img} />
            ))}
          </Reveal>
        </section>
      );
    case "tripGrid":
      return <TripGridSection key={section.id} data={section.data} />;
    case "cta": {
      const d = section.data;
      return (
        <section key={section.id} className="cta-band">
          <div className="site-width">
            <h2>{d.title}</h2>
            {d.text && <p className="cta-text">{d.text}</p>}
            {d.button && <SmartLink button={d.button} />}
          </div>
        </section>
      );
    }
    default:
      return null;
  }
}

/** Renders the visible sections of a page in order. Unknown section types are skipped, never crash. */
export function SectionRenderer({ sections }: { sections: PageSection[] }) {
  return <>{sections.filter((s) => s.visible).map(renderSection)}</>;
}
