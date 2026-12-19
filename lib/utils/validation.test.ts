import { describe, it, expect } from "vitest";
import { z } from "zod";

// 把 actions.ts 里的 schema 单独测试（复制出来，不 import server-only 文件）
const ProjectSchema = z.object({
  title:   z.string().min(1, "Title is required").max(100),
  slug:    z.string().min(1).max(100).regex(/^[a-z0-9-]+$/),
  summary: z.string().min(1).max(300),
  status:  z.enum(["draft", "published"]),
  is_featured: z.boolean(),
  sort_order:  z.coerce.number().int().default(0),
});

describe("ProjectSchema", () => {
  const valid = {
    title:       "My App",
    slug:        "my-app",
    summary:     "A short summary.",
    status:      "draft" as const,
    is_featured: false,
    sort_order:  0,
  };

  it("passes with valid data", () => {
    expect(ProjectSchema.safeParse(valid).success).toBe(true);
  });

  it("fails when title is empty", () => {
    const result = ProjectSchema.safeParse({ ...valid, title: "" });
    expect(result.success).toBe(false);
  });

  it("fails when slug contains uppercase", () => {
    const result = ProjectSchema.safeParse({ ...valid, slug: "My-App" });
    expect(result.success).toBe(false);
  });

  it("fails when slug contains spaces", () => {
    const result = ProjectSchema.safeParse({ ...valid, slug: "my app" });
    expect(result.success).toBe(false);
  });

  it("fails when status is invalid", () => {
    const result = ProjectSchema.safeParse({ ...valid, status: "live" });
    expect(result.success).toBe(false);
  });

  it("coerces sort_order string to number", () => {
    const result = ProjectSchema.safeParse({ ...valid, sort_order: "5" });
    expect(result.success).toBe(true);
    if (result.success) expect(result.data.sort_order).toBe(5);
  });
});
