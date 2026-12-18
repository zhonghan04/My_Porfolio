import { login } from "./actions";

export const metadata = { title: "Admin Login | My Portfolio" };

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;

  return (
    <div className="min-h-screen flex items-center justify-center px-4"
      style={{ background: "var(--background)" }}>
      <div className="w-full max-w-sm">
        <h1 className="text-2xl font-bold mb-2 text-center" style={{ color: "var(--foreground)" }}>
          Admin Login
        </h1>
        <p className="text-sm text-center mb-8" style={{ color: "var(--muted)" }}>
          This page is only for site owners.
        </p>

        <form action={login} className="flex flex-col gap-4">
          <div>
            <label className="block text-sm mb-1.5" style={{ color: "var(--muted)" }}>
              Email
            </label>
            <input
              type="email"
              name="email"
              required
              autoComplete="email"
              className="w-full px-4 py-2.5 rounded-lg text-sm outline-none focus:ring-2"
              style={{
                background: "var(--surface)",
                border: "1px solid var(--border)",
                color: "var(--foreground)",
              }}
            />
          </div>

          <div>
            <label className="block text-sm mb-1.5" style={{ color: "var(--muted)" }}>
              Password
            </label>
            <input
              type="password"
              name="password"
              required
              autoComplete="current-password"
              className="w-full px-4 py-2.5 rounded-lg text-sm outline-none focus:ring-2"
              style={{
                background: "var(--surface)",
                border: "1px solid var(--border)",
                color: "var(--foreground)",
              }}
            />
          </div>

          {error && (
            <p className="text-sm text-center text-red-400">
              Invalid email or password.
            </p>
          )}

          <button
            type="submit"
            className="w-full py-2.5 rounded-lg text-sm font-semibold transition-opacity hover:opacity-80 mt-2"
            style={{ background: "var(--color-primary)", color: "#0a0a0a" }}
          >
            Sign In
          </button>
        </form>
      </div>
    </div>
  );
}
