import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { getProjectBySlug, getAllPublishedSlugs } from "@/lib/supabase/queries";
import TagBadge from "@/components/TagBadge";
import type { Metadata } from "next";

export async function generateStaticParams() {
  const slugs = await getAllPublishedSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.summary,
    openGraph: {
      title: project.title,
      description: project.summary,
      images: project.coverImage ? [{ url: project.coverImage }] : [],
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) notFound();

  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <Link
        href="/projects"
        className="inline-flex items-center gap-1 text-sm mb-10 transition-colors hover:text-white"
        style={{ color: "var(--muted)" }}
      >
        ← Back to Projects
      </Link>

      {/* 封面图 */}
      {project.coverImage ? (
        <div className="relative w-full h-56 rounded-xl overflow-hidden mb-8">
          <Image
            src={project.coverImage}
            alt={project.title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 768px"
            priority
          />
        </div>
      ) : (
        <div
          className="w-full h-56 rounded-xl mb-8 flex items-center justify-center text-sm"
          style={{ background: "#1a1a1a", color: "var(--muted)", border: "1px solid var(--border)" }}
        >
          No cover image
        </div>
      )}

      <h1 className="text-3xl font-bold mb-4" style={{ color: "var(--foreground)" }}>
        {project.title}
      </h1>

      <div className="flex flex-wrap gap-2 mb-8">
        {project.tags.map((tag) => (
          <TagBadge key={tag} tag={tag} />
        ))}
      </div>

      <div className="flex gap-4 mb-10">
        {project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2 rounded-lg text-sm font-medium transition-colors hover:text-white"
            style={{ border: "1px solid var(--border)", color: "var(--muted)" }}
          >
            GitHub →
          </a>
        )}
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

      <div
        className="text-base leading-relaxed whitespace-pre-line"
        style={{ color: "var(--muted)" }}
      >
        {project.description}
      </div>
    </div>
  );
}
