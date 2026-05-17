#!/usr/bin/env node
import { Command } from "commander";
import { organizeCommand } from "./commands/organize.js";
import { reportCommand } from "./commands/report.js";

const program = new Command();

program
  .name("routine")
  .description("Automatize rotinas locais como organizar arquivos e gerar relatorios.")
  .version("1.0.0");

program
  .command("organize")
  .description("Organiza arquivos de uma pasta por tipo.")
  .argument("[path]", "Pasta para organizar", ".")
  .option("-d, --dry-run", "Mostra o plano sem mover arquivos")
  .option("-c, --config <path>", "Arquivo JSON de configuracao")
  .action(organizeCommand);

program
  .command("report")
  .description("Gera um relatorio de arquivos por extensao.")
  .argument("[path]", "Pasta para analisar", ".")
  .action(reportCommand);

await program.parseAsync(process.argv);
