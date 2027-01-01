import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About | My Portfolio",
  description: "Learn more about my background, skills, and experience.",
};

const skills = {
  Languages: ["TypeScript", "JavaScript", "C#", "Python", "SQL", "Java", "C++", "VB.NET"],
  "Frontend": ["React", "Next.js", "Tailwind CSS", "HTML5", "CSS3", "Vite", "Axios", "Formik"],
  "Backend & Databases": [".NET (DDD)", "Supabase", "PostgreSQL", "SQL Server", "Firebase", "Redis", "MySQL"],
  "Tools & DevOps": ["Git", "GitHub", "GitHub Actions", "Vercel", "Visual Studio", "VS Code", "Nginx"],
  "Concepts": ["REST APIs", "JWT Auth", "RBAC", "Two-Factor Auth", "Multi-Tenant SaaS", "Domain-Driven Design", "Database Normalization"],
};

const experience = [
  {
    role: "Software Developer",
    company: "Prisma Technology Sdn Bhd — AiPayroll",
    period: "Apr 2026 – May 2026",
    location: "Skudai, Johor, Malaysia",
    points: [
      "Architected and delivered 20+ core features across a live C#/.NET and React/TypeScript multi-tenant SaaS using Domain-Driven Design.",
      "Implemented Authentication Center with module-level RBAC, Two-Factor Authentication (Google Authenticator), and JWT-based session flows.",
      "Diagnosed JWT token-size overflow caused by embedded permission data and migrated permissions to Redis cache, restoring stateless auth.",
      "Built a multi-tenant attendance system with batch scheduling, automated OT/lateness metrics, and a hardware-to-payroll punch ingestion pipeline.",
    ],
  },
  {
    role: "Software Development Intern",
    company: "Prisma Technology Sdn Bhd — AiPayroll",
    period: "Jan 2026 – Mar 2026",
    location: "Skudai, Johor, Malaysia",
    points: [
      "Engineered automated file generation for Malaysian tax reporting (LHDN CP21/22/39/8D) and major bank payment files (Maybank, CIMB, Public Bank).",
      "Deployed on-site ZKTime biometric machine and wrote Python ETL scripts to transform raw punch data into payroll-ready attendance records.",
      "Used GitHub Actions to automate build and testing workflows for CI on the main branch.",
    ],
  },
];

export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <h1 className="text-3xl font-bold mb-10" style={{ color: "var(--foreground)" }}>
        About Me
      </h1>

      {/* Bio */}
      <section className="mb-12">
        <p className="text-base leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          Hi! I&apos;m Zhonghan, an Information Technology graduate from INTI International
          University with hands-on full-stack engineering experience. I&apos;ve shipped production
          features for a multi-tenant payroll SaaS, working across C#/.NET backends and
          React/TypeScript frontends.
        </p>
        <p className="text-base leading-relaxed" style={{ color: "var(--muted)" }}>
          I enjoy building clean, functional web applications — from database design and
          authentication systems to deployment and CI pipelines. Currently seeking Full-Stack
          or Backend Software Engineering roles.
        </p>
      </section>

      {/* Education */}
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
              <p className="font-medium" style={{ color: "var(--foreground)" }}>
                Diploma in Information Technology
              </p>
              <p className="text-sm mt-1" style={{ color: "var(--muted)" }}>
                INTI International University, Nilai, Malaysia
              </p>
              <p className="text-xs mt-1" style={{ color: "var(--color-primary)" }}>
                CGPA: 3.32 / 4.00
              </p>
            </div>
            <span className="text-sm" style={{ color: "var(--muted)" }}>
              Aug 2024 – Jul 2026
            </span>
          </div>
        </div>
      </section>

      {/* Experience */}
      <section className="mb-12">
        <h2 className="text-xl font-semibold mb-6" style={{ color: "var(--foreground)" }}>
          Experience
        </h2>
        <div className="flex flex-col gap-6">
          {experience.map((job) => (
            <div
              key={job.role + job.period}
              className="p-5 rounded-xl"
              style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
            >
              <div className="flex justify-between items-start flex-wrap gap-2 mb-3">
                <div>
                  <p className="font-medium" style={{ color: "var(--foreground)" }}>
                    {job.role}
                  </p>
                  <p className="text-sm mt-0.5" style={{ color: "var(--color-primary)" }}>
                    {job.company}
                  </p>
                  <p className="text-xs mt-0.5" style={{ color: "var(--muted)" }}>
                    {job.location}
                  </p>
                </div>
                <span className="text-sm shrink-0" style={{ color: "var(--muted)" }}>
                  {job.period}
                </span>
              </div>
              <ul className="flex flex-col gap-1.5">
                {job.points.map((pt, i) => (
                  <li key={i} className="text-sm leading-relaxed flex gap-2" style={{ color: "var(--muted)" }}>
                    <span style={{ color: "var(--color-primary)" }}>·</span>
                    {pt}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Skills */}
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

      {/* Resume download */}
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
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M12 10v6m0 0l-3-3m3 3l3-3M3 17v3a1 1 0 001 1h16a1 1 0 001-1v-3" />
          </svg>
          Download PDF Resume
        </a>
      </section>
    </div>
  );
}
