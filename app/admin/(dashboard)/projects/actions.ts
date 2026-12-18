"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";

// ─── 验证 schema ───────────────────────────────────────────────────────────────

const ProjectSchema = z.object({
  title:           z.string().min(1, "Title is required").max(100),
  slug:            z.string().min(1, "Slug is required").max(100)
                     .regex(/^[a-z0-9-]+$/, "Only lowercase letters, numbers, hyphens"),
  summary:         z.string().min(1, "Summary is required").max(300),
  description:     z.string().optional(),
  github_url:      z.string().url("Must be a valid URL").optional().or(z.literal("")),
  demo_url:        z.string().url("Must be a valid URL").optional().or(z.literal("")),
  cover_image_url: z.string().optional(),
  status:          z.enum(["draft", "published"]),
  is_featured:     z.boolean(),
  sort_order:      z.coerce.number().int().default(0),
});

export type FormErrors = Partial<Record<keyof z.infer<typeof ProjectSchema> | "_form", string[]>>;
export type ActionResult = { error: FormErrors } | undefined;

// ─── 身份检查 ──────────────────────────────────────────────────────────────────

async function requireAuth() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error("Unauthorized");
  return supabase;
}

// ─── 标签同步（先删再建） ──────────────────────────────────────────────────────

async function syncTags(
  supabase: Awaited<ReturnType<typeof createClient>>,
  projectId: string,
  tagNames: string[],
) {
  await supabase.from("project_tags").delete().eq("project_id", projectId);
  if (tagNames.length === 0) return;

  const tagIds: string[] = [];
  for (const name of tagNames) {
    const { data } = await supabase
      .from("tags")
      .upsert({ name }, { onConflict: "name" })
      .select("id")
      .single();
    if (data?.id) tagIds.push(data.id);
  }

  if (tagIds.length > 0) {
    await supabase.from("project_tags").insert(
      tagIds.map((tagId) => ({ project_id: projectId, tag_id: tagId })),
    );
  }
}

// ─── 从 Storage URL 解析出文件路径 ────────────────────────────────────────────

function extractStoragePath(url: string): string | null {
  const match = url.match(/\/project-images\/(.+)$/);
  return match ? match[1] : null;
}

// ─── revalidate 所有前台缓存 ──────────────────────────────────────────────────

function revalidateAll() {
  revalidatePath("/");
  revalidatePath("/projects");
  revalidatePath("/projects/[slug]", "page");
  revalidatePath("/admin");
}

// ═══════════════════════════════════════════════════════════════════════════════
// 新增项目
// ═══════════════════════════════════════════════════════════════════════════════

export async function createProject(formData: FormData): Promise<ActionResult> {
  const supabase = await requireAuth();

  const tags = formData.getAll("tags") as string[];
  const raw = {
    title:           formData.get("title"),
    slug:            formData.get("slug"),
    summary:         formData.get("summary"),
    description:     formData.get("description"),
    github_url:      formData.get("github_url"),
    demo_url:        formData.get("demo_url"),
    cover_image_url: formData.get("cover_image_url"),
    status:          formData.get("status"),
    is_featured:     formData.get("is_featured") === "true",
    sort_order:      formData.get("sort_order"),
  };

  const parsed = ProjectSchema.safeParse(raw);
  if (!parsed.success) return { error: parsed.error.flatten().fieldErrors };

  const { data: project, error } = await supabase
    .from("projects")
    .insert({
      title:           parsed.data.title,
      slug:            parsed.data.slug,
      summary:         parsed.data.summary,
      description:     parsed.data.description || null,
      github_url:      parsed.data.github_url || null,
      demo_url:        parsed.data.demo_url || null,
      cover_image_url: parsed.data.cover_image_url || null,
      status:          parsed.data.status,
      is_featured:     parsed.data.is_featured,
      sort_order:      parsed.data.sort_order,
    })
    .select()
    .single();

  if (error) {
    if (error.code === "23505") return { error: { slug: ["This slug is already taken"] } };
    return { error: { _form: [error.message] } };
  }

  await syncTags(supabase, project.id, tags);
  revalidateAll();
  redirect("/admin");
}

