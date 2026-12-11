import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { customJourneys } from "@/data/customJourneys";
import { Photo, PageTransition } from "@/components/site/shared";
import { Button } from "@/components/ui/button";

export function CustomPage() {
  const [galleryRef, gallery] = useEmblaCarousel({ loop: true, align: "start" });
  return (
    <PageTransition>
      <div className="custom-original">
        <section className="custom-original-hero">
          <Photo image="customBanner" eager />
          <div className="site-width">
            <h1>{customJourneys.title}</h1>
          </div>
        </section>
        <section className="custom-original-intro">
          <p className="custom-original-lead">{customJourneys.intro.join(" ")}</p>
          <div className="custom-original-copy">
            {customJourneys.paragraphs.map((paragraph) => (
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
              {customJourneys.gallery.map((image) => (
                <div className="custom-gallery-slide" key={image}>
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
          {customJourneys.sections.map((section, index) => (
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
            <h2>{customJourneys.ctaTitle}</h2>
            <Button asChild size="lg">
              <a href={customJourneys.ctaHref}>
                {customJourneys.ctaButton}
                <ArrowUpRight />
              </a>
            </Button>
          </div>
        </section>
      </div>
    </PageTransition>
  );
}
