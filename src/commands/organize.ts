import chalk from "chalk";
import { loadConfig } from "../config.js";
import { applyOrganizePlan, createOrganizePlan } from "../lib/organize.js";

type OrganizeOptions = {
  dryRun?: boolean;
  config?: string;
};

export async function organizeCommand(path: string, options: OrganizeOptions) {
  const config = loadConfig(options.config);
  const plan = await createOrganizePlan(path, config.organize);

  if (plan.length === 0) {
    console.log(chalk.yellow("No files to organize."));
    return;
  }

  console.log(chalk.bold(`Plan: ${plan.length} file(s)`));

  for (const item of plan) {
    console.log(
      `${chalk.cyan(item.group.padEnd(14))} ${item.source} ${chalk.gray("->")} ${item.target}`,
    );
  }

  if (options.dryRun) {
    console.log(chalk.yellow("\nDry run enabled. No files were moved."));
    return;
  }

  await applyOrganizePlan(plan);
  console.log(chalk.green(`\nMoved ${plan.length} file(s).`));
}
