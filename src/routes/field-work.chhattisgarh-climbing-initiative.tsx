import { createFileRoute } from "@tanstack/react-router";
import { pageQuery } from "@/api";
import { InitiativePage } from "@/pages/field-work";
import { pageHead } from "@/lib/seo";
import { SafeError, LoadingSkeleton } from "@/components/site/shared";
export const Route = createFileRoute("/field-work/chhattisgarh-climbing-initiative")({
  loader: ({ context }) =>
    context.queryClient.ensureQueryData(pageQuery("chhattisgarh-climbing-initiative")),
  head: () =>
    pageHead(
      "Chhattisgarh Climbing Initiative",
      "Community-led climbing development, local guide training and adventure opportunities in Chhattisgarh.",
      "/field-work/chhattisgarh-climbing-initiative",
      "field",
    ),
  component: InitiativePage,
  errorComponent: SafeError,
  pendingComponent: LoadingSkeleton,
});
