"use cache";

import Link from "next/link";

export default async function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white mt-auto">
      <div className="max-w-5xl mx-auto px-4 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm text-slate-500">
          © {new Date().getFullYear()} My Portfolio. All rights reserved.
        </p>

        <div className="flex gap-5">
          <Link
            href="https://github.com/zhonghan04"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-slate-500 hover:text-[--color-primary] transition-colors"
          >
            GitHub
          </Link>
          <Link
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-slate-500 hover:text-[--color-primary] transition-colors"
          >
            LinkedIn
          </Link>
          <Link
            href="mailto:wongzhonghan56@gmail.com"
            className="text-sm text-slate-500 hover:text-[--color-primary] transition-colors"
          >
            Email
          </Link>
        </div>
      </div>
    </footer>
  );
}
