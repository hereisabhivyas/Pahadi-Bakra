import useEmblaCarousel from "embla-carousel-react";
import { useSuspenseQuery } from "@tanstack/react-query";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { pageQuery } from "@/api";
import { customJourneys } from "@/data/customJourneys";
import { Photo, PageTransition } from "@/components/site/shared";
import { Button } from "@/components/ui/button";

export function CustomPage() {
  const { data: page } = useSuspenseQuery(pageQuery("custom-journeys"));
  const [galleryRef, gallery] = useEmblaCarousel({ loop: true, align: "start" });

  const hero = page?.sections.find((s) => s.visible && s.type === "hero");
  const richText = page?.sections.find((s) => s.visible && s.type === "richText");
  const gallerySection = page?.sections.find((s) => s.visible && s.type === "gallery");
  const imageTextSections = page?.sections.filter((s) => s.visible && s.type === "imageText") ?? [];
  const cta = page?.sections.find((s) => s.visible && s.type === "cta");

  const title = hero?.type === "hero" ? hero.data.title : customJourneys.title;
  const heroImage = (hero?.type === "hero" && hero.data.image) || "customBanner";
  const lead =
    richText?.type === "richText" && richText.data.body.length > 0
      ? richText.data.body[0]
      : customJourneys.intro.join(" ");
  const paragraphs =
    richText?.type === "richText" && richText.data.body.length > 1
      ? richText.data.body.slice(1)
      : customJourneys.paragraphs;
  const galleryImages =
    gallerySection?.type === "gallery" && gallerySection.data.images.length > 0
      ? gallerySection.data.images
      : customJourneys.gallery;
  const sections =
    imageTextSections.length > 0
      ? imageTextSections.map((s) =>
          s.type === "imageText"
            ? { title: s.data.heading, paragraphs: s.data.body, image: s.data.image }
            : { title: "", paragraphs: [], image: "customCulture" as const },
        )
      : customJourneys.sections;
  const ctaTitle = cta?.type === "cta" ? cta.data.title : customJourneys.ctaTitle;
  const ctaButton =
    cta?.type === "cta" && cta.data.button ? cta.data.button.label : customJourneys.ctaButton;
  const ctaHref =
    cta?.type === "cta" && cta.data.button && cta.data.button.href !== "/contact"
      ? cta.data.button.href
      : customJourneys.ctaHref;

  return (
    <PageTransition>
      <div className="custom-original">
        <section className="custom-original-hero">
          <Photo image={heroImage} eager />
          <div className="site-width">
            <h1>{title}</h1>
          </div>
        </section>
        <section className="custom-original-intro">
          <p className="custom-original-lead">{lead}</p>
          <div className="custom-original-copy">
            {paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </section>
        <section
          className="custom-original-gallery site-width"
          aria-label="Custom journeys photographs"
          aria-roledescription="carousel"
        >
          <div className="custom-gallery-viewport" ref={galleryRef}>
            <div className="custom-gallery-track">
              {galleryImages.map((image, idx) => (
                <div className="custom-gallery-slide" key={typeof image === "string" ? image : `${image.url}-${idx}`}>
                  <Photo image={image} />
                </div>
              ))}
            </div>
          </div>
          <div className="custom-gallery-controls">
            <Button
              variant="outline"
              size="icon"
              aria-label="Previous photographs"
              title="Previous photographs"
              onClick={() => gallery?.scrollPrev()}
            >
              <ArrowLeft />
            </Button>
            <Button
              variant="outline"
              size="icon"
              aria-label="Next photographs"
              title="Next photographs"
              onClick={() => gallery?.scrollNext()}
            >
              <ArrowRight />
            </Button>
          </div>
        </section>
        <div className="site-width custom-original-sections">
          {sections.map((section, index) => (
            <section
              className={`custom-original-feature${index % 2 ? " reversed" : ""}`}
              key={section.title}
            >
              <div className="custom-feature-copy">
                <h2>{section.title}</h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <Photo image={section.image} />
            </section>
          ))}
        </div>
        <section className="custom-original-cta">
          <div className="site-width">
            <h2>{ctaTitle}</h2>
            <Button asChild size="lg">
              <a href={ctaHref}>
                {ctaButton}
                <ArrowUpRight />
              </a>
            </Button>
          </div>
        </section>
      </div>
    </PageTransition>
  );
}
