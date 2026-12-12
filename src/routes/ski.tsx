import { createFileRoute } from "@tanstack/react-router";
import { SkiPage } from "@/pages/ski";
import { SafeError } from "@/components/site/shared";
import { pageHead } from "@/lib/seo";
import { copy } from "@/data/siteConfig";

export const Route = createFileRoute("/ski")({
  head: () => pageHead(copy.ski.title, copy.ski.description, "/ski", "treks"),
  component: SkiPage,
  errorComponent: SafeError,
});
