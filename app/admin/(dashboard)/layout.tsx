import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { logout } from "@/app/admin/login/actions";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // 服务器端再检查一次登录（第二道防线，配合 middleware）
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/admin/login");
  }

  return (
    <div style={{ background: "var(--background)", minHeight: "100vh" }}>
      {/* 后台顶部导航 */}
      <header
        className="sticky top-0 z-50 h-14 flex items-center justify-between px-6"
        style={{ background: "var(--surface)", borderBottom: "1px solid var(--border)" }}
      >
        <span className="text-sm font-semibold" style={{ color: "var(--foreground)" }}>
          Admin Dashboard
        </span>
        <div className="flex items-center gap-4">
          <span className="text-xs" style={{ color: "var(--muted)" }}>
            {user.email}
          </span>
          <form action={logout}>
            <button
              type="submit"
              className="text-xs px-3 py-1.5 rounded-md transition-colors hover:text-white"
              style={{ border: "1px solid var(--border)", color: "var(--muted)" }}
            >
              Sign Out
            </button>
          </form>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-10">{children}</main>
    </div>
  );
}
