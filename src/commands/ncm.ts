import type { Command } from "commander";
import { get } from "../api";
import { handleError, printJson, printTable, printKeyValue } from "../display";

export function registerNcm(program: Command): void {
  const cmd = program
    .command("ncm")
    .description("Nomenclatura Comum do Mercosul (NCM)");

  cmd
    .command("list")
    .description("Lista todos os NCMs")
    .option("--json", "Exibe saída em JSON")
    .action(async (opts) => {
      try {
        const data = await get<Record<string, unknown>[]>("/ncm/v1");
        if (opts.json) return printJson(data);
        printTable(data, ["codigo", "descricao"]);
      } catch (err) {
        handleError(err);
      }
    });

  cmd
    .command("search <query>")
    .description("Busca NCMs por código ou descrição")
    .option("--json", "Exibe saída em JSON")
    .action(async (query, opts) => {
      try {
        const data = await get<Record<string, unknown>[]>("/ncm/v1", { search: query });
        if (opts.json) return printJson(data);
        printTable(data, ["codigo", "descricao"]);
      } catch (err) {
        handleError(err);
      }
    });

  cmd
    .command("get <code>")
    .description("Busca NCM por código")
    .option("--json", "Exibe saída em JSON")
    .action(async (code, opts) => {
      try {
        const data = await get<Record<string, unknown>>(`/ncm/v1/${code}`);
        if (opts.json) return printJson(data);
        printKeyValue(data, `NCM ${code}`);
      } catch (err) {
        handleError(err);
      }
    });
}
