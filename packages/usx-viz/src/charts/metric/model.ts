import {
  date,
  formatValue,
  nullableNumber,
  number,
  option,
  percent,
  rowsExtent,
  text,
  unique,
  valueSeries,
  type ChartContent,
  type ChartModel,
} from '../../data.js';
import type { MetricChartOptions } from '../../options.js';

export interface MetricModel extends ChartModel {
  type: 'metric';
  variant: NonNullable<MetricChartOptions['variant']>;
  currentValue: number | null;
  target?: number;
  domain: [number, number];
  status?: string;
  ranges: { label: string; to: number }[];
  history: { date: Date; value: number | null }[];
}

export function metricModel(options: MetricChartOptions, content: ChartContent): MetricModel {
  const variant = option(
    options.variant ?? 'kpi',
    ['kpi', 'progress', 'bullet', 'gauge', 'sparkline'],
    'metric variant'
  );
  const currentValue = nullableNumber(options.value, 'Metric value');
  const target = options.target === undefined ? undefined : number(options.target, 'Target');
  const ranges = (options.ranges ?? []).map(({ label, to }) => ({
    label: text(label, 'Range label'),
    to: number(to, 'Range upper bound'),
  }));
  const min = number(options.min ?? Math.min(0, currentValue ?? 0, target ?? 0), 'Minimum');
  const max = number(
    options.max ?? Math.max(1, currentValue ?? 0, target ?? 0, ranges.at(-1)?.to ?? 0),
    'Maximum'
  );
  if (!(min < max) || !Number.isFinite(max - min))
    throw new RangeError('Metric bounds must form a finite, increasing range.');
  if (ranges.some(({ to }, index) => to <= (index ? ranges[index - 1].to : min) || to > max)) {
    throw new RangeError('Metric ranges must increase within the chart bounds.');
  }
  const status = options.status === undefined ? undefined : text(options.status, 'Status');
  const history = (options.history ?? [])
    .map((row) => ({
      date: date(row.date),
      value: nullableNumber(row.value, 'History value'),
    }))
    .sort((a, b) => +a.date - +b.date);
  unique(
    history.map((row) => String(+row.date)),
    'Metric dates'
  );
  const rows = [{ key: 'current', label: 'Current', values: [currentValue] }];
  if (target !== undefined) rows.push({ key: 'target', label: 'Target', values: [target] });
  rows.push(
    ...history.map((row) => ({
      key: row.date.toISOString(),
      label: content.date.format(row.date),
      values: [row.value],
    }))
  );
  const notes = status ? [status] : [];
  if (target !== undefined && currentValue !== null && target > min) {
    notes.push(percent(content, (currentValue - min) / (target - min)) + ' of target.');
  }
  for (const [index, band] of ranges.entries()) {
    notes.push(
      band.label +
        ' ' +
        formatValue(content, index ? ranges[index - 1].to : min) +
        ' to ' +
        formatValue(content, band.to) +
        '.'
    );
  }
  return {
    ...content,
    type: 'metric',
    variant,
    currentValue,
    target,
    domain: [min, max],
    status,
    ranges,
    history,
    rowLabel: 'Reading',
    rows,
    series: valueSeries(content),
    notes,
    headers: ['Reading', content.valueLabel],
    extent: rowsExtent(rows),
  };
}
