import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Contact | My Portfolio",
  description: "Get in touch with me via email, LinkedIn, or GitHub.",
};

const links = [
  {
    label: "Email",
    value: "wongzhonghan56@gmail.com",
    href: "mailto:wongzhonghan56@gmail.com",
    description: "Best way to reach me for job opportunities.",
  },
  {
    label: "GitHub",
    value: "github.com/zhonghan04",
    href: "https://github.com/zhonghan04",
    description: "See my code and open-source contributions.",
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/zhong-han-wong-94b659384",
    href: "https://www.linkedin.com/in/zhong-han-wong-94b659384",
    description: "Connect with me professionally.",
  },
];

export default function ContactPage() {
  return (
    <div className="max-w-2xl mx-auto px-6 py-16">
      <h1 className="text-3xl font-bold mb-4" style={{ color: "var(--foreground)" }}>
        Get In Touch
      </h1>
      <p className="mb-12 text-base" style={{ color: "var(--muted)" }}>
        I&apos;m open to internship and junior developer opportunities. Feel free to reach out
        through any of the channels below.
      </p>

      <div className="flex flex-col gap-4">
        {links.map(({ label, value, href, description }) => (
          <Link
            key={label}
            href={href}
            target={href.startsWith("mailto") ? undefined : "_blank"}
            rel={href.startsWith("mailto") ? undefined : "noopener noreferrer"}
            className="flex items-center justify-between p-5 rounded-xl transition-colors group"
            style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
          >
            <div>
              <p
                className="text-sm font-medium mb-0.5 transition-colors group-hover:text-[--color-primary]"
                style={{ color: "var(--foreground)" }}
              >
                {label}
              </p>
              <p className="text-sm" style={{ color: "var(--muted)" }}>
                {description}
              </p>
            </div>
            <span className="text-sm ml-4 shrink-0" style={{ color: "var(--color-primary)" }}>
              {value} →
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
