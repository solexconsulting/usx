import {
  nullableNumber,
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
import type { BarChartOptions, DotChartOptions, GroupedBarChartOptions } from '../../options.js';
import { stackRows, type Segment } from '../stack.js';

export interface CategoryRow extends Row {
  tickLabel: string;
}

export interface BarModel extends ChartModel {
  type: 'bar';
  rows: (CategoryRow & { values: [number | null] })[];
  orientation: NonNullable<BarChartOptions['orientation']>;
}

export interface GroupedBarModel extends ChartModel {
  type: 'grouped-bar';
  rows: CategoryRow[];
  orientation: NonNullable<GroupedBarChartOptions['orientation']>;
  mode: NonNullable<GroupedBarChartOptions['mode']>;
  segments?: Segment[][];
}

export interface DotModel extends ChartModel {
  type: 'dot';
  rows: CategoryRow[];
  variant: NonNullable<DotChartOptions['variant']>;
}

function categoryRow(category: string, tickLabel = category) {
  const label = text(category, 'category');
  return { key: label, label, tickLabel: text(tickLabel, 'tickLabel') };
}

export function barModel(options: BarChartOptions, content: ChartContent): BarModel {
  const rows = options.data.map(({ category, tickLabel, value }) => ({
    ...categoryRow(category, tickLabel),
    values: [nullableNumber(value, category)] as [number | null],
  }));
  unique(
    rows.map(({ key }) => key),
    'Bar categories'
  );
  const rowLabel = text(options.categoryLabel, 'categoryLabel');
  return {
    ...content,
    type: 'bar',
    rowLabel,
    rows,
    orientation: option(
      options.orientation ?? 'horizontal',
      ['horizontal', 'vertical'],
      'orientation'
    ),
    series: [{ id: 'value', label: content.valueLabel }],
    headers: [rowLabel, content.valueLabel],
    extent: rowsExtent(rows),
  };
}

export function categoryModel(
  options: GroupedBarChartOptions | DotChartOptions,
  content: ChartContent
): GroupedBarModel | DotModel {
  const series = readSeries(options.series);
  const read = seriesValues(series);
  const rowLabel = text(options.categoryLabel, 'categoryLabel');
  const rows = options.data.map(({ category, tickLabel, values }) => ({
    ...categoryRow(category, tickLabel),
    values: read(values),
  }));
  unique(
    rows.map(({ key }) => key),
    'Chart categories'
  );
  const base = {
    ...content,
    rowLabel,
    series,
    rows,
    headers: [rowLabel, ...series.map(({ label }) => label)],
    extent: rowsExtent(rows),
  };
  if (options.type === 'dot') {
    const variant = option(
      options.variant ?? 'dot',
      ['dot', 'lollipop', 'connected', 'dumbbell'],
      'dot variant'
    );
    if (variant === 'dumbbell' && series.length !== 2)
      throw new RangeError('A dumbbell chart requires two series.');
    return { ...base, type: 'dot', variant };
  }
  const mode = option(
    options.mode ?? 'grouped',
    ['grouped', 'stacked', 'percent', 'diverging'],
    'bar mode'
  );
  return {
    ...base,
    ...(mode === 'grouped' ? {} : stackRows(rows, mode, content)),
    type: 'grouped-bar',
    mode,
    orientation: option(
      options.orientation ?? 'vertical',
      ['horizontal', 'vertical'],
      'orientation'
    ),
    notes: mode === 'percent' ? ['Shares use the total for each complete category.'] : [],
  };
}
