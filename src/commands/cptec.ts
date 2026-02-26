import type { Command } from "commander";
import chalk from "chalk";
import { get } from "../api";
import { handleError, printJson, printTable } from "../display";

export function registerCptec(program: Command): void {
  const cmd = program
    .command("cptec")
    .description("Dados meteorológicos e oceânicos (CPTEC/INPE)");

  cmd
    .command("cidades [search]")
    .description("Lista ou busca cidades")
    .option("--json", "Exibe saída em JSON")
    .action(async (search, opts) => {
      try {
        const path = search ? `/cptec/v1/cidade/${encodeURIComponent(search)}` : "/cptec/v1/cidade";
        const data = await get<Record<string, unknown>[]>(path);
        if (opts.json) return printJson(data);
        printTable(data, ["id", "nome", "estado", "pais"]);
      } catch (err) {
        handleError(err);
      }
    });

  cmd
    .command("capitais")
    .description("Condições climáticas atuais nas capitais")
    .option("--json", "Exibe saída em JSON")
    .action(async (opts) => {
      try {
        const data = await get<Record<string, unknown>[]>("/cptec/v1/clima/capital");
        if (opts.json) return printJson(data);
        printTable(data, ["nome", "uf", "temp", "min", "max", "descricao"]);
      } catch (err) {
        handleError(err);
      }
    });

  cmd
    .command("aeroporto <icao>")
    .description("Condições climáticas em um aeroporto pelo código ICAO")
    .option("--json", "Exibe saída em JSON")
    .action(async (icao, opts) => {
      try {
        const data = await get<Record<string, unknown>>(
          `/cptec/v1/clima/aeroporto/${icao.toUpperCase()}`,
        );
        if (opts.json) return printJson(data);
        printKeyValue(data, `Aeroporto ${icao.toUpperCase()}`);
      } catch (err) {
        handleError(err);
      }
    });

  cmd
    .command("previsao <cityCode> [dias]")
    .description("Previsão meteorológica para uma cidade (até 6 dias)")
    .option("--json", "Exibe saída em JSON")
    .action(async (cityCode, dias, opts) => {
      try {
        const path = dias
          ? `/cptec/v1/clima/previsao/${cityCode}/${dias}`
          : `/cptec/v1/clima/previsao/${cityCode}`;
        interface ForecastResponse {
          cidade: string;
          estado: string;
          atualizado_em: string;
          clima: Record<string, unknown>[];
        }
        const data = await get<ForecastResponse>(path);
        if (opts.json) return printJson(data);
        console.log(chalk.bold.blue(`\nPrevisão: ${data.cidade} - ${data.estado} (atualizado: ${data.atualizado_em})`));
        printTable(data.clima, ["data", "condicao_desc", "min", "max", "indice_uv"]);
      } catch (err) {
        handleError(err);
      }
    });

  cmd
    .command("ondas <cityCode> [dias]")
    .description("Previsão oceânica para uma cidade (até 6 dias)")
    .option("--json", "Exibe saída em JSON")
    .action(async (cityCode, dias, opts) => {
      try {
        const path = dias
          ? `/cptec/v1/ondas/${cityCode}/${dias}`
          : `/cptec/v1/ondas/${cityCode}`;
        interface WaveResponse {
          cidade: string;
          estado: string;
          atualizado_em: string;
          ondas: Record<string, unknown>[];
        }
        const data = await get<WaveResponse>(path);
        if (opts.json) return printJson(data);
        console.log(chalk.bold.blue(`\nOndas: ${data.cidade} - ${data.estado} (atualizado: ${data.atualizado_em})`));
        if (Array.isArray(data.ondas)) printTable(data.ondas);
      } catch (err) {
        handleError(err);
      }
    });
}
