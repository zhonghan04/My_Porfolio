import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About | My Portfolio",
  description: "Learn more about my background, skills, and experience.",
};

// 技能列表 — 按你真实掌握的修改
const skills = {
  Frontend: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "HTML/CSS"],
  Backend: ["Node.js", "REST API", "SQL", "PostgreSQL", "Supabase"],
  Tools: ["Git", "GitHub", "VS Code", "Figma", "Vercel"],
};

export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <h1 className="text-3xl font-bold mb-10" style={{ color: "var(--foreground)" }}>
        About Me
      </h1>

      {/* 简介 */}
      <section className="mb-12">
        <p className="text-base leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          {/* 换成你自己的介绍 */}
          Hi! I&apos;m Zhonghan, a fresh Diploma in IT graduate based in Malaysia. I enjoy
          building full-stack web applications — from designing clean UIs to wiring up
          databases and APIs.
        </p>
        <p className="text-base leading-relaxed" style={{ color: "var(--muted)" }}>
          I built this portfolio to document my learning journey and showcase projects I&apos;m
          proud of. I&apos;m currently looking for internship or junior developer opportunities.
        </p>
      </section>

      {/* 教育 */}
      <section className="mb-12">
        <h2 className="text-xl font-semibold mb-6" style={{ color: "var(--foreground)" }}>
          Education
        </h2>
        <div
          className="p-5 rounded-xl"
          style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
        >
          <div className="flex justify-between items-start flex-wrap gap-2">
            <div>
              {/* 换成你真实的学校和课程名 */}
              <p className="font-medium" style={{ color: "var(--foreground)" }}>
                Diploma in Information Technology
              </p>
              <p className="text-sm mt-1" style={{ color: "var(--muted)" }}>
                Your College / University Name
              </p>
            </div>
            <span className="text-sm" style={{ color: "var(--muted)" }}>
              2023 – 2026
            </span>
          </div>
        </div>
      </section>

      {/* 技能 */}
      <section className="mb-12">
        <h2 className="text-xl font-semibold mb-6" style={{ color: "var(--foreground)" }}>
          Skills
        </h2>
        <div className="flex flex-col gap-6">
          {Object.entries(skills).map(([category, items]) => (
            <div key={category}>
              <p className="text-sm font-medium mb-3" style={{ color: "var(--color-primary)" }}>
                {category}
              </p>
              <div className="flex flex-wrap gap-2">
                {items.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 rounded-md text-sm"
                    style={{
                      background: "var(--surface)",
                      color: "var(--muted)",
                      border: "1px solid var(--border)",
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 证书（可选） */}
      <section className="mb-12">
        <h2 className="text-xl font-semibold mb-6" style={{ color: "var(--foreground)" }}>
          Certifications
        </h2>
        <p className="text-sm" style={{ color: "var(--muted)" }}>
          {/* 有证书就填在这里，没有可以删掉整个 section */}
          Add your certifications here (e.g. AWS Cloud Practitioner, Google IT Support, etc.)
        </p>
      </section>

      {/* Resume 下载 */}
      <section>
        <h2 className="text-xl font-semibold mb-4" style={{ color: "var(--foreground)" }}>
          Resume
        </h2>
        <a
          href="/resume.pdf"
          download
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold transition-opacity hover:opacity-80"
          style={{ background: "var(--color-primary)", color: "#0a0a0a" }}
        >
          Download PDF Resume
        </a>
        <p className="text-xs mt-3" style={{ color: "var(--muted)" }}>
          {/* 记得把你的 resume.pdf 放进 public 文件夹 */}
          Place your resume.pdf in the /public folder to enable this download.
        </p>
      </section>
    </div>
  );
}
