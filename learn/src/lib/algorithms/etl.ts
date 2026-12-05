export interface RawRow { order_id: string; city: string; amount: string }
export type Order = [id: number, city: string, amount: number];
export type RowState = 'waiting' | 'active' | 'kept' | 'merged' | 'rejected';
export type Reason = 'missing city' | 'invalid amount';
export type Action = 'start' | 'extract' | 'clean' | 'reject' | 'keep' | 'merge' | 'load' | 'reload' | 'done';

export interface EtlStep {
  action: Action;
  /** 1-based line in the lesson's Python code */
  line: number;
  extracted: boolean;
  states: RowState[];
  clean: Order[];
  rejected: { row: RawRow; reason: Reason }[];
  table: Order[];
  merged: number;
  runs: number;
  /** order being processed */
  id: number | null;
  reason: Reason | null;
}

/** Reads the CSV text assigned to RAW in the lesson's code. */
export function readRaw(code: string): RawRow[] {
  const csv = code.match(/RAW = """([\s\S]*?)"""/)![1].trim();
  return csv.split('\n').slice(1).map((line) => {
    const [order_id, city, amount] = line.split(',');
    return { order_id, city, amount };
  });
}

const title = (text: string) => text.toLowerCase().replace(/\b[a-z]/g, (letter) => letter.toUpperCase());

/** Mimics extract, transform and load from content/03-etl.md, running load twice. */
export function etlSteps(code: string): EtlStep[] {
  const rows = readRaw(code);
  const lines = code.split('\n');
  const lineOf = (text: string) => lines.findIndex((line) => line.includes(text)) + 1;
  const states: RowState[] = rows.map(() => 'waiting');
  const clean = new Map<number, Order>();
  const rejected: EtlStep['rejected'] = [];
  const table = new Map<number, Order>();
  const steps: EtlStep[] = [];
  let extracted = false;
  let merged = 0;
  let runs = 0;

  const record = (action: Action, line: number, id: number | null = null, reason: Reason | null = null) =>
    steps.push({
      action, line, id, reason, extracted, merged, runs,
      states: [...states], clean: [...clean.values()], rejected: [...rejected], table: [...table.values()],
    });

  record('start', lineOf('RAW ='));
  extracted = true;
  record('extract', lineOf('return list(csv.DictReader'));

  rows.forEach((row, i) => {
    const id = Number(row.order_id);
    states[i] = 'active';
    record('clean', lineOf('city = row['), id);
    const city = title(row.city.trim());
    const amount = row.amount.trim() === '' ? NaN : Number(row.amount);
    const reason: Reason | null = !city ? 'missing city' : Number.isNaN(amount) ? 'invalid amount' : null;
    if (reason) {
      states[i] = 'rejected';
      rejected.push({ row, reason });
      record('reject', lineOf(`"${reason}"`), id, reason);
      return;
    }
    const duplicate = clean.has(id);
    states[i] = duplicate ? 'merged' : 'kept';
    if (duplicate) merged++;
    clean.set(id, [id, city, amount]);
    record(duplicate ? 'merge' : 'keep', lineOf('clean[order_id] ='), id);
  });

  for (const action of ['load', 'reload'] as const) {
    runs++;
    for (const order of clean.values()) {
      table.set(order[0], order); // INSERT OR REPLACE on the primary key
      record(action, lineOf('conn.executemany'), order[0]);
    }
  }
  record('done', lineOf('conn.executemany'));
  return steps;
}
