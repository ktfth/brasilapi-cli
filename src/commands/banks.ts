import type { Command } from "commander";
import { get } from "../api";
import { handleError, printJson, printTable, printKeyValue } from "../display";

interface Bank {
  ispb: string;
  name: string;
  code: number | null;
  fullName: string;
}

export function registerBanks(program: Command): void {
  const cmd = program.command("banks").description("Informações sobre bancos brasileiros");

  cmd
    .command("list")
    .description("Lista todos os bancos do Brasil")
    .option("--json", "Exibe saída em JSON")
    .option("--filter <termo>", "Filtra bancos pelo nome")
    .option("--limit <n>", "Limita número de resultados", parseInt)
    .action(async (opts) => {
      try {
        let data = await get<Bank[]>("/banks/v1");
        if (opts.filter) {
          const term = opts.filter.toLowerCase();
          data = data.filter(
            (b) => b.name?.toLowerCase().includes(term) || b.fullName?.toLowerCase().includes(term),
          );
        }
        if (opts.limit) data = data.slice(0, opts.limit);
        if (opts.json) return printJson(data);
        printTable(
          data.map((b) => ({ code: b.code ?? "-", ispb: b.ispb, name: b.name })),
          ["code", "ispb", "name"],
        );
      } catch (err) {
        handleError(err);
      }
    });

  cmd
    .command("get <code>")
    .description("Busca banco por código")
    .option("--json", "Exibe saída em JSON")
    .action(async (code, opts) => {
      try {
        const data = await get<Bank>(`/banks/v1/${code}`);
        if (opts.json) return printJson(data);
        printKeyValue(data as unknown as Record<string, unknown>, `Banco ${code}`);
      } catch (err) {
        handleError(err);
      }
    });
}
