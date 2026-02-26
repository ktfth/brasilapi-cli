import type { Command } from "commander";
import { get } from "../api";
import { handleError, printJson, printTable } from "../display";

export function registerPix(program: Command): void {
  program
    .command("pix")
    .description("Participantes do PIX")
    .option("--json", "Exibe saída em JSON")
    .action(async (opts) => {
      try {
        const data = await get<Record<string, unknown>[]>("/pix/v1/participants");
        if (opts.json) return printJson(data);
        printTable(data, ["ispb", "nome", "nome_reduzido", "modalidade_participacao"]);
      } catch (err) {
        handleError(err);
      }
    });
}
