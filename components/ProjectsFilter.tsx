"use client";

import { useState } from "react";
import type { Project } from "@/types/project";
import ProjectCard from "@/components/ProjectCard";

interface ProjectsFilterProps {
  projects: Project[];
  allTags: string[];
}

export default function ProjectsFilter({ projects, allTags }: ProjectsFilterProps) {
  const [activeTag, setActiveTag] = useState<string | null>(null);

  const filtered = activeTag
    ? projects.filter((p) => p.tags.includes(activeTag))
    : projects;

  return (
    <div>
      {/* 标签筛选列 */}
      <div className="flex flex-wrap gap-2 mb-10">
        <button
          onClick={() => setActiveTag(null)}
          className="px-4 py-1.5 rounded-full text-sm font-medium transition-colors"
          style={{
            background: activeTag === null ? "var(--color-primary)" : "var(--surface)",
            color: activeTag === null ? "#0a0a0a" : "var(--muted)",
            border: "1px solid var(--border)",
          }}
        >
          All
        </button>
        {allTags.map((tag) => (
          <button
            key={tag}
            onClick={() => setActiveTag(tag === activeTag ? null : tag)}
            className="px-4 py-1.5 rounded-full text-sm font-medium transition-colors"
            style={{
              background: activeTag === tag ? "var(--color-primary)" : "var(--surface)",
              color: activeTag === tag ? "#0a0a0a" : "var(--muted)",
              border: "1px solid var(--border)",
            }}
          >
            {tag}
          </button>
        ))}
      </div>

      {/* 项目网格 */}
      {filtered.length === 0 ? (
        <p className="text-center py-16" style={{ color: "var(--muted)" }}>
          No projects found for &quot;{activeTag}&quot;.
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      )}
    </div>
  );
}
