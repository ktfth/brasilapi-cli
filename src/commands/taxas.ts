import type { Command } from "commander";
import { get } from "../api";
import { handleError, printJson, printTable, printKeyValue } from "../display";

export function registerTaxas(program: Command): void {
  const cmd = program.command("taxas").description("Taxas de juros e índices oficiais");

  cmd
    .command("list")
    .description("Lista todas as taxas e índices")
    .option("--json", "Exibe saída em JSON")
    .action(async (opts) => {
      try {
        const data = await get<Record<string, unknown>[]>("/taxas/v1");
        if (opts.json) return printJson(data);
        printTable(data, ["nome", "valor"]);
      } catch (err) {
        handleError(err);
      }
    });

  cmd
    .command("get <sigla>")
    .description("Busca informações de uma taxa pela sigla (ex: CDI, SELIC)")
    .option("--json", "Exibe saída em JSON")
    .action(async (sigla, opts) => {
      try {
        const data = await get<Record<string, unknown>>(`/taxas/v1/${sigla.toUpperCase()}`);
        if (opts.json) return printJson(data);
        printKeyValue(data, `Taxa ${sigla.toUpperCase()}`);
      } catch (err) {
        handleError(err);
      }
    });
}
