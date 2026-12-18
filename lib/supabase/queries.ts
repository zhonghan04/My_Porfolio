import { createClient as createServerClient } from "@/lib/supabase/server";
import { createClient as createDirectClient } from "@supabase/supabase-js";
import type { Project } from "@/types/project";

// build 阶段（generateStaticParams）用这个，不依赖 cookies
function getPublicClient() {
  return createDirectClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}

// 把数据库的 snake_case 字段转成前端用的 camelCase 类型
function mapToProject(row: Record<string, unknown>, tagNames: string[]): Project {
  return {
    id: row.id as string,
    title: row.title as string,
    slug: row.slug as string,
    summary: (row.summary as string) ?? "",
    description: (row.description as string) ?? "",
    coverImage: (row.cover_image_url as string) ?? "",
    tags: tagNames,
    githubUrl: (row.github_url as string) ?? "",
    demoUrl: (row.demo_url as string) ?? "",
    isFeatured: (row.is_featured as boolean) ?? false,
  };
}

// 读取所有已发布的项目（附标签），按 sort_order 排序
export async function getPublishedProjects(): Promise<Project[]> {
  const supabase = await createServerClient();

  const { data, error } = await supabase
    .from("projects")
    .select(`*, project_tags(tags(name))`)
    .eq("status", "published")
    .order("sort_order", { ascending: true });

  if (error || !data) return [];

  return data.map((row) => {
    const tagNames = (
      row.project_tags as Array<{ tags: { name: string } | null }>
    )
      .map((pt) => pt.tags?.name ?? "")
      .filter(Boolean);
    return mapToProject(row, tagNames);
  });
}

// 读取精选项目
export async function getFeaturedProjects(): Promise<Project[]> {
  const all = await getPublishedProjects();
  return all.filter((p) => p.isFeatured);
}

// 用 slug 读取单个项目
export async function getProjectBySlug(slug: string): Promise<Project | null> {
  const supabase = await createServerClient();

  const { data, error } = await supabase
    .from("projects")
    .select(`*, project_tags(tags(name))`)
    .eq("status", "published")
    .eq("slug", slug)
    .single();

  if (error || !data) return null;

  const tagNames = (
    data.project_tags as Array<{ tags: { name: string } | null }>
  )
    .map((pt) => pt.tags?.name ?? "")
    .filter(Boolean);

  return mapToProject(data, tagNames);
}

// 读取所有已发布项目的标签（去重）
export async function getAllPublishedTags(): Promise<string[]> {
  const projects = await getPublishedProjects();
  const tagSet = new Set(projects.flatMap((p) => p.tags));
  return Array.from(tagSet).sort();
}

// 读取所有已发布项目的 slug（给 generateStaticParams 用）
// build 阶段用直接 client（不需要 cookies）
export async function getAllPublishedSlugs(): Promise<string[]> {
  const supabase = getPublicClient();

  const { data, error } = await supabase
    .from("projects")
    .select("slug")
    .eq("status", "published");

  if (error || !data) return [];
  return data.map((row) => row.slug as string);
}
