import { readFile } from 'node:fs/promises';
import { parse } from 'csv-parse/sync';

export type CsvRecord = Record<string, string>;

export async function loadCsvRecords(filePath: string): Promise<CsvRecord[]> {
  const contents = await readFile(filePath, 'utf8');
  return parse<CsvRecord>(contents, {
    bom: true,
    columns: true,
    skip_empty_lines: true,
  });
}
