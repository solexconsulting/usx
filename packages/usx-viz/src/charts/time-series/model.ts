import {
  date,
  formatValue,
  number,
  option,
  readSeries,
  rowsExtent,
  seriesValues,
  text,
  unique,
  type ChartContent,
  type ChartModel,
  type Row,
} from '../../data.js';
import type { AreaChartOptions, LineChartOptions } from '../../options.js';
import { stackRows, type Segment } from '../stack.js';

export interface TimeRow extends Row {
  date: Date;
  bands: Segment[];
}

export interface TimeSeriesModel extends ChartModel {
  type: 'line' | 'area';
  mode: NonNullable<AreaChartOptions['mode']>;
  rows: TimeRow[];
  tickDate: Intl.DateTimeFormat;
  markers: boolean;
  references: { label: string; value: number }[];
  segments?: Segment[][];
}

export function timeModel(
  options: LineChartOptions | AreaChartOptions,
  content: ChartContent
): TimeSeriesModel {
  const series = readSeries(options.series);
  const read = seriesValues(series);
  const ids = new Set(series.map(({ id }) => id));
  const rowLabel = text(options.dateLabel, 'dateLabel');
  const tickDate =
    options.dateFormat === 'month'
      ? new Intl.DateTimeFormat(options.locale, { month: 'short', timeZone: 'UTC' })
      : content.date;
  const rows: TimeRow[] = options.data
    .map((row) => {
      const day = date(row.date);
      for (const key of Object.keys(row.bands ?? {})) {
        if (!ids.has(key)) throw new TypeError('Unknown series identifier: ' + key);
      }
      return {
        key: row.date,
        date: day,
        label: tickDate.format(day),
        values: read(row.values),
        bands: series.map<Segment>(({ id }) => {
          const band = row.bands?.[id];
          if (band == null) return null;
          const low = number(band[0], 'Interval lower bound');
          const high = number(band[1], 'Interval upper bound');
          if (low > high) throw new RangeError('Interval bounds must be in ascending order.');
          return [low, high];
        }),
      };
    })
    .sort((a, b) => +a.date - +b.date);
  unique(
    rows.map(({ key }) => key),
    'Line chart dates'
  );
  if (tickDate !== content.date && new Set(rows.map(({ label }) => label)).size < rows.length) {
    for (const row of rows) row.label = content.date.format(row.date);
  }
  const references =
    options.type === 'line'
      ? (options.referenceLines ?? []).map(({ label, value }) => ({
          label: text(label, 'Reference line label'),
          value: number(value, 'Reference line value'),
        }))
      : [];
  const notes = references.map(
    ({ label, value }) => label + ' ' + formatValue(content, value) + '.'
  );
  const mode =
    options.type === 'area'
      ? option(options.mode ?? 'overlap', ['overlap', 'stacked', 'percent'], 'area mode')
      : 'overlap';
  const stacked = mode === 'overlap' ? undefined : stackRows(rows, mode, content);
  const hasBands = rows.some((row) => row.bands.some((band) => band !== null));
  if (hasBands && options.type === 'area')
    throw new TypeError('Interval bands belong to line charts.');
  if (hasBands) notes.push('Shading shows the supplied interval bounds.');
  for (const row of rows) {
    if (!row.bands.some((band) => band !== null)) continue;
    row.cells = row.values.map((value, index) => {
      const band = row.bands[index];
      const reading = formatValue(content, value);
      return band
        ? reading +
            ' (interval ' +
            formatValue(content, band[0]) +
            ' to ' +
            formatValue(content, band[1]) +
            ')'
        : reading;
    });
    row.readings = row.cells;
  }
  if (mode === 'percent') notes.push('Shares use the total for each complete date.');
  const extent = rowsExtent(
    rows.map((row) => ({
      ...row,
      values: [...row.values, ...row.bands.flatMap((band) => band ?? [])],
    }))
  );
  return {
    ...content,
    tickDate,
    type: options.type,
    mode,
    rowLabel,
    series,
    rows,
    notes,
    references,
    headers: [rowLabel, ...series.map(({ label }) => label)],
    markers: options.markers ?? options.type === 'line',
    extent: extent && [
      Math.min(extent[0], ...references.map(({ value }) => value)),
      Math.max(extent[1], ...references.map(({ value }) => value)),
    ],
    ...stacked,
  };
}
