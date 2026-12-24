import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronRight,
  ChevronDown,
  Clock3,
  Mountain,
  Users,
  ShieldCheck,
  Check,
  X,
} from "lucide-react";
import { useState, type ReactNode } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { assetFor, imageFor } from "@/data/images";
import { copy } from "@/data/siteConfig";
import type { Trip, Guide, Project, GovernmentProject, ImageInput } from "@/types";
import { Button } from "@/components/ui/button";
import { Parallax } from "@/components/site/motion";

export {
  Reveal,
  RevealItem,
  PageTransition,
  LineReveal,
  Parallax,
  Counter,
} from "@/components/site/motion";
export function Photo({
  image,
  className = "",
  eager = false,
}: {
  image: ImageInput;
  className?: string;
  eager?: boolean;
}) {
  const data = assetFor(image);
  return (
    <img
      src={data.src}
      srcSet={data.srcSet}
      sizes={data.sizes}
      alt={data.alt}
      width={data.width}
      height={data.height}
      loading={eager ? "eager" : "lazy"}
      decoding={eager ? "sync" : "async"}
      fetchPriority={eager ? "high" : "auto"}
      className={className}
    />
  );
}
export function SectionHeading({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  children?: ReactNode;
}) {
  return (
    <div className="section-top">
      <div>
        <div className="eyebrow text-primary">{eyebrow}</div>
        <h2>{title}</h2>
      </div>
      {description && <p className="section-copy">{description}</p>}
      {children}
    </div>
  );
}
export function Hero({
  title,
  description,
  image = "hero",
  eyebrow,
  breadcrumb,
  children,
}: {
  title: string;
  description?: string;
  image?: ImageInput;
  eyebrow?: string;
  breadcrumb?: string;
  children?: ReactNode;
}) {
  return (
    <section className="page-hero">
      <Parallax className="hero-parallax">
        <Photo image={image} eager />
      </Parallax>
      <div className="site-width">
        {breadcrumb && <Breadcrumbs current={breadcrumb} />}
        <div className="eyebrow">{eyebrow ?? "The House of Explorers"}</div>
        <h1>{title}</h1>
        {description && <p>{description}</p>}
        {children && <div className="hero-actions">{children}</div>}
      </div>
    </section>
  );
}
export function Breadcrumbs({ current }: { current: string }) {
  return (
    <nav className="breadcrumbs" aria-label="Breadcrumb">
      <Link to="/">Home</Link>
      <ChevronRight />
      <span aria-current="page">{current}</span>
    </nav>
  );
}
export function DifficultyMeter({ technical, physical }: { technical: number; physical: number }) {
  return (
    <div className="difficulty">
      {[
        { label: "Technical", value: technical },
        { label: "Physical", value: physical },
      ].map((m) => (
        <div className="meter" key={m.label} aria-label={`${m.label}: ${m.value} out of 5`}>
          <span>{m.label}</span>
          <span className="meter-segments" aria-hidden="true">
            {Array.from({ length: 5 }, (_, i) => (
              <i key={i} className={i < m.value ? "filled" : ""} />
            ))}
          </span>
        </div>
      ))}
    </div>
  );
}
export function TripCard({ trip }: { trip: Trip }) {
  const content = (
    <>
      <div className="trip-card-image">
        <Photo image={trip.image} />
        <span className="trip-region">{trip.region}</span>
      </div>
      <div className="trip-type">
        {trip.type === "climb"
          ? "Climbing expedition"
          : trip.type === "ski"
            ? "Ski tour"
            : "Wilderness trek"}
      </div>
      <h3>{trip.name}</h3>
      <p className="trip-description">{trip.description}</p>
      <div className="trip-facts">
        <span>
          <Clock3 />
          {trip.duration} days · Ex. {trip.startCity}
        </span>
        <span>
          <Mountain />
          {trip.elevation}
        </span>
      </div>
      <DifficultyMeter technical={trip.technical} physical={trip.physical} />
    </>
  );
  if (trip.type === "ski")
    return (
      <Link to="/ski/$slug" params={{ slug: trip.slug }} className="trip-card">
        {content}
      </Link>
    );
  return trip.type === "climb" ? (
    <Link to="/climbs/$slug" params={{ slug: trip.slug }} className="trip-card">
      {content}
    </Link>
  ) : (
    <Link to="/treks/$slug" params={{ slug: trip.slug }} className="trip-card">
      {content}
    </Link>
  );
}
export function FilterChips({
  options,
  value,
  onChange,
}: {
  options: { label: string; value: string }[];
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className="filter-chips" aria-label="Filter trips">
      {options.map((o) => (
        <Button
          variant="ghost"
          key={o.value}
          aria-pressed={value === o.value}
          onClick={() => onChange(o.value)}
        >
          {o.label}
        </Button>
      ))}
    </div>
  );
}
const factIcons = [Mountain, ShieldCheck, Users, Check];
export function StatBar() {
  return (
    <div className="hero-bottom">
      <div className="site-width hero-bottom-inner">
        {copy.facts.map((fact, i) => {
          const Icon = factIcons[i];
          return (
            <div className="hero-fact" key={fact.title}>
              <div className="hero-fact-title">
                {Icon && <Icon />}
                {fact.title}
              </div>
              <p>{fact.text}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
export function GuideCard({ guide }: { guide: Guide }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <div className="guide-card">
        <Button
          className="guide-trigger"
          variant="ghost"
          onClick={() => setOpen(true)}
          aria-label={`Read about ${guide.name}`}
        >
          <Photo image={guide.image} className="guide-image" />
          <h3>{guide.name}</h3>
          <p>{guide.role}</p>
        </Button>
      </div>
      <Dialog.Root open={open} onOpenChange={setOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className="dialog-overlay" />
          <Dialog.Content className="dialog-content">
            <Dialog.Close asChild>
              <Button
                variant="ghost"
                size="icon"
                aria-label="Close biography"
                className="dialog-close"
              >
                <X />
              </Button>
            </Dialog.Close>
            <div className="eyebrow text-primary">{guide.role}</div>
            <Dialog.Title asChild>
              <h2>{guide.name}</h2>
            </Dialog.Title>
            <Dialog.Description asChild>
              <p>{guide.bio}</p>
            </Dialog.Description>
            {guide.credentials && (
              <ul className="content-list">
                {guide.credentials.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            )}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </>
  );
}
export function ProjectCard({ project }: { project: Project | GovernmentProject }) {
  return (
    <article className="project-card">
      <Photo image={project.image} />
      {"location" in project && <div className="eyebrow">{project.location}</div>}
      <h3>{project.name}</h3>
      <p>{project.description}</p>
      {"status" in project && (
        <span className="eyebrow text-muted-foreground">{project.status} project</span>
      )}
    </article>
  );
}
export function Accordion({
  title,
  children,
  open = false,
}: {
  title: string;
  children: ReactNode;
  open?: boolean;
}) {
  return (
    <details className="accordion" open={open || undefined}>
      <summary>
        {title}
        <ChevronDown />
      </summary>
      <div className="accordion-content">{children}</div>
    </details>
  );
}
export function CTA({
  title,
  text,
  button = "Let’s Work Together",
}: {
  title: string;
  text?: string;
  button?: string;
}) {
  return (
    <section className="cta-band">
      <div className="site-width">
        <h2>{title}</h2>
        {text && <p>{text}</p>}
        <Button asChild>
          <Link to="/contact">
            {button}
            <ArrowUpRight />
          </Link>
        </Button>
      </div>
    </section>
  );
}
export function FieldTabs() {
  return (
    <nav className="field-tabs site-width" aria-label="Field work sections">
      <Link to="/field-work/projects" activeProps={{ "aria-current": "page" }}>
        Projects
      </Link>
      <Link
        to="/field-work/chhattisgarh-climbing-initiative"
        activeProps={{ "aria-current": "page" }}
      >
        Chhattisgarh Climbing Initiative
      </Link>
      <Link to="/field-work/collaborations" activeProps={{ "aria-current": "page" }}>
        Collaborations
      </Link>
    </nav>
  );
}
export function EmptyState({
  title = "No trips match your plans.",
  description = "Try another region or change your filters.",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <div className="empty-state">
      <h2>{title}</h2>
      <p className="text-muted-foreground">{description}</p>
    </div>
  );
}
export function LoadingSkeleton() {
  return (
    <div className="trip-grid" aria-busy="true" aria-label="Loading trips">
      {[1, 2, 3].map((n) => (
        <div className="skeleton" key={n} />
      ))}
    </div>
  );
}
export function SafeError() {
  return (
    <div className="site-width section">
      <EmptyState
        title="We couldn’t load this page."
        description="Please try again, or contact our team directly."
      />
      <Button asChild>
        <Link to="/contact">
          Contact our team <ArrowRight />
        </Link>
      </Button>
    </div>
  );
}
