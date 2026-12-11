import { createFileRoute } from "@tanstack/react-router";
import { ContactPage } from "@/pages/contact";
import { pageHead } from "@/lib/seo";
import { copy } from "@/data/siteConfig";
export const Route = createFileRoute("/contact")({
  validateSearch: (search: {
    trip?: unknown;
    message?: unknown;
  }): { trip?: string; message?: string } => ({
    trip: typeof search["trip"] === "string" ? search["trip"] : undefined,
    message: typeof search["message"] === "string" ? search["message"].slice(0, 2000) : undefined,
  }),
  head: () => pageHead("Contact Our Team", copy.contact.intro, "/contact", "hero"),
  component: Page,
});
function Page() {
  const { trip, message } = Route.useSearch();
  return <ContactPage trip={trip} message={message} />;
}
