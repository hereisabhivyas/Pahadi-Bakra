import { Counter } from "@/components/site/motion";
import { useSuspenseQuery } from "@tanstack/react-query";
import { pageQuery, projectsQuery, governmentQuery } from "@/api";
import { fieldCopy } from "@/data/projects";
import { collaborationCopy, sponsors } from "@/data/collaborations";
import {
  Hero,
  FieldTabs,
  SectionHeading,
  ProjectCard,
  Photo,
  CTA,
  Reveal,
  PageTransition,
} from "@/components/site/shared";
export function ProjectsPage() {
  const { data: projects } = useSuspenseQuery(projectsQuery);
  return (
    <PageTransition>
      <Hero
        title={fieldCopy.projectsTitle}
        description={fieldCopy.projectsIntro}
        image="field"
        eyebrow="Field work · Projects"
      />
      <FieldTabs />
      <section className="section site-width">
        <SectionHeading eyebrow="Work in progress" title="Current projects." />
        <div className="project-grid">
          {projects
            .filter((p) => p.status === "Current")
            .map((p) => (
              <ProjectCard key={p.id} project={p} />
            ))}
        </div>
        <div className="mt-16">
          <SectionHeading eyebrow="A lasting foundation" title="Completed projects." />
          <div className="project-grid">
            {projects
              .filter((p) => p.status === "Completed")
              .map((p) => (
                <ProjectCard key={p.id} project={p} />
              ))}
          </div>
        </div>
      </section>
      <section className="section site-width border-t border-stone">
        <SectionHeading
          eyebrow="A shared perspective"
          title="Collaborative experience."
          description={fieldCopy.collaborative}
        />
      </section>
      <CTA title="Bring your perspective to the field." />
    </PageTransition>
  );
}
export function InitiativePage() {
  const { data: doc } = useSuspenseQuery(pageQuery("chhattisgarh-climbing-initiative"));
  const hero = doc?.sections.find((s) => s.visible && s.type === "hero");
  const statsSec = doc?.sections.find((s) => s.visible && s.type === "stats");
  const sectionsCard = doc?.sections.find((s) => s.visible && s.id === "cci-sections");
  const deshdekhaSec = doc?.sections.find((s) => s.visible && s.id === "cci-deshdekha");
  const futureCard = doc?.sections.find((s) => s.visible && s.id === "cci-future");
  const cta = doc?.sections.find((s) => s.visible && s.type === "cta");

  const title = hero?.type === "hero" ? hero.data.title : fieldCopy.initiativeTitle;
  const description =
    hero?.type === "hero" && hero.data.subtitle ? hero.data.subtitle : fieldCopy.initiativeSubtitle;
  const image = (hero?.type === "hero" && hero.data.image) || "field";
  const eyebrow = (hero?.type === "hero" && hero.data.eyebrow) || "Community-led exploration";
  const stats =
    statsSec?.type === "stats" && statsSec.data.items.length > 0
      ? statsSec.data.items
      : fieldCopy.stats;
  const sections =
    sectionsCard?.type === "cards" && sectionsCard.data.items.length > 0
      ? sectionsCard.data.items.map((item) => ({ title: item.title, text: item.text }))
      : fieldCopy.sections;
  const deshdekhaHeading =
    deshdekhaSec?.type === "imageText" ? deshdekhaSec.data.heading : "Deshdekha Climbing Sector";
  const deshdekhaText =
    deshdekhaSec?.type === "imageText" && deshdekhaSec.data.body[0]
      ? deshdekhaSec.data.body[0]
      : fieldCopy.deshdekha;
  const jashpurItems =
    deshdekhaSec?.type === "imageText" && deshdekhaSec.data.body.length > 1
      ? deshdekhaSec.data.body.slice(1)
      : fieldCopy.jashpur;
  const deshdekhaImage =
    (deshdekhaSec?.type === "imageText" && deshdekhaSec.data.image) || "field";
  const futureItems =
    futureCard?.type === "cards" && futureCard.data.items.length > 0
      ? futureCard.data.items.map((item) => ({ title: item.title, text: item.text }))
      : fieldCopy.future;
  const ctaTitle =
    cta?.type === "cta" ? cta.data.title : "Build opportunity from the ground up.";

  return (
    <PageTransition>
      <Hero
        title={title}
        description={description}
        image={image}
        eyebrow={eyebrow}
      />
      <FieldTabs />
      <section className="section stat-band">
        <Reveal className="site-width stat-grid">
          {stats.map((s) => (
            <div key={s.label}>
              <div className="stat-value">
                <Counter value={s.value} />
              </div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </Reveal>
      </section>
      <section className="section site-width">
        <div className="editorial-grid">
          {sections.map((s) => (
            <Reveal key={s.title}>
              <h2>{s.title}</h2>
              <p>{s.text}</p>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="section border-t border-stone">
        <div className="site-width field-feature">
          <Photo image={deshdekhaImage} />
          <div>
            <div className="eyebrow text-primary">Jashpur Nagar</div>
            <h2>{deshdekhaHeading}</h2>
            <p>{deshdekhaText}</p>
            <h3 className="mt-7 mb-4">What we have done at Jashpur</h3>
            <ul className="content-list">
              {jashpurItems.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <section className="section site-width">
        <SectionHeading eyebrow="The next chapter" title="Future locations." />
        <div className="editorial-grid">
          {futureItems.map((s) => (
            <div key={s.title}>
              <h3>{s.title}</h3>
              <p className="mt-4">{s.text}</p>
            </div>
          ))}
        </div>
      </section>
      <CTA title={ctaTitle} />
    </PageTransition>
  );
}
export function CollaborationsPage() {
  const { data: projects } = useSuspenseQuery(governmentQuery);
  return (
    <PageTransition>
      <Hero
        title={collaborationCopy.title}
        description={collaborationCopy.subtitle}
        image="field"
        eyebrow={collaborationCopy.eyebrow}
      />
      <FieldTabs />
      <section className="section site-width">
        <SectionHeading
          eyebrow="Community. Capability. Continuity."
          title={fieldCopy.governmentTitle}
          description={fieldCopy.trusted}
        />
        <p className="text-muted-foreground max-w-2xl mb-12">{fieldCopy.governmentIntro}</p>
        <div className="project-grid">
          {projects.map((p) => (
            <ProjectCard project={p} key={p.id} />
          ))}
        </div>
      </section>
      <section className="section site-width border-t border-stone">
        <SectionHeading
          eyebrow={collaborationCopy.sponsorsEyebrow}
          title={collaborationCopy.sponsorsTitle}
          description={collaborationCopy.sponsorsIntro}
        />
        <div className="editorial-grid">
          {sponsors.map((s) => (
            <article key={s.id}>
              <h3>{s.name}</h3>
              <p className="mt-4">{s.description}</p>
            </article>
          ))}
        </div>
      </section>
      <CTA title="Let’s build something that lasts." />
    </PageTransition>
  );
}
