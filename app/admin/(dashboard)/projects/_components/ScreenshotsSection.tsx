"use client";

import { useState, useTransition } from "react";
import { createClient } from "@/lib/supabase/client";
import { addScreenshot, deleteScreenshot } from "../actions";

interface Screenshot {
  id: string;
  image_url: string;
  caption: string | null;
  sort_order: number;
}

export function ScreenshotsSection({
  projectId,
  screenshots: initial,
}: {
  projectId: string;
  screenshots: Screenshot[];
}) {
  const [screenshots, setScreenshots] = useState<Screenshot[]>(initial);
  const [caption, setCaption] = useState("");
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const [isPending, startTransition] = useTransition();

  async function handleUpload(file: File) {
    setUploadError("");
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      setUploadError("Only JPG, PNG, WebP allowed.");
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      setUploadError("File must be under 2 MB.");
      return;
    }

    setUploading(true);
    const supabase = createClient();
    const path = `screenshots/${projectId}/${Date.now()}-${file.name.replace(/\s/g, "-")}`;

    const { error } = await supabase.storage.from("project-images").upload(path, file);
    if (error) {
      setUploadError(error.message);
      setUploading(false);
      return;
    }

    const { data } = supabase.storage.from("project-images").getPublicUrl(path);
    const nextOrder = screenshots.length;

    startTransition(async () => {
      await addScreenshot(projectId, data.publicUrl, caption, nextOrder);
      setScreenshots((prev) => [
        ...prev,
        { id: crypto.randomUUID(), image_url: data.publicUrl, caption: caption || null, sort_order: nextOrder },
      ]);
      setCaption("");
    });
    setUploading(false);
  }

  function handleDelete(s: Screenshot) {
    startTransition(async () => {
      await deleteScreenshot(s.id, s.image_url);
      setScreenshots((prev) => prev.filter((x) => x.id !== s.id));
    });
  }

  return (
    <div className="flex flex-col gap-4">
      {/* Existing screenshots */}
      {screenshots.map((s) => (
        <div key={s.id} className="flex items-center gap-4 p-3 rounded-lg"
          style={{ border: "1px solid var(--border)", background: "var(--surface)" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={s.image_url} alt={s.caption ?? "screenshot"} className="w-24 h-16 object-cover rounded" />
          <span className="flex-1 text-sm" style={{ color: "var(--muted)" }}>
            {s.caption ?? "No caption"}
          </span>
          <button
            onClick={() => handleDelete(s)}
            disabled={isPending}
            className="text-xs px-2 py-1 rounded transition-colors disabled:opacity-50"
            style={{ color: "#f87171", border: "1px solid #f87171" }}
          >
            Delete
          </button>
        </div>
      ))}

      {/* Upload new screenshot */}
      <div className="p-4 rounded-lg flex flex-col gap-3"
        style={{ border: "2px dashed var(--border)" }}>
        <input
          type="text" value={caption} placeholder="Caption (optional)"
          onChange={(e) => setCaption(e.target.value)}
          className="px-3 py-2 rounded-lg text-sm outline-none"
          style={{ background: "var(--background)", border: "1px solid var(--border)", color: "var(--foreground)" }}
        />
        <label className="px-4 py-2 rounded-lg text-sm cursor-pointer text-center transition-opacity hover:opacity-70"
          style={{ background: "var(--surface)", border: "1px solid var(--border)", color: "var(--foreground)" }}>
          {uploading ? "Uploading…" : "Upload Screenshot"}
          <input
            type="file" accept="image/jpeg,image/png,image/webp" className="hidden"
            onChange={(e) => { const f = e.target.files?.[0]; if (f) handleUpload(f); }}
            disabled={uploading}
          />
        </label>
        {uploadError && <p className="text-xs text-red-400">{uploadError}</p>}
        <p className="text-xs" style={{ color: "var(--muted)" }}>JPG, PNG, WebP · max 2 MB per file</p>
      </div>
    </div>
  );
}
