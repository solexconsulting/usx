import {
  nonNegative,
  nullableNumber,
  option,
  range,
  shareText,
  shares,
  text,
  unique,
  valueSeries,
  type ChartContent,
  type ChartModel,
} from '../../data.js';
import type { PartToWholeChartOptions } from '../../options.js';

export interface PartModel extends ChartModel {
  type: 'part-to-whole';
  variant: NonNullable<PartToWholeChartOptions['variant']>;
  shares: (number | null)[];
}

export function partModel(options: PartToWholeChartOptions, content: ChartContent): PartModel {
  if (options.data.length > 6)
    throw new RangeError('Part-to-whole charts support up to six categories.');
  const rowLabel = text(options.categoryLabel, 'categoryLabel');
  const values = options.data.map(({ value }) =>
    nonNegative(nullableNumber(value, 'Value'), 'Part-to-whole charts')
  );
  const ratios = shares(values);
  const rows = options.data.map(({ category }, index) => {
    const label = text(category, 'Category');
    const reading = shareText(content, values[index], ratios[index]);
    return { key: label, label, values: [values[index]], cells: [reading], readings: [reading] };
  });
  unique(
    rows.map(({ key }) => key),
    'Part-to-whole categories'
  );
  const variant = option(
    options.variant ?? 'donut',
    ['pie', 'donut', 'stacked', 'percent', 'waffle'],
    'part-to-whole variant'
  );
  const notes =
    variant === 'waffle'
      ? [
          'The 100 squares use rounded shares. The data table gives the original values and percentages.',
        ]
      : [];
  if (values.length && ratios.every((value) => value === null))
    notes.push('A complete, positive total is needed to show the composition.');
  return {
    ...content,
    type: 'part-to-whole',
    variant,
    rows,
    notes,
    rowLabel,
    series: valueSeries(content),
    shares: ratios,
    headers: [rowLabel, content.valueLabel],
    extent: range(ratios),
  };
}
