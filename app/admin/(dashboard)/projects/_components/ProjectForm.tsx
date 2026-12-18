"use client";

import { useState, useTransition } from "react";
import { generateSlug } from "@/lib/utils/slug";
import { createClient } from "@/lib/supabase/client";
import type { FormErrors, ActionResult } from "../actions";

// ─── Types ─────────────────────────────────────────────────────────────────────

interface ProjectDefaults {
  id?: string;
  title: string;
  slug: string;
  summary: string;
  description: string;
  githubUrl: string;
  demoUrl: string;
  coverImage: string;
  status: "draft" | "published";
  isFeatured: boolean;
  sortOrder: number;
  tags: string[];
}

interface Props {
  existingTags: string[];
  defaults?: Partial<ProjectDefaults>;
  action: (formData: FormData) => Promise<ActionResult>;
  submitLabel: string;
}

// ─── Field helpers ─────────────────────────────────────────────────────────────

const inputStyle = {
  background: "var(--surface)",
  border: "1px solid var(--border)",
  color: "var(--foreground)",
} as const;

function Field({
  label, error, children,
}: { label: string; error?: string[]; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-sm mb-1.5" style={{ color: "var(--muted)" }}>
        {label}
      </label>
      {children}
      {error && <p className="text-xs mt-1 text-red-400">{error[0]}</p>}
    </div>
  );
}

// ─── Main component ────────────────────────────────────────────────────────────

