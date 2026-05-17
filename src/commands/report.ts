import chalk from "chalk";
import { formatBytes, pluralize } from "../lib/format.js";
import { createFolderReport } from "../lib/report.js";

export async function reportCommand(path: string) {
  const report = await createFolderReport(path);

  console.log(chalk.bold(`Report for ${report.root}`));
  console.log(
    `${report.totalFiles} ${pluralize(report.totalFiles, "file", "files")} - ${formatBytes(report.totalSize)}`,
  );

  if (report.byExtension.length === 0) {
    console.log(chalk.yellow("No files found."));
    return;
  }

  console.log("");

  for (const item of report.byExtension) {
    console.log(
      `${chalk.cyan(item.extension.padEnd(10))} ${String(item.files).padStart(4)} file(s) ${chalk.gray(formatBytes(item.size))}`,
    );
  }
}
