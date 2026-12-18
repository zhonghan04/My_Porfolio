import Link from "next/link";
import ProjectCard from "@/components/ProjectCard";
import { getFeaturedProjects } from "@/lib/supabase/queries";

export default async function HomePage() {
  const featured = await getFeaturedProjects();

  return (
    <div>
      {/* Hero */}
      <section className="max-w-5xl mx-auto px-6 pt-24 pb-20">
        <p className="text-sm font-medium mb-4" style={{ color: "var(--color-primary)" }}>
          Hi, I&apos;m Zhonghan 👋
        </p>
        <h1 className="text-4xl sm:text-5xl font-bold leading-tight mb-6" style={{ color: "var(--foreground)" }}>
          Full-Stack Developer<br />
          <span style={{ color: "var(--muted)" }}>building things for the web.</span>
        </h1>
        <p className="text-lg max-w-xl mb-10" style={{ color: "var(--muted)" }}>
          Fresh Diploma in IT graduate passionate about building clean, functional web apps with
          React, Next.js, and TypeScript.
        </p>
        <div className="flex flex-wrap gap-4">
          <Link
            href="/projects"
            className="px-6 py-3 rounded-lg text-sm font-semibold transition-opacity hover:opacity-80"
            style={{ background: "var(--color-primary)", color: "#0a0a0a" }}
          >
            View Projects
          </Link>
          <Link
            href="/contact"
            className="px-6 py-3 rounded-lg text-sm font-semibold transition-colors hover:text-white"
            style={{ border: "1px solid var(--border)", color: "var(--muted)" }}
          >
            Get In Touch
          </Link>
        </div>
      </section>

      {/* 精选项目 */}
      <section className="max-w-5xl mx-auto px-6 pb-24">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold" style={{ color: "var(--foreground)" }}>
            Featured Projects
          </h2>
          <Link href="/projects" className="text-sm transition-colors hover:text-white" style={{ color: "var(--color-primary)" }}>
            View all →
          </Link>
        </div>

        {featured.length === 0 ? (
          <p style={{ color: "var(--muted)" }}>No featured projects yet.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {featured.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        )}
      </section>

      {/* 联系 CTA */}
      <section className="border-t" style={{ borderColor: "var(--border)" }}>
        <div className="max-w-5xl mx-auto px-6 py-20 text-center">
          <h2 className="text-2xl font-bold mb-4" style={{ color: "var(--foreground)" }}>
            Open to Opportunities
          </h2>
          <p className="mb-8 max-w-md mx-auto" style={{ color: "var(--muted)" }}>
            Looking for internships or junior developer roles. Feel free to reach out!
          </p>
          <Link
            href="/contact"
            className="px-6 py-3 rounded-lg text-sm font-semibold transition-opacity hover:opacity-80"
            style={{ background: "var(--color-primary)", color: "#0a0a0a" }}
          >
            Contact Me
          </Link>
        </div>
      </section>
    </div>
  );
}
