import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { ProtectedRoute } from "@/components/site/protected-route";

export const Route = createFileRoute("/admin")({
  head: () =>
    pageHead(
      "Admin",
      "Reserved for the future Pahadi Bakra administration application.",
      "/admin",
      undefined,
      true,
    ),
  component: ProtectedRoute,
});
