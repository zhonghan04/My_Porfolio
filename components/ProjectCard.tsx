import Link from "next/link";
import Image from "next/image";
import type { Project } from "@/types/project";
import TagBadge from "@/components/TagBadge";

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group block rounded-xl overflow-hidden transition-transform hover:-translate-y-1"
      style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
    >
      {/* 封面图 */}
      {project.coverImage ? (
        <div className="relative w-full h-44">
          <Image
            src={project.coverImage}
            alt={project.title}
            fill
            className="object-cover"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        </div>
      ) : (
        <div
          className="w-full h-44 flex items-center justify-center text-sm"
          style={{ background: "#1a1a1a", color: "var(--muted)" }}
        >
          No Image
        </div>
      )}

      <div className="p-5">
        <h3
          className="text-base font-semibold mb-2 transition-colors group-hover:text-[--color-primary]"
          style={{ color: "var(--foreground)" }}
        >
          {project.title}
        </h3>
        <p className="text-sm mb-4 line-clamp-2" style={{ color: "var(--muted)" }}>
          {project.summary}
        </p>
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <TagBadge key={tag} tag={tag} />
          ))}
        </div>
      </div>
    </Link>
  );
}