// ═══════════════════════════════════════════════════════════════════════════════
// 编辑项目
// ═══════════════════════════════════════════════════════════════════════════════

export async function updateProject(id: string, formData: FormData): Promise<ActionResult> {
  const supabase = await requireAuth();

  const tags = formData.getAll("tags") as string[];
  const raw = {
    title:           formData.get("title"),
    slug:            formData.get("slug"),
    summary:         formData.get("summary"),
    description:     formData.get("description"),
    github_url:      formData.get("github_url"),
    demo_url:        formData.get("demo_url"),
    cover_image_url: formData.get("cover_image_url"),
    status:          formData.get("status"),
    is_featured:     formData.get("is_featured") === "true",
    sort_order:      formData.get("sort_order"),
  };

  const parsed = ProjectSchema.safeParse(raw);
  if (!parsed.success) return { error: parsed.error.flatten().fieldErrors };

  const { error } = await supabase
    .from("projects")
    .update({
      title:           parsed.data.title,
      slug:            parsed.data.slug,
      summary:         parsed.data.summary,
      description:     parsed.data.description || null,
      github_url:      parsed.data.github_url || null,
      demo_url:        parsed.data.demo_url || null,
      cover_image_url: parsed.data.cover_image_url || null,
      status:          parsed.data.status,
      is_featured:     parsed.data.is_featured,
      sort_order:      parsed.data.sort_order,
    })
    .eq("id", id);

  if (error) {
    if (error.code === "23505") return { error: { slug: ["This slug is already taken"] } };
    return { error: { _form: [error.message] } };
  }

  await syncTags(supabase, id, tags);
  revalidateAll();
  redirect("/admin");
}

// ═══════════════════════════════════════════════════════════════════════════════
// 删除项目（同时删除 Storage 里的图片）
// ═══════════════════════════════════════════════════════════════════════════════

export async function deleteProject(id: string): Promise<void> {
  const supabase = await requireAuth();

  // 拿到这个项目的所有图片 URL
  const [{ data: imgRows }, { data: proj }] = await Promise.all([
    supabase.from("project_images").select("image_url").eq("project_id", id),
    supabase.from("projects").select("cover_image_url").eq("id", id).single(),
  ]);

  const urls = [
    ...(imgRows?.map((r) => r.image_url) ?? []),
    proj?.cover_image_url,
  ].filter(Boolean) as string[];

  // 从 Storage 删除文件
  const paths = urls.map(extractStoragePath).filter(Boolean) as string[];
  if (paths.length > 0) {
    await supabase.storage.from("project-images").remove(paths);
  }

  await supabase.from("projects").delete().eq("id", id);
  revalidateAll();
}

// ═══════════════════════════════════════════════════════════════════════════════
// 快速切换 status / featured（列表页用）
// ═══════════════════════════════════════════════════════════════════════════════

export async function toggleStatus(id: string, currentStatus: string): Promise<void> {
  const supabase = await requireAuth();
  const next = currentStatus === "published" ? "draft" : "published";
  await supabase.from("projects").update({ status: next }).eq("id", id);
  revalidateAll();
}

export async function toggleFeatured(id: string, current: boolean): Promise<void> {
  const supabase = await requireAuth();
  await supabase.from("projects").update({ is_featured: !current }).eq("id", id);
  revalidateAll();
}

// ═══════════════════════════════════════════════════════════════════════════════
// 截图管理
// ═══════════════════════════════════════════════════════════════════════════════

export async function addScreenshot(
  projectId: string,
  imageUrl: string,
  caption: string,
  sortOrder: number,
): Promise<void> {
  const supabase = await requireAuth();
  await supabase.from("project_images").insert({
    project_id: projectId,
    image_url:  imageUrl,
    caption:    caption || null,
    sort_order: sortOrder,
  });
  revalidatePath(`/projects`);
}

export async function deleteScreenshot(screenshotId: string, imageUrl: string): Promise<void> {
  const supabase = await requireAuth();
  const path = extractStoragePath(imageUrl);
  if (path) await supabase.storage.from("project-images").remove([path]);
  await supabase.from("project_images").delete().eq("id", screenshotId);
  revalidatePath("/projects");
}
