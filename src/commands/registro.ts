import type { Command } from "commander";
import { get } from "../api";
import { handleError, printJson, printKeyValue } from "../display";

export function registerRegistro(program: Command): void {
  program
    .command("registro <dominio>")
    .description("Verifica status de um domínio .br no Registro.br")
    .option("--json", "Exibe saída em JSON")
    .action(async (dominio, opts) => {
      try {
        const data = await get<Record<string, unknown>>(`/registrobr/v1/${dominio}`);
        if (opts.json) return printJson(data);
        printKeyValue(data, `Domínio ${dominio}`);
      } catch (err) {
        handleError(err);
      }
    });
}
