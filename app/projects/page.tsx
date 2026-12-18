import { getPublishedProjects, getAllPublishedTags } from "@/lib/supabase/queries";
import ProjectsFilter from "@/components/ProjectsFilter";

export const metadata = {
  title: "Projects | My Portfolio",
  description: "A collection of full-stack projects built with React, Next.js, TypeScript, and more.",
};

export default async function ProjectsPage() {
  const [projects, allTags] = await Promise.all([
    getPublishedProjects(),
    getAllPublishedTags(),
  ]);

  return (
    <div className="max-w-5xl mx-auto px-6 py-16">
      <h1 className="text-3xl font-bold mb-3" style={{ color: "var(--foreground)" }}>
        Projects
      </h1>
      <p className="mb-10" style={{ color: "var(--muted)" }}>
        Things I&apos;ve built — click a project to see the full details.
      </p>

      <ProjectsFilter projects={projects} allTags={allTags} />
    </div>
  );
}
