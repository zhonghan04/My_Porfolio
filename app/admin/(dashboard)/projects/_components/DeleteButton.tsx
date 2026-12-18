"use client";

import { useState, useTransition } from "react";
import { deleteProject } from "../actions";

export function DeleteButton({ id, title }: { id: string; title: string }) {
  const [open, setOpen] = useState(false);
  const [isPending, startTransition] = useTransition();

  function handleDelete() {
    startTransition(async () => {
      await deleteProject(id);
      setOpen(false);
    });
  }

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="text-xs px-2 py-1 rounded transition-colors"
        style={{ color: "#f87171", border: "1px solid #f87171" }}
      >
        Delete
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4"
          style={{ background: "rgba(0,0,0,0.7)" }}>
          <div className="w-full max-w-sm rounded-xl p-6"
            style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
            <h2 className="text-base font-semibold mb-2" style={{ color: "var(--foreground)" }}>
              Delete project?
            </h2>
            <p className="text-sm mb-6" style={{ color: "var(--muted)" }}>
              &quot;{title}&quot; and all its images will be permanently deleted.
            </p>
            <div className="flex gap-3 justify-end">
              <button
                onClick={() => setOpen(false)}
                className="px-4 py-2 rounded-lg text-sm"
                style={{ border: "1px solid var(--border)", color: "var(--muted)" }}
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                disabled={isPending}
                className="px-4 py-2 rounded-lg text-sm font-semibold disabled:opacity-50"
                style={{ background: "#ef4444", color: "#fff" }}
              >
                {isPending ? "Deleting…" : "Yes, delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
