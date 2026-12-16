import { utcDay, utcMonday } from 'd3';
import {
  date,
  nullableNumber,
  option,
  readSeries,
  rowsExtent,
  seriesValues,
  text,
  unique,
  valueSeries,
  type Row,
  type ChartContent,
  type ChartModel,
} from '../../data.js';
import type { HeatmapChartOptions } from '../../options.js';

export interface HeatmapModel extends ChartModel {
  type: 'heatmap';
  variant: 'matrix' | 'grid' | 'annotated' | 'calendar';
  rows: (Row & { day?: Date })[];
}

export function heatmapModel(options: HeatmapChartOptions, content: ChartContent): HeatmapModel {
  if (options.variant === 'calendar') {
    const observations = options.data
      .map((row) => ({
        date: date(row.date),
        value: nullableNumber(row.value, 'Calendar value'),
      }))
      .sort((a, b) => +a.date - +b.date);
    unique(
      observations.map((row) => String(+row.date)),
      'Calendar dates'
    );
    const readings = new Map(observations.map((row) => [+row.date, row.value]));
    const rows = observations.length
      ? utcDay
          .range(observations[0].date, utcDay.offset(observations[observations.length - 1].date, 1))
          .map((day) => ({
            key: day.toISOString(),
            label: content.date.format(day),
            day,
            values: [readings.get(+day) ?? null],
          }))
      : [];
    return {
      ...content,
      type: 'heatmap',
      variant: 'calendar',
      rowLabel: 'Date',
      rows,
      series: valueSeries(content),
      headers: ['Date', content.valueLabel],
      extent: rowsExtent(rows),
      notes: ['Calendar columns start on Monday. Dates without a reading are unavailable.'],
    };
  }
  const variant = option(
    options.variant ?? 'matrix',
    ['matrix', 'grid', 'annotated'],
    'heatmap variant'
  );
  const series = readSeries(options.series, 52);
  const rowLabel = text(options.categoryLabel, 'categoryLabel');
  const read = seriesValues(series);
  const rows = options.data.map(({ category, values }) => {
    const label = text(category, 'Category');
    return { key: label, label, values: read(values) };
  });
  unique(
    rows.map(({ key }) => key),
    'Heatmap categories'
  );
  return {
    ...content,
    type: 'heatmap',
    variant,
    rowLabel,
    rows,
    series,
    headers: [rowLabel, ...series.map(({ label }) => label)],
    extent: rowsExtent(rows),
  };
}

export function calendarPosition(day: Date, start: Date) {
  return [utcMonday.count(start, day), (day.getUTCDay() + 6) % 7];
}
