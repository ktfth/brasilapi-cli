import type { Command } from "commander";
import { get } from "../api";
import { handleError, printJson, printTable } from "../display";

export function registerFeriados(program: Command): void {
  program
    .command("feriados <ano>")
    .description("Lista feriados nacionais de um ano")
    .option("--json", "Exibe saída em JSON")
    .action(async (ano, opts) => {
      try {
        const data = await get<Record<string, unknown>[]>(`/feriados/v1/${ano}`);
        if (opts.json) return printJson(data);
        printTable(data, ["date", "name", "type"]);
      } catch (err) {
        handleError(err);
      }
    });
}
