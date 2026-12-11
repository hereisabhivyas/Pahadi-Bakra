import { createFileRoute } from "@tanstack/react-router";
import { BlogPage } from "@/pages/blog";
import { pageHead } from "@/lib/seo";
import { SafeError } from "@/components/site/shared";
import { blogQuery } from "@/api";
export const Route = createFileRoute("/blog/")({
  loader: async ({ context }) => {
    await context.queryClient.ensureQueryData(blogQuery);
  },
  head: () =>
    pageHead(
      "Blog",
      "Stories, preparation advice and field notes from the Pahadi Bakra mountain team.",
      "/blog",
      "climbs",
    ),
  component: BlogPage,
  errorComponent: SafeError,
});
