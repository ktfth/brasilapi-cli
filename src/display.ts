import chalk from "chalk";
import { ApiError } from "./api";

export function handleError(err: unknown): never {
  if (err instanceof ApiError) {
    console.error(chalk.red(`✗ Erro ${err.status}: ${err.message}`));
    if (process.env.DEBUG) {
      console.error(chalk.gray(JSON.stringify(err.body, null, 2)));
    }
  } else if (err instanceof Error) {
    console.error(chalk.red(`✗ ${err.message}`));
  } else {
    console.error(chalk.red("Erro desconhecido"));
  }
  process.exit(1);
}

export function printJson(data: unknown): void {
  console.log(JSON.stringify(data, null, 2));
}

const cellStr = (v: unknown): string =>
  v === null || v === undefined ? "" : typeof v === "object" ? JSON.stringify(v) : String(v);

const truncate = (s: string, max: number): string =>
  s.length > max ? s.slice(0, max - 1) + "…" : s;

export function printTable(
  rows: Record<string, unknown>[],
  keys?: string[],
  maxColWidth = 50,
): void {
  if (!rows || rows.length === 0) {
    console.log(chalk.yellow("Nenhum resultado encontrado."));
    return;
  }

  const cols = keys ?? Object.keys(rows[0]);
  const widths = cols.map((k) =>
    Math.min(maxColWidth, Math.max(k.length, ...rows.map((r) => cellStr(r[k]).length))),
  );

  const header = cols.map((k, i) => chalk.bold.cyan(k.padEnd(widths[i]))).join("  ");
  const separator = widths.map((w) => "─".repeat(w)).join("  ");

  console.log(header);
  console.log(chalk.gray(separator));

  for (const row of rows) {
    const line = cols
      .map((k, i) => truncate(cellStr(row[k]), widths[i]).padEnd(widths[i]))
      .join("  ");
    console.log(line);
  }
}

export function printKeyValue(obj: Record<string, unknown>, title?: string): void {
  if (title) console.log(chalk.bold.blue(`\n${title}`));
  const maxKey = Math.max(...Object.keys(obj).map((k) => k.length));
  for (const [k, v] of Object.entries(obj)) {
    const val =
      v === null || v === undefined
        ? chalk.gray("—")
        : typeof v === "object"
          ? JSON.stringify(v)
          : String(v);
    console.log(`  ${chalk.cyan(k.padEnd(maxKey))}  ${val}`);
  }
}

export function success(msg: string): void {
  console.log(chalk.green(`✓ ${msg}`));
}
