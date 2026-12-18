import { createClient } from "@/lib/supabase/server";
import { ProjectForm } from "../_components/ProjectForm";
import { createProject } from "../actions";

export const metadata = { title: "New Project | Admin" };

export default async function NewProjectPage() {
  const supabase = await createClient();
  const { data: tags } = await supabase.from("tags").select("name").order("name");
  const tagNames = tags?.map((t) => t.name) ?? [];

  return (
    <div>
      <h1 className="text-2xl font-bold mb-8" style={{ color: "var(--foreground)" }}>
        New Project
      </h1>
      <ProjectForm
        existingTags={tagNames}
        action={createProject}
        submitLabel="Create Project"
      />
    </div>
  );
}
