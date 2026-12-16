import type { ChartOptions, ChartSeries } from './options.js';

export interface Row {
  key: string;
  label: string;
  values: (number | null)[];
  cells?: string[];
  readings?: string[];
}

export interface ChartContent {
  title: string;
  headingLevel: NonNullable<ChartOptions['headingLevel']>;
  summary: string;
  valueLabel: string;
  number: Intl.NumberFormat;
  date: Intl.DateTimeFormat;
}

export interface ChartModel extends ChartContent {
  rowLabel: string;
  series: ChartSeries[];
  rows: Row[];
  headers: string[];
  extent: [number, number] | null;
  notes?: string[];
}

export function text(value: string, field: string): string {
  if (typeof value !== 'string' || !value.trim()) {
    throw new TypeError(field + ' must be a non-empty string.');
  }
  return value.trim();
}

export function unique(keys: readonly string[], field: string): void {
  if (new Set(keys).size !== keys.length) throw new TypeError(field + ' must be unique.');
}

export function number(value: number, field: string): number {
  if (!Number.isFinite(value)) throw new TypeError(field + ' must be a finite number.');
  return value;
}

export function nullableNumber(value: number | null, field: string): number | null {
  return value === null ? null : number(value, field);
}

export function nonNegative(value: number | null, field: string): number | null {
  if (value !== null && value < 0) throw new RangeError(field + ' requires non-negative values.');
  return value;
}

export function option<T extends string>(value: T, allowed: readonly T[], field: string): T {
  if (!allowed.includes(value)) throw new TypeError('Unsupported ' + field + ' ' + value + '.');
  return value;
}

export function date(value: string): Date {
  if (typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value)) {
    const day = new Date(value + 'T00:00:00Z');
    if (Number.isFinite(+day) && day.toISOString().slice(0, 10) === value) return day;
  }
  throw new TypeError('Dates must be valid ISO calendar dates (YYYY-MM-DD).');
}

export function range(values: Iterable<number | null>): [number, number] | null {
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (value === null) continue;
    min = Math.min(min, value);
    max = Math.max(max, value);
  }
  return min === Infinity ? null : [min, max];
}

export function rowsExtent(rows: readonly Row[]): [number, number] | null {
  return range(rows.flatMap(({ values }) => values));
}

export function valueSeries(content: ChartContent): ChartSeries[] {
  return [{ id: 'value', label: content.valueLabel }];
}

export function readSeries(input: readonly ChartSeries[], max = 6): ChartSeries[] {
  if (input.length < 1 || input.length > max) {
    throw new RangeError('The chart requires between one and ' + max + ' series.');
  }
  const series = input.map(({ id, label, dashed }) => ({
    id: text(id, 'series id'),
    label: text(label, 'series label'),
    dashed,
  }));
  unique(
    series.map(({ id }) => id),
    'Series identifiers'
  );
  unique(
    series.map(({ label }) => label),
    'Series labels'
  );
  return series;
}

export function seriesValues(series: readonly ChartSeries[]) {
  const ids = series.map(({ id }) => id);
  const known = new Set(ids);
  return (values: Readonly<Record<string, number | null>>) => {
    for (const key of Object.keys(values)) {
      if (!known.has(key)) throw new TypeError('Unknown series identifier: ' + key);
    }
    return ids.map((id) => (Object.hasOwn(values, id) ? nullableNumber(values[id], id) : null));
  };
}

export function formatValue(content: ChartContent, value: number | null): string {
  return value === null ? 'Not available' : content.number.format(value);
}

export function percent(content: ChartContent, ratio: number): string {
  return new Intl.NumberFormat(content.number.resolvedOptions().locale, {
    style: 'percent',
    maximumFractionDigits: 1,
  }).format(ratio);
}

export function shareText(
  content: ChartContent,
  value: number | null,
  contribution: number | null
) {
  const amount = formatValue(content, value);
  if (contribution !== null) return amount + ' (' + percent(content, contribution) + ' of total)';
  return value === null ? amount : amount + ' (share unavailable)';
}

export function shares(values: readonly (number | null)[]): (number | null)[] {
  const largest = values.reduce<number>((max, value) => Math.max(max, value ?? 0), 0);
  if (!largest || values.includes(null)) return values.map(() => null);
  const relative = values.map((value) => (value ?? 0) / largest);
  const total = relative.reduce((sum, value) => sum + value, 0);
  return relative.map((value) => value / total);
}

export function chartContent(options: ChartOptions): ChartContent {
  const headingLevel = options.headingLevel ?? 2;
  if (!Number.isInteger(headingLevel) || headingLevel < 2 || headingLevel > 6) {
    throw new RangeError('headingLevel must be an integer from 2 to 6.');
  }
  return {
    title: text(options.title, 'title'),
    headingLevel,
    summary: text(options.summary, 'summary'),
    valueLabel: text(options.valueLabel, 'valueLabel'),
    number: new Intl.NumberFormat(options.locale, { maximumSignificantDigits: 21 }),
    date: new Intl.DateTimeFormat(options.locale, { dateStyle: 'medium', timeZone: 'UTC' }),
  };
}

export function formatAxis(content: ChartContent, value: number) {
  return new Intl.NumberFormat(content.number.resolvedOptions().locale, {
    maximumSignificantDigits: 4,
    notation:
      Math.abs(value) >= 1e9 || (value !== 0 && Math.abs(value) < 0.001)
        ? 'scientific'
        : 'standard',
  }).format(value);
}
