import Link from "next/link";

export default function NotFound() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-32 text-center">
      <p className="text-6xl font-bold mb-4" style={{ color: "var(--color-primary)" }}>
        404
      </p>
      <h1 className="text-2xl font-semibold mb-4" style={{ color: "var(--foreground)" }}>
        Page Not Found
      </h1>
      <p className="mb-10" style={{ color: "var(--muted)" }}>
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <Link
        href="/"
        className="px-6 py-3 rounded-lg text-sm font-semibold transition-opacity hover:opacity-80"
        style={{ background: "var(--color-primary)", color: "#0a0a0a" }}
      >
        Back to Home
      </Link>
    </div>
  );
}
