import type { Command } from "commander";
import { get } from "../api";
import { handleError, printJson, printKeyValue } from "../display";

export function registerIsbn(program: Command): void {
  program
    .command("isbn <isbn>")
    .description("Consulta informações de um livro pelo ISBN")
    .option("--providers <providers>", "Provedores (ex: cbl,mercado-editorial,open-library)")
    .option("--json", "Exibe saída em JSON")
    .action(async (isbn, opts) => {
      try {
        const clean = isbn.replace(/[^0-9X]/g, "");
        const query = opts.providers ? { providers: opts.providers } : undefined;
        const data = await get<Record<string, unknown>>(`/isbn/v1/${clean}`, query);
        if (opts.json) return printJson(data);
        printKeyValue(data, `ISBN ${isbn}`);
      } catch (err) {
        handleError(err);
      }
    });
}
