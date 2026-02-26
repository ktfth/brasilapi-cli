import type { Command } from "commander";
import { get } from "../api";
import { handleError, printJson, printTable, printKeyValue } from "../display";

export function registerIbge(program: Command): void {
  const cmd = program.command("ibge").description("Informações do IBGE");

  cmd
    .command("estados")
    .description("Lista todos os estados do Brasil")
    .option("--json", "Exibe saída em JSON")
    .action(async (opts) => {
      try {
        const data = await get<Record<string, unknown>[]>("/ibge/uf/v1");
        if (opts.json) return printJson(data);
        const flat = data.map((e) => ({
          id: e.id,
          sigla: e.sigla,
          nome: e.nome,
          regiao:
            e.regiao && typeof e.regiao === "object"
              ? (e.regiao as Record<string, unknown>).nome ?? JSON.stringify(e.regiao)
              : e.regiao,
        }));
        printTable(flat as Record<string, unknown>[], ["id", "sigla", "nome", "regiao"]);
      } catch (err) {
        handleError(err);
      }
    });

  cmd
    .command("estado <siglaOuCodigo>")
    .description("Busca informações de um estado pela sigla ou código")
    .option("--json", "Exibe saída em JSON")
    .action(async (siglaOuCodigo, opts) => {
      try {
        const data = await get<Record<string, unknown>>(`/ibge/uf/v1/${siglaOuCodigo}`);
        if (opts.json) return printJson(data);
        printKeyValue(data, `Estado ${siglaOuCodigo.toUpperCase()}`);
      } catch (err) {
        handleError(err);
      }
    });

  cmd
    .command("municipios <uf>")
    .description("Lista municípios de uma unidade federativa")
    .option("--providers <providers>", "Provedores (ex: dados-abertos-br,gov,wikipedia)")
    .option("--json", "Exibe saída em JSON")
    .action(async (uf, opts) => {
      try {
        const query = opts.providers ? { providers: opts.providers } : undefined;
        const data = await get<Record<string, unknown>[]>(
          `/ibge/municipios/v1/${uf.toUpperCase()}`,
          query,
        );
        if (opts.json) return printJson(data);
        printTable(data, ["codigo_ibge", "nome"]);
      } catch (err) {
        handleError(err);
      }
    });
}
