import { createFileRoute } from "@tanstack/react-router";
import { ProjectsPage } from "@/pages/field-work";
import { pageHead } from "@/lib/seo";
import { SafeError } from "@/components/site/shared";
import { projectsQuery } from "@/api";
export const Route = createFileRoute("/field-work/projects")({
  loader: async ({ context }) => {
    await context.queryClient.ensureQueryData(projectsQuery);
  },
  head: () =>
    pageHead(
      "Exploration Projects",
      "Long-term landscape exploration, climbing development and community-led projects.",
      "/field-work/projects",
      "field",
    ),
  component: ProjectsPage,
  errorComponent: SafeError,
});
