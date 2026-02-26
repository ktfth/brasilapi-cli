import type { Command } from "commander";
import chalk from "chalk";
import { get } from "../api";
import { handleError, printJson, printTable } from "../display";

export function registerCambio(program: Command): void {
  const cmd = program.command("cambio").description("Taxas de câmbio do Real");

  cmd
    .command("moedas")
    .description("Lista todas as moedas disponíveis")
    .option("--json", "Exibe saída em JSON")
    .action(async (opts) => {
      try {
        const data = await get<Record<string, unknown>[]>("/cambio/v1/moedas");
        if (opts.json) return printJson(data);
        printTable(data);
      } catch (err) {
        handleError(err);
      }
    });

  cmd
    .command("cotacao <moeda> <data>")
    .description("Câmbio do Real em relação a uma moeda numa data (YYYY-MM-DD)")
    .option("--json", "Exibe saída em JSON")
    .action(async (moeda, data, opts) => {
      try {
        const result = await get<{ moeda: string; data: string; cotacoes: Record<string, unknown>[] }>(
          `/cambio/v1/cotacao/${moeda.toUpperCase()}/${data}`,
        );
        if (opts.json) return printJson(result);
        console.log(chalk.bold.blue(`\nCâmbio ${result.moeda} em ${result.data}`));
        printTable(result.cotacoes, [
          "tipo_boletim",
          "cotacao_compra",
          "cotacao_venda",
          "data_hora_cotacao",
        ]);
      } catch (err) {
        handleError(err);
      }
    });
}
