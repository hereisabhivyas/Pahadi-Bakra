import { useWhatsappUrl } from "@/hooks/use-settings";
import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  Menu,
  X,
  ChevronDown,
  ArrowUpRight,
  Instagram,
  Youtube,
  Linkedin,
  Facebook,
  MessageCircle,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { copy } from "@/data/siteConfig";
import { useSettings } from "@/hooks/use-settings";
import { regions } from "@/data/regions";
import { imageFor } from "@/data/images";
import * as Dialog from "@radix-ui/react-dialog";
import { SmoothScroll, ScrollProgress, RouteChangeEffects } from "@/components/site/motion";
import { shouldRevealNavigation } from "@/lib/navigation";

export function Wordmark() {
  const siteConfig = useSettings();
  const image = imageFor("logo");
  return (
    <Link to="/" className="wordmark" aria-label="Pahadi Bakra home">
      <img
        src={image.src}
        srcSet={image.srcSet}
        sizes={image.sizes}
        width={image.width}
        height={image.height}
        alt=""
      />
      <div>
        <div className="wordmark-name">PAHADI BAKRA</div>
        <div className="wordmark-tagline">{siteConfig.tagline}</div>
      </div>
    </Link>
  );
}
const socialIcons = [Instagram, Youtube, Linkedin, Facebook];
export function SocialLinks() {
  const siteConfig = useSettings();
  return (
    <div className="social-links">
      {siteConfig.social.map((s, i) => {
        const Icon = socialIcons[i];
        if (!Icon) return null;
        return s.url === "#" ? (
          <span key={s.name} title={`${s.name} — official link to be supplied`}>
            <Icon aria-label={s.name} />
          </span>
        ) : (
          <a
            key={s.name}
            href={s.url.startsWith("https://") ? s.url : "#"}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={s.name}
          >
            <Icon />
          </a>
        );
      })}
    </div>
  );
}
function Dropdown({ title, children }: { title: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div
      className="nav-dropdown"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") setOpen(false);
      }}
    >
      <Button
        variant="ghost"
        className="nav-dropdown-trigger"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        {title}
        <ChevronDown />
      </Button>
      {open && (
        <div className="nav-dropdown-menu" onClick={() => setOpen(false)}>
          {children}
        </div>
      )}
    </div>
  );
}
function FieldLinks({ mobile = false }: { mobile?: boolean }) {
  if (mobile) {
    return (
      <Link className="sub-link" to="/field-work/projects">
        Projects
      </Link>
    );
  }
  return (
    <>
      <Link to="/field-work/projects">Projects</Link>
      <Link to="/field-work/chhattisgarh-climbing-initiative">
        Chhattisgarh Climbing Initiative
      </Link>
      <Link to="/field-work/collaborations">Collaborations</Link>
    </>
  );
}
function Navbar() {
  const siteConfig = useSettings();
  const wa = useWhatsappUrl();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menu, setMenu] = useState(false);
  const path = useRouterState({ select: (s) => s.location.pathname });
  const previousPath = useRef(path);
  useEffect(() => {
    let previous = window.scrollY;
    let last = performance.now();
    const update = () => {
      const y = window.scrollY;
      const now = performance.now();
      const delta = previous - y;
      setScrolled(y > 60);
      if (y <= 60) setHidden(false);
      else if (delta < 0) setHidden(true);
      else if (shouldRevealNavigation(delta, now - last)) setHidden(false);
      previous = y;
      last = now;
    };
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  useEffect(() => {
    if (previousPath.current === path) return;
    previousPath.current = path;
    setMenu(false);
    setHidden(false);
  }, [path]);
  return (
    <>
      <header className={`site-header ${scrolled ? "scrolled" : ""} ${hidden ? "nav-hidden" : ""}`}>
        <div className="contact-bar">
          <div className="site-width">
            <div className="flex items-center gap-5">
              <a href={wa()} target="_blank" rel="noopener noreferrer">
                WhatsApp {siteConfig.phone}
              </a>
              <span className="text-snow/40">·</span>
              <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
            </div>
            <SocialLinks />
          </div>
        </div>
        <div className="nav-main site-width">
          <Wordmark />
          <nav className="desktop-nav" aria-label="Main navigation">
            <Dropdown title="Regions">
              {regions.map((r) => (
                <Link key={r.id} to="/regions/$slug" params={{ slug: r.slug }}>
                  {r.shortName}
                </Link>
              ))}
              <Link to="/regions" className="nav-menu-all">
                All regions
              </Link>
            </Dropdown>
            <Link to="/climbs">Climbs</Link>
            <Link to="/treks">Treks</Link>
            <Link to="/ski">Ski</Link>
            <Link to="/custom-journeys">Custom Journeys</Link>
            <Dropdown title="About">
              <Link to="/about">Our Team</Link>
              <Link to="/our-approach">Our Approach</Link>
              <Link to="/field-work/projects">Field Work</Link>
              <Link to="/blog">Blog</Link>
            </Dropdown>
            <Button asChild className="nav-cta">
              <Link to="/contact">
                Enquire <ArrowUpRight />
              </Link>
            </Button>
          </nav>
          <Button
            variant="ghost"
            size="icon"
            className="menu-trigger"
            aria-label="Open navigation"
            onClick={() => setMenu(true)}
          >
            <Menu />
          </Button>
        </div>
      </header>
      <Dialog.Root open={menu} onOpenChange={setMenu}>
        <Dialog.Portal>
          <Dialog.Overlay className="dialog-overlay" />
          <Dialog.Content className="mobile-menu">
            <Dialog.Title className="sr-only">Website navigation</Dialog.Title>
            <Dialog.Description className="sr-only">
              Explore Pahadi Bakra expeditions and field work.
            </Dialog.Description>
            <div className="mobile-menu-top">
              <Wordmark />
              <Dialog.Close asChild>
                <Button variant="ghost" size="icon" aria-label="Close navigation">
                  <X />
                </Button>
              </Dialog.Close>
            </div>
            <nav aria-label="Mobile navigation">
              <Link to="/regions">Regions</Link>
              {regions.map((r) => (
                <Link key={r.id} className="sub-link" to="/regions/$slug" params={{ slug: r.slug }}>
                  {r.shortName}
                </Link>
              ))}
              <Link to="/climbs">Climbs</Link>
              <Link to="/treks">Treks</Link>
              <Link to="/ski">Ski</Link>
              <Link to="/custom-journeys">Custom Journeys</Link>
              <Link to="/about">About</Link>
              <Link className="sub-link" to="/about">
                Our Team
              </Link>
              <Link className="sub-link" to="/our-approach">
                Our Approach
              </Link>
              <Link className="sub-link" to="/field-work/projects">
                Field Work
              </Link>
              <Link className="sub-link" to="/blog">
                Blog
              </Link>
              <Button asChild className="mt-5">
                <Link to="/contact">
                  Plan Your Trip <ArrowRight />
                </Link>
              </Button>
            </nav>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </>
  );
}
function Footer() {
  const siteConfig = useSettings();
  const wa = useWhatsappUrl();
  return (
    <footer className="footer">
      <div className="site-width">
        <div className="footer-top">
          <div>
            <Wordmark />
            <p className="mt-5">{siteConfig.tagline}.</p>
            <div className="mt-7">
              <SocialLinks />
            </div>
          </div>
          <div>
            <h3>Explore</h3>
            <nav className="footer-links" aria-label="Explore">
              <Link to="/regions">Regions</Link>
              <Link to="/climbs">Climbs</Link>
              <Link to="/treks">Treks</Link>
              <Link to="/ski">Ski</Link>
              <Link to="/custom-journeys">Custom Journeys</Link>
            </nav>
          </div>
          <div>
            <h3>Before you go</h3>
            <nav className="footer-links" aria-label="Before you go">
              <Link to="/preparation-guide">Preparation Guide</Link>
              <Link to="/faq">Frequently Asked Questions</Link>
              <Link to="/our-approach">Our Approach</Link>
              <Link to="/about">Our Team</Link>
              <Link to="/blog">Blog</Link>
            </nav>
          </div>
          <div>
            <h3>Field Work</h3>
            <nav className="footer-links" aria-label="Field work">
              <FieldLinks />
            </nav>
          </div>
          <div>
            <h3>Let’s talk mountains</h3>
            <div className="footer-links">
              <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
              <a href={wa()} target="_blank" rel="noopener noreferrer">
                {siteConfig.phone} <ArrowUpRight className="inline size-3" />
              </a>
            </div>
            <p className="mt-5">
              {copy.footer.address}
              <br />
              {copy.footer.office}
            </p>
          </div>
        </div>
        <div className="footer-bottom">
          <span>{copy.footer.copyright}</span>
          <nav className="footer-legal" aria-label="Legal">
            <Link to="/privacy-policy">Privacy Policy</Link>
            <Link to="/terms-and-conditions">Terms & Conditions</Link>
            <Link to="/payment-policy">Payment Policy</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
export function SiteLayout({ children }: { children: ReactNode }) {
  const wa = useWhatsappUrl();
  return (
    <>
      <SmoothScroll />
      <ScrollProgress />
      <RouteChangeEffects />
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        {children}
      </main>
      <Footer />
      <a
        className="whatsapp-button"
        href={wa()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contact Pahadi Bakra on WhatsApp"
        title="WhatsApp our team"
      >
        <MessageCircle />
      </a>
    </>
  );
}
