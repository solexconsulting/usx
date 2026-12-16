import { stack, stackOffsetDiverging } from 'd3';
import {
  nonNegative,
  rowsExtent,
  shareText,
  shares,
  type ChartContent,
  type Row,
} from '../data.js';

export type Segment = [number, number] | null;

export function stackRows(
  rows: Row[],
  mode: 'stacked' | 'percent' | 'diverging',
  content: ChartContent
) {
  const plotted = rows.map((row) => {
    if (mode === 'stacked') row.values.forEach((value) => nonNegative(value, 'Stacked charts'));
    if (mode !== 'percent') return row.values;
    row.values.forEach((value) => nonNegative(value, '100% stacked charts'));
    const contribution = shares(row.values);
    row.cells = row.values.map((value, index) => shareText(content, value, contribution[index]));
    row.readings = row.cells;
    return contribution.map((value) => (value === null ? null : value * 100));
  });
  const keys = Array.from({ length: rows[0]?.values.length ?? 0 }, (_, index) => index);
  const layers = stack<(number | null)[], number>()
    .keys(keys)
    .value((row, key) => row[key] ?? 0)
    .offset(stackOffsetDiverging)(plotted);
  const segments = plotted.map((row, index) =>
    row.map((value, layer): Segment => {
      if (value === null) return null;
      const [start, end] = layers[layer][index];
      if (!Number.isFinite(start) || !Number.isFinite(end))
        throw new RangeError('The sum of a chart stack must be finite.');
      return [start, end];
    })
  );
  const domain = rowsExtent(
    segments.map((row) => ({
      key: '',
      label: '',
      values: row.flatMap((segment) => segment ?? []),
    }))
  );
  return {
    segments,
    extent: mode === 'percent' && domain ? ([0, 100] as [number, number]) : domain,
  };
}
