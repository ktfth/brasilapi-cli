import type { Command } from "commander";
import { get } from "../api";
import { handleError, printJson, printKeyValue } from "../display";

export function registerCep(program: Command): void {
  program
    .command("cep <cep>")
    .description("Busca informações de um CEP")
    .option("--v2", "Usa CEP v2 com geolocalização")
    .option("--json", "Exibe saída em JSON")
    .action(async (cep, opts) => {
      try {
        const version = opts.v2 ? "v2" : "v1";
        const data = await get<Record<string, unknown>>(`/cep/${version}/${cep}`);
        if (opts.json) return printJson(data);
        printKeyValue(data, `CEP ${cep}`);
      } catch (err) {
        handleError(err);
      }
    });
}
