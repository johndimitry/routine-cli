import { mkdir, rename } from "node:fs/promises";
import { basename, extname, join, resolve } from "node:path";
import fg from "fast-glob";
import type { FilePlan, OrganizeConfig } from "../types.js";

function getGroup(extension: string, config: OrganizeConfig): string {
  const normalized = extension.toLowerCase();
  const match = Object.entries(config).find(([, extensions]) =>
    extensions.map((item) => item.toLowerCase()).includes(normalized),
  );

  return match?.[0] ?? "others";
}

export async function createOrganizePlan(
  root: string,
  config: OrganizeConfig,
): Promise<FilePlan[]> {
  const absoluteRoot = resolve(root);
  const files = await fg("*", {
    cwd: absoluteRoot,
    onlyFiles: true,
    dot: false,
    absolute: true,
  });

  return files
    .map((file) => {
      const extension = extname(file).replace(".", "").toLowerCase() || "no-ext";
      const group = getGroup(extension, config);

      return {
        source: file,
        target: join(absoluteRoot, group, basename(file)),
        group,
        extension,
      };
    })
    .filter((plan) => plan.source !== plan.target);
}

export async function applyOrganizePlan(plan: FilePlan[]) {
  for (const item of plan) {
    await mkdir(resolve(item.target, ".."), { recursive: true });
    await rename(item.source, item.target);
  }
}
