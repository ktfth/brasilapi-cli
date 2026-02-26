import type { Command } from "commander";
import chalk from "chalk";
import { get } from "../api";
import { handleError, printJson } from "../display";

interface DddResult {
  state: string;
  cities: string[];
}

export function registerDdd(program: Command): void {
  program
    .command("ddd <codigo>")
    .description("Retorna estado e cidades de um código DDD")
    .option("--json", "Exibe saída em JSON")
    .action(async (codigo, opts) => {
      try {
        const data = await get<DddResult>(`/ddd/v1/${codigo}`);
        if (opts.json) return printJson(data);
        console.log(`\n${chalk.bold.blue(`DDD ${codigo}`)}`);
        console.log(`  ${chalk.cyan("Estado")}  ${data.state}`);
        console.log(`  ${chalk.cyan("Cidades")} (${data.cities.length}):`);
        for (const city of data.cities) {
          console.log(`    • ${city}`);
        }
      } catch (err) {
        handleError(err);
      }
    });
}
