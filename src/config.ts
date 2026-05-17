import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import type { RoutineConfig } from "./types.js";

export const defaultConfig: RoutineConfig = {
  organize: {
    images: ["jpg", "jpeg", "png", "webp", "gif", "svg"],
    documents: ["pdf", "doc", "docx", "txt", "md"],
    spreadsheets: ["csv", "xls", "xlsx"],
    presentations: ["ppt", "pptx"],
    archives: ["zip", "rar", "7z", "tar", "gz"],
    code: ["js", "ts", "tsx", "jsx", "html", "css", "json"],
  },
};

export function loadConfig(configPath?: string): RoutineConfig {
  if (!configPath) {
    return defaultConfig;
  }

  const absolutePath = resolve(configPath);

  if (!existsSync(absolutePath)) {
    throw new Error(`Config file not found: ${absolutePath}`);
  }

  const parsed = JSON.parse(readFileSync(absolutePath, "utf8")) as RoutineConfig;

  return {
    organize: {
      ...defaultConfig.organize,
      ...parsed.organize,
    },
  };
}
