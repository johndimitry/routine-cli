import { stat } from "node:fs/promises";
import { extname, resolve } from "node:path";
import fg from "fast-glob";
import type { FolderReport } from "../types.js";

export async function createFolderReport(root: string): Promise<FolderReport> {
  const absoluteRoot = resolve(root);
  const files = await fg("**/*", {
    cwd: absoluteRoot,
    onlyFiles: true,
    dot: false,
    absolute: true,
  });

  const byExtension = new Map<string, { files: number; size: number }>();
  let totalSize = 0;

  for (const file of files) {
    const fileStat = await stat(file);
    const extension = extname(file).replace(".", "").toLowerCase() || "no-ext";
    const current = byExtension.get(extension) ?? { files: 0, size: 0 };

    current.files += 1;
    current.size += fileStat.size;
    totalSize += fileStat.size;
    byExtension.set(extension, current);
  }

  return {
    root: absoluteRoot,
    totalFiles: files.length,
    totalSize,
    byExtension: Array.from(byExtension.entries())
      .map(([extension, value]) => ({ extension, ...value }))
      .sort((a, b) => b.size - a.size),
  };
}
