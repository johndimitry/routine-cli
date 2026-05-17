import { describe, expect, it } from "vitest";
import { formatBytes, pluralize } from "../src/lib/format.js";

describe("format helpers", () => {
  it("formats bytes", () => {
    expect(formatBytes(0)).toBe("0 B");
    expect(formatBytes(1024)).toBe("1.0 KB");
    expect(formatBytes(1536)).toBe("1.5 KB");
  });

  it("pluralizes labels", () => {
    expect(pluralize(1, "file", "files")).toBe("file");
    expect(pluralize(2, "file", "files")).toBe("files");
  });
});
