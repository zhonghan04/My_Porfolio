import { describe, it, expect } from "vitest";
import { generateSlug } from "./slug";

describe("generateSlug", () => {
  it("converts title to lowercase with hyphens", () => {
    expect(generateSlug("My Portfolio Website")).toBe("my-portfolio-website");
  });

  it("removes special characters", () => {
    expect(generateSlug("Hello, World!")).toBe("hello-world");
  });

  it("collapses multiple spaces and hyphens", () => {
    expect(generateSlug("Hello   World")).toBe("hello-world");
    expect(generateSlug("hello--world")).toBe("hello-world");
  });

  it("strips leading and trailing hyphens", () => {
    expect(generateSlug("  hello  ")).toBe("hello");
  });

  it("handles empty string", () => {
    expect(generateSlug("")).toBe("");
  });

  it("handles string with only special characters", () => {
    expect(generateSlug("!!!")).toBe("");
  });

  it("truncates to 80 characters", () => {
    const long = "a".repeat(100);
    expect(generateSlug(long).length).toBeLessThanOrEqual(80);
  });
});
