import { mean } from 'd3';
import {
  formatAxis,
  formatValue,
  nonNegative,
  number,
  option,
  range,
  readSeries,
  rowsExtent,
  text,
  unique,
  valueSeries,
  type Row,
  type ChartContent,
  type ChartModel,
} from '../../data.js';
import type { ChartSeries, ScatterChartOptions } from '../../options.js';

export interface ScatterModel extends ChartModel {
  type: 'scatter';
  variant: NonNullable<ScatterChartOptions['variant']>;
  rows: (Row & { x: number; y: number; size: number; group: number })[];
  groups: ChartSeries[];
  xLabel: string;
  domain: [number, number] | null;
  trend: { start: [number, number]; end: [number, number] } | null;
}

function linearFit(rows: ScatterModel['rows'], domain: [number, number]) {
  if (rows.length < 2 || domain[0] === domain[1]) return null;
  const xMagnitude = Math.max(Math.abs(domain[0]), Math.abs(domain[1])) || 1;
  const yMagnitude = rows.reduce((largest, row) => Math.max(largest, Math.abs(row.y)), 0) || 1;
  const avgX = mean(rows, (row) => row.x / xMagnitude)!;
  const avgY = mean(rows, (row) => row.y / yMagnitude)!;
  const cross = rows.reduce(
    (sum, row) => sum + (row.x / xMagnitude - avgX) * (row.y / yMagnitude - avgY),
    0
  );
  const square = rows.reduce((sum, row) => sum + Math.pow(row.x / xMagnitude - avgX, 2), 0);
  if (!square) return null;
  const fitted = (x: number) => (avgY + (cross / square) * (x / xMagnitude - avgX)) * yMagnitude;
  const start = fitted(domain[0]);
  const end = fitted(domain[1]);
  return Number.isFinite(start) && Number.isFinite(end)
    ? { start: [domain[0], start] as [number, number], end: [domain[1], end] as [number, number] }
    : null;
}

export function scatterModel(options: ScatterChartOptions, content: ChartContent): ScatterModel {
  const rowLabel = 'Observation';
  const xLabel = text(options.xLabel, 'xLabel');
  const variant = option(options.variant ?? 'scatter', ['scatter', 'bubble'], 'scatter variant');
  const groups = options.series ? readSeries(options.series) : [];
  const sizeLabel =
    variant === 'bubble' ? text(options.sizeLabel ?? 'Size', 'Size label') : undefined;
  const rows = options.data.map((point) => {
    const key = text(point.id, 'Observation id');
    const label = text(point.label, 'Observation label');
    const x = number(point.x, xLabel);
    const y = number(point.y, content.valueLabel);
    const size = sizeLabel ? nonNegative(number(point.size!, sizeLabel), sizeLabel)! : 0;
    const group =
      point.series === undefined ? 0 : groups.findIndex(({ id }) => id === point.series);
    if (group < 0) throw new TypeError('Unknown scatter series ' + point.series + '.');
    const xText = formatValue(content, x);
    const yText = formatValue(content, y);
    const sizeText = formatValue(content, size);
    const groupText = groups[group]?.label;
    const reading = [
      groupText,
      xLabel + ' ' + xText,
      content.valueLabel + ' ' + yText,
      sizeLabel && sizeLabel + ' ' + sizeText,
    ]
      .filter(Boolean)
      .join('. ');
    const cells = [
      xText,
      yText,
      ...(sizeLabel ? [sizeText] : []),
      ...(groupText ? [groupText] : []),
    ];
    return { key, label, x, y, size, group, values: [y], cells, readings: [reading] };
  });
  unique(
    rows.map(({ key }) => key),
    'Observation identifiers'
  );
  const domain = range(rows.map(({ x }) => x));
  const trend = options.trendLine && domain ? linearFit(rows, domain) : null;
  const notes = trend
    ? [
        'Least-squares trend line from ' +
          xLabel +
          ' ' +
          formatAxis(content, trend.start[0]) +
          ', ' +
          content.valueLabel +
          ' ' +
          formatAxis(content, trend.start[1]) +
          ' to ' +
          xLabel +
          ' ' +
          formatAxis(content, trend.end[0]) +
          ', ' +
          content.valueLabel +
          ' ' +
          formatAxis(content, trend.end[1]) +
          '.',
      ]
    : [];
  return {
    ...content,
    type: 'scatter',
    variant,
    rowLabel,
    rows,
    groups,
    domain,
    trend,
    notes,
    xLabel,
    series: valueSeries(content),
    extent: rowsExtent(rows),
    headers: [
      rowLabel,
      xLabel,
      content.valueLabel,
      ...(sizeLabel ? [sizeLabel] : []),
      ...(groups.length ? ['Series'] : []),
    ],
  };
}
