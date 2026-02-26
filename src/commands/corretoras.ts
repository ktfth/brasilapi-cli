import type { Command } from "commander";
import { get } from "../api";
import { handleError, printJson, printTable, printKeyValue } from "../display";

export function registerCorretoras(program: Command): void {
  const cmd = program.command("corretoras").description("Corretoras ativas listadas na CVM");

  cmd
    .command("list")
    .description("Lista todas as corretoras")
    .option("--json", "Exibe saída em JSON")
    .action(async (opts) => {
      try {
        const data = await get<Record<string, unknown>[]>("/cvm/corretoras/v1");
        if (opts.json) return printJson(data);
        printTable(
          data.map((c) => ({
            cnpj: c.cnpj,
            nome_social: c.nome_social,
            status: c.status,
            uf: c.uf,
            municipio: c.municipio,
          })),
          ["cnpj", "nome_social", "status", "uf", "municipio"],
        );
      } catch (err) {
        handleError(err);
      }
    });

  cmd
    .command("get <cnpj>")
    .description("Busca corretora pelo CNPJ")
    .option("--json", "Exibe saída em JSON")
    .action(async (cnpj, opts) => {
      try {
        const clean = cnpj.replace(/\D/g, "");
        const data = await get<Record<string, unknown>>(`/cvm/corretoras/v1/${clean}`);
        if (opts.json) return printJson(data);
        printKeyValue(data, `Corretora ${cnpj}`);
      } catch (err) {
        handleError(err);
      }
    });
}
