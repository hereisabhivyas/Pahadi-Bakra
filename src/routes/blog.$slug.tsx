import { createFileRoute } from "@tanstack/react-router";
import { BlogPostPage } from "@/pages/blog";
import { pageHead } from "@/lib/seo";
import { SafeError } from "@/components/site/shared";
import { blogPostQuery } from "@/api";
export const Route = createFileRoute("/blog/$slug")({
  loader: async ({ context, params }) =>
    context.queryClient.ensureQueryData(blogPostQuery(params.slug)),
  head: ({ loaderData, params }) =>
    loaderData
      ? pageHead(loaderData.title, loaderData.excerpt, `/blog/${params.slug}`, loaderData.image)
      : {
          meta: [
            { title: "Story not found | Pahadi Bakra Adventure" },
            { name: "robots", content: "noindex" },
          ],
        },
  component: Page,
  errorComponent: SafeError,
});
function Page() {
  const { slug } = Route.useParams();
  return <BlogPostPage slug={slug} />;
}
