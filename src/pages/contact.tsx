import { useWhatsappUrl } from "@/hooks/use-settings";
import { MessageCircle, ArrowUpRight } from "lucide-react";
import { copy } from "@/data/siteConfig";
import { useSettings } from "@/hooks/use-settings";
import { Hero, PageTransition } from "@/components/site/shared";
import { SocialLinks } from "@/components/site-layout";
import { EnquiryForm } from "@/components/site/enquiry-form";
export function ContactPage({ trip, message }: { trip?: string; message?: string }) {
  const siteConfig = useSettings();
  const wa = useWhatsappUrl();
  return (
    <PageTransition>
      <Hero
        title={copy.contact.title}
        description={copy.contact.intro}
        image="hero"
        eyebrow="Let’s talk mountains"
      />
      <section className="section site-width contact-layout">
        <div className="contact-info">
          <h2>A conversation is a good place to start.</h2>
          <p>{copy.contact.intro}</p>
          <h3>WhatsApp</h3>
          <a
            className="flex items-center gap-2"
            href={wa()}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle className="size-4 text-primary" />
            {siteConfig.phone}
            <ArrowUpRight className="size-3" />
          </a>
          <h3>Email</h3>
          <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
          <h3>Working hours</h3>
          {siteConfig.hours.map((h) => (
            <p key={h}>{h}</p>
          ))}
          <h3>Official address</h3>
          <p>
            Pahadi Bakra Adventure Expeditions Pvt. Ltd.
            <br />
            {siteConfig.address}
            <br />
            Back office · no walk-ins
          </p>
          <div className="mt-8">
            <SocialLinks />
          </div>
        </div>
        <div>
          <EnquiryForm key={`${trip ?? ""}:${message ?? ""}`} trip={trip} message={message} />
        </div>
      </section>
    </PageTransition>
  );
}
