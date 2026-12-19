"use client";

export default function GlobalError({
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 text-center"
      style={{ background: "var(--background)" }}>
      <h1 className="text-5xl font-bold mb-4" style={{ color: "var(--color-primary)" }}>
        500
      </h1>
      <h2 className="text-xl font-semibold mb-2" style={{ color: "var(--foreground)" }}>
        Something went wrong
      </h2>
      <p className="text-sm mb-8" style={{ color: "var(--muted)" }}>
        An unexpected error occurred. Please try again.
      </p>
      <button
        onClick={reset}
        className="px-6 py-2.5 rounded-lg text-sm font-semibold transition-opacity hover:opacity-80"
        style={{ background: "var(--color-primary)", color: "#0a0a0a" }}
      >
        Try again
      </button>
    </div>
  );
}
