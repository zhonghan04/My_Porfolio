import { notFound } from "next/navigation";
import Link from "next/link";
import { getProjectBySlug, projects } from "@/data/projects";
import TagBadge from "@/components/TagBadge";
import type { Metadata } from "next";

// 告诉 Next.js 有哪些 slug，让它预渲染
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

// 动态生成每个项目页的 metadata（标题、描述）
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};
  return {
    title: `${project.title} | My Portfolio`,
    description: project.summary,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) notFound();

  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      {/* 返回按钮 */}
      <Link
        href="/projects"
        className="inline-flex items-center gap-1 text-sm mb-10 transition-colors hover:text-white"
        style={{ color: "var(--muted)" }}
      >
        ← Back to Projects
      </Link>

      {/* 封面图占位 */}
      <div
        className="w-full h-56 rounded-xl mb-8 flex items-center justify-center text-sm"
        style={{ background: "#1a1a1a", color: "var(--muted)", border: "1px solid var(--border)" }}
      >
        Cover Image
      </div>

      {/* 标题 */}
      <h1 className="text-3xl font-bold mb-4" style={{ color: "var(--foreground)" }}>
        {project.title}
      </h1>

      {/* 标签 */}
      <div className="flex flex-wrap gap-2 mb-8">
        {project.tags.map((tag) => (
          <TagBadge key={tag} tag={tag} />
        ))}
      </div>

      {/* 链接 */}
      <div className="flex gap-4 mb-10">
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="px-5 py-2 rounded-lg text-sm font-medium transition-colors hover:text-white"
          style={{ border: "1px solid var(--border)", color: "var(--muted)" }}
        >
          GitHub →
        </a>
        {project.demoUrl && (
          <a
            href={project.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2 rounded-lg text-sm font-semibold transition-opacity hover:opacity-80"
            style={{ background: "var(--color-primary)", color: "#0a0a0a" }}
          >
            Live Demo →
          </a>
        )}
      </div>

      {/* 详细说明 */}
      <div
        className="text-base leading-relaxed whitespace-pre-line"
        style={{ color: "var(--muted)" }}
      >
        {project.description}
      </div>
    </div>
  );
}
