import { Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { blogQuery, blogPostQuery } from "@/api";
import { Hero, Photo, PageTransition, CTA, Reveal } from "@/components/site/shared";
import { Button } from "@/components/ui/button";
const date = (d: string) =>
  new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
export function BlogPage() {
  const { data: posts } = useSuspenseQuery(blogQuery);
  return (
    <PageTransition>
      <Hero
        title="Notes from the mountains"
        description="Stories, preparation advice and field notes from our team."
        image="climbs"
        eyebrow="Who we are · Blog"
      />
      <section className="section site-width">
        <div className="blog-grid">
          {posts.map((p) => (
            <Reveal key={p.id}>
              <Link to="/blog/$slug" params={{ slug: p.slug }} className="blog-card">
                <Photo image={p.image} />
                <div className="blog-card-body">
                  <div className="eyebrow text-primary">{date(p.createdAt)}</div>
                  <h2>{p.title}</h2>
                  <p>{p.excerpt}</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
        {posts.length === 0 && <p>New stories are on their way.</p>}
      </section>
    </PageTransition>
  );
}
export function BlogPostPage({ slug }: { slug: string }) {
  const { data: post } = useSuspenseQuery(blogPostQuery(slug));
  if (!post)
    return (
      <section className="section site-width">
        <h1>Story not found</h1>
        <Button asChild variant="outline" className="mt-6">
          <Link to="/blog">Back to blog</Link>
        </Button>
      </section>
    );
  return (
    <PageTransition>
      <Hero
        title={post.title}
        description={post.excerpt}
        image={post.image}
        eyebrow={`${date(post.createdAt)} · ${post.author}`}
      />
      <article className="section site-width blog-article">
        {post.body.map((t, i) => (
          <p key={i}>{t}</p>
        ))}
        <Button asChild variant="outline" className="mt-10">
          <Link to="/blog">All stories</Link>
        </Button>
      </article>
      <CTA title="Ready to write your own mountain story?" />
    </PageTransition>
  );
}
