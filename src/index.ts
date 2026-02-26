#!/usr/bin/env bun
import { Command } from "commander";
import { registerBanks } from "./commands/banks";
import { registerCambio } from "./commands/cambio";
import { registerCep } from "./commands/cep";
import { registerCnpj } from "./commands/cnpj";
import { registerCorretoras } from "./commands/corretoras";
import { registerCptec } from "./commands/cptec";
import { registerDdd } from "./commands/ddd";
import { registerFeriados } from "./commands/feriados";
import { registerFipe } from "./commands/fipe";
import { registerIbge } from "./commands/ibge";
import { registerIsbn } from "./commands/isbn";
import { registerNcm } from "./commands/ncm";
import { registerPix } from "./commands/pix";
import { registerRegistro } from "./commands/registro";
import { registerTaxas } from "./commands/taxas";

const program = new Command();

program
  .name("brasilapi")
  .description(
    [
      "CLI para a BrasilAPI — acesso rápido a dados públicos brasileiros",
      "",
      "  Categorias disponíveis:",
      "    banks       · Bancos brasileiros",
      "    cambio      · Câmbio do Real",
      "    cep         · Consulta de CEPs",
      "    cnpj        · Dados empresariais",
      "    corretoras  · Corretoras na CVM",
      "    cptec       · Clima e previsão do tempo",
      "    ddd         · Código de área telefônica",
      "    feriados    · Feriados nacionais",
      "    fipe        · Tabela FIPE de veículos",
      "    ibge        · Estados e municípios",
      "    isbn        · Dados de livros",
      "    ncm         · Nomenclatura de produtos",
      "    pix         · Participantes do PIX",
      "    registro    · Domínios .br",
      "    taxas       · Taxas de juros e índices",
    ].join("\n"),
  )
  .version("1.0.0")
  .addHelpText(
    "after",
    "\nExemplos:\n  $ brasilapi cep 01310-100\n  $ brasilapi banks get 341\n  $ brasilapi taxas list\n  $ brasilapi feriados 2024\n  $ brasilapi cnpj 00.000.000/0001-91",
  );

registerBanks(program);
registerCambio(program);
registerCep(program);
registerCnpj(program);
registerCorretoras(program);
registerCptec(program);
registerDdd(program);
registerFeriados(program);
registerFipe(program);
registerIbge(program);
registerIsbn(program);
registerNcm(program);
registerPix(program);
registerRegistro(program);
registerTaxas(program);

program.parse(process.argv);
