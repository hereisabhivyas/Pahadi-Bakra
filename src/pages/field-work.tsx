import { Counter } from "@/components/site/motion";
import { useSuspenseQuery } from "@tanstack/react-query";
import { projectsQuery, governmentQuery } from "@/api";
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
  return (
    <PageTransition>
      <Hero
        title={fieldCopy.initiativeTitle}
        description={fieldCopy.initiativeSubtitle}
        image="field"
        eyebrow="Community-led exploration"
      />
      <FieldTabs />
      <section className="section stat-band">
        <Reveal className="site-width stat-grid">
          {fieldCopy.stats.map((s) => (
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
          {fieldCopy.sections.map((s) => (
            <Reveal key={s.title}>
              <h2>{s.title}</h2>
              <p>{s.text}</p>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="section border-t border-stone">
        <div className="site-width field-feature">
          <Photo image="field" />
          <div>
            <div className="eyebrow text-primary">Jashpur Nagar</div>
            <h2>Deshdekha Climbing Sector</h2>
            <p>{fieldCopy.deshdekha}</p>
            <h3 className="mt-7 mb-4">What we have done at Jashpur</h3>
            <ul className="content-list">
              {fieldCopy.jashpur.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <section className="section site-width">
        <SectionHeading eyebrow="The next chapter" title="Future locations." />
        <div className="editorial-grid">
          {fieldCopy.future.map((s) => (
            <div key={s.title}>
              <h3>{s.title}</h3>
              <p className="mt-4">{s.text}</p>
            </div>
          ))}
        </div>
      </section>
      <CTA title="Build opportunity from the ground up." />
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
