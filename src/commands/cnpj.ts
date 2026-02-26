import type { Command } from "commander";
import { get } from "../api";
import { handleError, printJson, printKeyValue } from "../display";

export function registerCnpj(program: Command): void {
  program
    .command("cnpj <cnpj>")
    .description("Consulta dados de empresa pelo CNPJ")
    .option("--json", "Exibe saída em JSON")
    .action(async (cnpj, opts) => {
      try {
        const clean = cnpj.replace(/\D/g, "");
        const data = await get<Record<string, unknown>>(`/cnpj/v1/${clean}`);
        if (opts.json) return printJson(data);
        printKeyValue(data, `CNPJ ${cnpj}`);
      } catch (err) {
        handleError(err);
      }
    });
}
