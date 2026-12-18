export const instant = false;

import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { ProjectForm } from "../_components/ProjectForm";
import { ScreenshotsSection } from "../_components/ScreenshotsSection";
import { updateProject } from "../actions";

export const metadata = { title: "Edit Project | Admin" };

export default async function EditProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();

  const [{ data: project }, { data: tags }, { data: screenshots }] = await Promise.all([
    supabase
      .from("projects")
      .select(`*, project_tags(tags(name))`)
      .eq("id", id)
      .single(),
    supabase.from("tags").select("name").order("name"),
    supabase
      .from("project_images")
      .select("*")
      .eq("project_id", id)
      .order("sort_order", { ascending: true }),
  ]);

  if (!project) notFound();

  const tagNames = tags?.map((t) => t.name) ?? [];
  const projectTags = (project.project_tags as Array<{ tags: { name: string } | null }>)
    .map((pt) => pt.tags?.name ?? "")
    .filter(Boolean);

  // Bind the project id into the updateProject action
  async function updateThisProject(formData: FormData) {
    "use server";
    const { updateProject: up } = await import("../actions");
    return up(id, formData);
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-8" style={{ color: "var(--foreground)" }}>
        Edit Project
      </h1>

      <ProjectForm
        existingTags={tagNames}
        defaults={{
          id:          project.id,
          title:       project.title,
          slug:        project.slug,
          summary:     project.summary ?? "",
          description: project.description ?? "",
          githubUrl:   project.github_url ?? "",
          demoUrl:     project.demo_url ?? "",
          coverImage:  project.cover_image_url ?? "",
          status:      project.status as "draft" | "published",
          isFeatured:  project.is_featured,
          sortOrder:   project.sort_order ?? 0,
          tags:        projectTags,
        }}
        action={updateThisProject}
        submitLabel="Save Changes"
      />

      {/* Screenshots section — only on edit page */}
      <div className="mt-12 max-w-2xl">
        <h2 className="text-lg font-semibold mb-4" style={{ color: "var(--foreground)" }}>
          Screenshots
        </h2>
        <ScreenshotsSection
          projectId={id}
          screenshots={screenshots ?? []}
        />
      </div>
    </div>
  );
}
