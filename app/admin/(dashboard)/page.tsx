import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { DeleteButton } from "./projects/_components/DeleteButton";
import { ToggleButton } from "./projects/_components/ToggleButton";

export const metadata = { title: "Admin | My Portfolio" };

export default async function AdminPage() {
  const supabase = await createClient();

  const { data: projects } = await supabase
    .from("projects")
    .select("id, title, slug, status, is_featured, sort_order, created_at")
    .order("sort_order", { ascending: true });

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold" style={{ color: "var(--foreground)" }}>
          Projects
        </h1>
        <Link
          href="/admin/projects/new"
          className="px-4 py-2 rounded-lg text-sm font-semibold transition-opacity hover:opacity-80"
          style={{ background: "var(--color-primary)", color: "#0a0a0a" }}
        >
          + New Project
        </Link>
      </div>

      {!projects || projects.length === 0 ? (
        <p style={{ color: "var(--muted)" }}>
          No projects yet. Click &quot;+ New Project&quot; to add one.
        </p>
      ) : (
        <div className="rounded-xl overflow-hidden" style={{ border: "1px solid var(--border)" }}>
          <table className="w-full text-sm">
            <thead style={{ background: "var(--surface)" }}>
              <tr>
                {["Title", "Status", "Featured", "Order", "Actions"].map((h) => (
                  <th key={h} className="text-left px-5 py-3 font-medium"
                    style={{ color: "var(--muted)" }}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {projects.map((p, i) => (
                <tr key={p.id}
                  style={{ borderTop: i > 0 ? "1px solid var(--border)" : undefined }}>
                  <td className="px-5 py-3 font-medium" style={{ color: "var(--foreground)" }}>
                    {p.title}
                    <span className="ml-2 text-xs font-normal font-mono" style={{ color: "var(--muted)" }}>
                      /{p.slug}
                    </span>
                  </td>
                  <td className="px-5 py-3">
                    <ToggleButton
                      id={p.id}
                      field="status"
                      value={p.status}
                      label={p.status}
                      activeColor="#4ade80"
                      activeBg="rgba(34,197,94,0.15)"
                    />
                  </td>
                  <td className="px-5 py-3">
                    <ToggleButton
                      id={p.id}
                      field="featured"
                      value={String(p.is_featured)}
                      label={p.is_featured ? "⭐ Yes" : "No"}
                      activeColor="var(--color-primary)"
                      activeBg="rgba(167,139,250,0.15)"
                    />
                  </td>
                  <td className="px-5 py-3 text-center" style={{ color: "var(--muted)" }}>
                    {p.sort_order}
                  </td>
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-2">
                      <Link
                        href={`/admin/projects/${p.id}`}
                        className="text-xs px-2 py-1 rounded transition-colors"
                        style={{ border: "1px solid var(--border)", color: "var(--foreground)" }}
                      >
                        Edit
                      </Link>
                      <DeleteButton id={p.id} title={p.title} />
                    </div>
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
