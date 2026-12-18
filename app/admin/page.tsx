import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

export const metadata = { title: "Admin | My Portfolio" };

export default async function AdminPage() {
  const supabase = await createClient();

  // 读取所有项目（含草稿）— 阶段 5 才做完整的 CRUD，这里先列出来
  const { data: projects } = await supabase
    .from("projects")
    .select("id, title, status, is_featured, created_at")
    .order("created_at", { ascending: false });

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold" style={{ color: "var(--foreground)" }}>
          Projects
        </h1>
        {/* 阶段 5 才接这个按钮 */}
        <Link
          href="/admin/projects/new"
          className="px-4 py-2 rounded-lg text-sm font-semibold transition-opacity hover:opacity-80"
          style={{ background: "var(--color-primary)", color: "#0a0a0a" }}
        >
          + New Project
        </Link>
      </div>

      {!projects || projects.length === 0 ? (
        <p style={{ color: "var(--muted)" }}>No projects yet. Click &quot;+ New Project&quot; to add one.</p>
      ) : (
        <div
          className="rounded-xl overflow-hidden"
          style={{ border: "1px solid var(--border)" }}
        >
          <table className="w-full text-sm">
            <thead style={{ background: "var(--surface)" }}>
              <tr>
                {["Title", "Status", "Featured", "Created"].map((h) => (
                  <th
                    key={h}
                    className="text-left px-5 py-3 font-medium"
                    style={{ color: "var(--muted)" }}
                  >
                    {h}
                  </th>
                ))}
                <th className="px-5 py-3" />
              </tr>
            </thead>
            <tbody>
              {projects.map((p, i) => (
                <tr
                  key={p.id}
                  style={{
                    borderTop: i > 0 ? "1px solid var(--border)" : undefined,
                  }}
                >
                  <td className="px-5 py-3 font-medium" style={{ color: "var(--foreground)" }}>
                    {p.title}
                  </td>
                  <td className="px-5 py-3">
                    <span
                      className="px-2 py-0.5 rounded-full text-xs"
                      style={{
                        background: p.status === "published" ? "rgba(34,197,94,0.15)" : "rgba(100,100,100,0.2)",
                        color: p.status === "published" ? "#4ade80" : "var(--muted)",
                      }}
                    >
                      {p.status}
                    </span>
                  </td>
                  <td className="px-5 py-3" style={{ color: "var(--muted)" }}>
                    {p.is_featured ? "⭐ Yes" : "—"}
                  </td>
                  <td className="px-5 py-3" style={{ color: "var(--muted)" }}>
                    {new Date(p.created_at).toLocaleDateString()}
                  </td>
                  <td className="px-5 py-3 text-right">
                    {/* 阶段 5 加编辑/删除按钮 */}
                    <span className="text-xs" style={{ color: "var(--muted)" }}>
                      Edit (Phase 5)
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
