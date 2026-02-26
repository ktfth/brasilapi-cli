import type { Command } from "commander";
import { get } from "../api";
import { handleError, printJson, printTable, printKeyValue } from "../display";

export function registerFipe(program: Command): void {
  const cmd = program.command("fipe").description("Tabela FIPE de preços de veículos");

  cmd
    .command("tabelas")
    .description("Lista tabelas de referência FIPE")
    .option("--json", "Exibe saída em JSON")
    .action(async (opts) => {
      try {
        const data = await get<Record<string, unknown>[]>("/fipe/tabelas/v1");
        if (opts.json) return printJson(data);
        printTable(data, ["codigo", "mes"]);
      } catch (err) {
        handleError(err);
      }
    });

  cmd
    .command("marcas <tipo>")
    .description("Lista marcas por tipo de veículo (carros|motos|caminhoes)")
    .option("--tabela <tabela>", "Código da tabela de referência")
    .option("--json", "Exibe saída em JSON")
    .action(async (tipo, opts) => {
      try {
        const query = opts.tabela ? { tabela_referencia: opts.tabela } : undefined;
        const data = await get<Record<string, unknown>[]>(`/fipe/marcas/v1/${tipo}`, query);
        if (opts.json) return printJson(data);
        printTable(data, ["valor", "nome"]);
      } catch (err) {
        handleError(err);
      }
    });

  cmd
    .command("preco <codigoFipe>")
    .description("Consulta preço de veículo pelo código FIPE")
    .option("--tabela <tabela>", "Código da tabela de referência")
    .option("--json", "Exibe saída em JSON")
    .action(async (codigoFipe, opts) => {
      try {
        const query = opts.tabela ? { tabela_referencia: opts.tabela } : undefined;
        const data = await get<Record<string, unknown>[]>(`/fipe/preco/v1/${codigoFipe}`, query);
        if (opts.json) return printJson(data);
        printTable(data, ["codigoFipe", "marca", "modelo", "anoModelo", "combustivel", "valor", "mesReferencia"]);
      } catch (err) {
        handleError(err);
      }
    });

  cmd
    .command("veiculos <tipo> <codigoMarca>")
    .description("Lista veículos por tipo e marca")
    .option("--tabela <tabela>", "Código da tabela de referência")
    .option("--json", "Exibe saída em JSON")
    .action(async (tipo, codigoMarca, opts) => {
      try {
        const query = opts.tabela ? { tabela_referencia: opts.tabela } : undefined;
        const data = await get<Record<string, unknown>[]>(
          `/fipe/veiculos/v1/${tipo}/${codigoMarca}`,
          query,
        );
        if (opts.json) return printJson(data);
        printTable(data, ["modelo"]);
      } catch (err) {
        handleError(err);
      }
    });
}