export function ProjectForm({ existingTags, defaults = {}, action, submitLabel }: Props) {
  const isEdit = Boolean(defaults.id);

  const [title, setTitle]           = useState(defaults.title ?? "");
  const [slug, setSlug]             = useState(defaults.slug ?? "");
  const [summary, setSummary]       = useState(defaults.summary ?? "");
  const [description, setDesc]      = useState(defaults.description ?? "");
  const [githubUrl, setGithub]      = useState(defaults.githubUrl ?? "");
  const [demoUrl, setDemo]          = useState(defaults.demoUrl ?? "");
  const [status, setStatus]         = useState<"draft" | "published">(defaults.status ?? "draft");
  const [isFeatured, setFeatured]   = useState(defaults.isFeatured ?? false);
  const [sortOrder, setSortOrder]   = useState(defaults.sortOrder ?? 0);
  const [selectedTags, setTags]     = useState<string[]>(defaults.tags ?? []);
  const [newTagInput, setNewTagInput] = useState("");
  const [allTags, setAllTags]       = useState<string[]>(existingTags);

  const [coverImageUrl, setCover]   = useState(defaults.coverImage ?? "");
  const [coverPreview, setCoverPreview] = useState(defaults.coverImage ?? "");
  const [uploadingCover, setUploadingCover] = useState(false);
  const [coverError, setCoverError] = useState("");

  const [errors, setErrors] = useState<FormErrors>({});
  const [isPending, startTransition] = useTransition();

  // Auto-generate slug only for new projects
  function handleTitleChange(val: string) {
    setTitle(val);
    if (!isEdit) setSlug(generateSlug(val));
  }

  // Add a new tag to the local list and select it
  function handleAddTag() {
    const name = newTagInput.trim().toLowerCase();
    if (!name) return;
    if (!allTags.includes(name)) setAllTags((prev) => [...prev, name].sort());
    if (!selectedTags.includes(name)) setTags((prev) => [...prev, name]);
    setNewTagInput("");
  }

  function toggleTag(name: string) {
    setTags((prev) =>
      prev.includes(name) ? prev.filter((t) => t !== name) : [...prev, name],
    );
  }

  // Client-side image upload → Supabase Storage
  async function handleCoverUpload(file: File) {
    setCoverError("");
    const allowed = ["image/jpeg", "image/png", "image/webp"];
    if (!allowed.includes(file.type)) {
      setCoverError("Only JPG, PNG, WebP allowed.");
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      setCoverError("File must be under 2 MB.");
      return;
    }

    setUploadingCover(true);
    const supabase = createClient();
    const path = `covers/${Date.now()}-${file.name.replace(/\s/g, "-")}`;

    const { error } = await supabase.storage.from("project-images").upload(path, file);
    if (error) {
      setCoverError(error.message);
      setUploadingCover(false);
      return;
    }

    const { data } = supabase.storage.from("project-images").getPublicUrl(path);
    setCover(data.publicUrl);
    setCoverPreview(data.publicUrl);
    setUploadingCover(false);
  }

  // Form submit
  function handleSubmit(formData: FormData) {
    // Inject state values not in real inputs
    formData.set("cover_image_url", coverImageUrl);
    formData.set("is_featured", String(isFeatured));
    selectedTags.forEach((t) => formData.append("tags", t));

    startTransition(async () => {
      const result = await action(formData);
      if (result?.error) setErrors(result.error);
    });
  }

  return (
    <form action={handleSubmit} className="flex flex-col gap-6 max-w-2xl">
      {errors._form && (
        <p className="text-sm text-red-400 p-3 rounded-lg"
          style={{ background: "rgba(239,68,68,0.1)" }}>
          {errors._form[0]}
        </p>
      )}

      {/* Title + Slug */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Field label="Title *" error={errors.title}>
          <input
            name="title" value={title} required
            onChange={(e) => handleTitleChange(e.target.value)}
            className="w-full px-4 py-2.5 rounded-lg text-sm outline-none"
            style={inputStyle}
          />
        </Field>
        <Field label="Slug *" error={errors.slug}>
          <input
            name="slug" value={slug} required
            onChange={(e) => setSlug(e.target.value)}
            className="w-full px-4 py-2.5 rounded-lg text-sm outline-none font-mono"
            style={inputStyle}
            placeholder="my-project-name"
          />
        </Field>
      </div>

      {/* Summary */}
      <Field label="Summary * (max 300 chars)" error={errors.summary}>
        <textarea
          name="summary" value={summary} required maxLength={300} rows={2}
          onChange={(e) => setSummary(e.target.value)}
          className="w-full px-4 py-2.5 rounded-lg text-sm outline-none resize-none"
          style={inputStyle}
        />
        <p className="text-xs mt-1" style={{ color: "var(--muted)" }}>
          {summary.length}/300
        </p>
      </Field>

      {/* Description */}
      <Field label="Description" error={errors.description}>
        <textarea
          name="description" value={description} rows={6}
          onChange={(e) => setDesc(e.target.value)}
          className="w-full px-4 py-2.5 rounded-lg text-sm outline-none resize-y"
          style={inputStyle}
          placeholder="Detailed explanation, challenges solved, lessons learned…"
        />
      </Field>

      {/* Links */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Field label="GitHub URL" error={errors.github_url}>
          <input
            name="github_url" type="url" value={githubUrl}
            onChange={(e) => setGithub(e.target.value)}
            className="w-full px-4 py-2.5 rounded-lg text-sm outline-none"
            style={inputStyle}
            placeholder="https://github.com/…"
          />
        </Field>
        <Field label="Demo URL" error={errors.demo_url}>
          <input
            name="demo_url" type="url" value={demoUrl}
            onChange={(e) => setDemo(e.target.value)}
            className="w-full px-4 py-2.5 rounded-lg text-sm outline-none"
            style={inputStyle}
            placeholder="https://…"
          />
        </Field>
      </div>

      {/* Status + Featured + Sort Order */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Field label="Status" error={errors.status}>
          <select
            name="status" value={status}
            onChange={(e) => setStatus(e.target.value as "draft" | "published")}
            className="w-full px-4 py-2.5 rounded-lg text-sm outline-none"
            style={inputStyle}
          >
            <option value="draft">Draft</option>
            <option value="published">Published</option>
          </select>
        </Field>
        <Field label="Sort Order" error={errors.sort_order}>
          <input
            name="sort_order" type="number" value={sortOrder}
            onChange={(e) => setSortOrder(parseInt(e.target.value) || 0)}
            className="w-full px-4 py-2.5 rounded-lg text-sm outline-none"
            style={inputStyle}
          />
        </Field>
        <div className="flex items-end pb-2.5">
          <label className="flex items-center gap-3 cursor-pointer">
            <div
              onClick={() => setFeatured((v) => !v)}
              className="relative w-10 h-6 rounded-full transition-colors cursor-pointer"
              style={{ background: isFeatured ? "var(--color-primary)" : "var(--border)" }}
            >
              <div
                className="absolute top-1 w-4 h-4 rounded-full transition-transform bg-white"
                style={{ left: isFeatured ? "1.25rem" : "0.25rem" }}
              />
            </div>
            <span className="text-sm" style={{ color: "var(--muted)" }}>Featured on Home</span>
          </label>
        </div>
      </div>

      {/* Cover Image */}
      <div>
        <label className="block text-sm mb-1.5" style={{ color: "var(--muted)" }}>
          Cover Image
        </label>
        <div className="flex items-start gap-4">
          {coverPreview ? (
            <div className="relative w-32 h-20 rounded-lg overflow-hidden shrink-0"
              style={{ border: "1px solid var(--border)" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={coverPreview} alt="Cover preview" className="w-full h-full object-cover" />
            </div>
          ) : (
            <div className="w-32 h-20 rounded-lg flex items-center justify-center shrink-0 text-xs"
              style={{ border: "2px dashed var(--border)", color: "var(--muted)" }}>
              No image
            </div>
          )}
          <div className="flex flex-col gap-2">
            <label
              className="px-4 py-2 rounded-lg text-sm cursor-pointer transition-opacity hover:opacity-70 inline-block"
              style={{ background: "var(--surface)", border: "1px solid var(--border)", color: "var(--foreground)" }}
            >
              {uploadingCover ? "Uploading…" : "Choose image"}
              <input
                type="file" accept="image/jpeg,image/png,image/webp" className="hidden"
                onChange={(e) => { const f = e.target.files?.[0]; if (f) handleCoverUpload(f); }}
                disabled={uploadingCover}
              />
            </label>
            <p className="text-xs" style={{ color: "var(--muted)" }}>JPG, PNG, WebP · max 2 MB</p>
            {coverError && <p className="text-xs text-red-400">{coverError}</p>}
          </div>
        </div>
      </div>

      {/* Tags */}
      <div>
        <label className="block text-sm mb-2" style={{ color: "var(--muted)" }}>Tags</label>
        <div className="flex flex-wrap gap-2 mb-3">
          {allTags.map((tag) => (
            <button
              key={tag} type="button"
              onClick={() => toggleTag(tag)}
              className="px-3 py-1 rounded-full text-xs transition-all"
              style={{
                background: selectedTags.includes(tag)
                  ? "rgba(167,139,250,0.3)"
                  : "var(--surface)",
                border: `1px solid ${selectedTags.includes(tag) ? "var(--color-primary)" : "var(--border)"}`,
                color: selectedTags.includes(tag) ? "var(--color-primary)" : "var(--muted)",
              }}
            >
              {tag}
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <input
            type="text" value={newTagInput}
            onChange={(e) => setNewTagInput(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); handleAddTag(); } }}
            placeholder="New tag name…"
            className="flex-1 px-3 py-2 rounded-lg text-sm outline-none"
            style={inputStyle}
          />
          <button
            type="button" onClick={handleAddTag}
            className="px-4 py-2 rounded-lg text-sm transition-opacity hover:opacity-70"
            style={{ background: "var(--surface)", border: "1px solid var(--border)", color: "var(--foreground)" }}
          >
            Add
          </button>
        </div>
      </div>

      {/* Submit */}
      <div className="flex gap-3 pt-2">
        <button
          type="submit" disabled={isPending || uploadingCover}
          className="px-6 py-2.5 rounded-lg text-sm font-semibold transition-opacity hover:opacity-80 disabled:opacity-50"
          style={{ background: "var(--color-primary)", color: "#0a0a0a" }}
        >
          {isPending ? "Saving…" : submitLabel}
        </button>
        <a
          href="/admin"
          className="px-6 py-2.5 rounded-lg text-sm transition-colors"
          style={{ border: "1px solid var(--border)", color: "var(--muted)" }}
        >
          Cancel
        </a>
      </div>
    </form>
  );
}
