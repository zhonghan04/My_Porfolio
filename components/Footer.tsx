"use cache";

import Link from "next/link";

export default async function Footer() {
  return (
    <footer
      style={{ background: "var(--surface)", borderTop: "1px solid var(--border)" }}
      className="mt-auto"
    >
      <div className="max-w-5xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm" style={{ color: "var(--muted)" }}>
          © {new Date().getFullYear()} My Portfolio. All rights reserved.
        </p>

        <div className="flex gap-6">
          <Link
            href="https://github.com/zhonghan04"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "var(--muted)" }}
            className="text-sm transition-colors hover:text-white"
          >
            GitHub
          </Link>
          <Link
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "var(--muted)" }}
            className="text-sm transition-colors hover:text-white"
          >
            LinkedIn
          </Link>
          <Link
            href="mailto:wongzhonghan56@gmail.com"
            style={{ color: "var(--muted)" }}
            className="text-sm transition-colors hover:text-white"
          >
            Email
          </Link>
        </div>
      </div>
    </footer>
  );
}
