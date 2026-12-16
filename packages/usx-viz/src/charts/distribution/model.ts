import { bin, deviation, mean } from 'd3';
import {
  formatAxis,
  number,
  option,
  range,
  readSeries,
  rowsExtent,
  text,
  type Row,
  type ChartContent,
  type ChartModel,
} from '../../data.js';
import type { DistributionChartOptions } from '../../options.js';

export interface DistributionModel extends ChartModel {
  type: 'histogram';
  variant: NonNullable<DistributionChartOptions['variant']>;
  rows: (Row & { x: number; low: number; high: number })[];
  domain: [number, number];
}

function sampleDomain(values: readonly number[]): [number, number] {
  const [min, max] = range(values) ?? [0, 1];
  const padding = min === max ? Math.max(1, Math.abs(min) * 0.05) : 0;
  const low = Math.max(-Number.MAX_VALUE, min - padding);
  const high = Math.min(Number.MAX_VALUE, max + padding);
  if (!Number.isFinite(high - low)) {
    throw new RangeError('The observation range must be finite.');
  }

  return [low, high];
}

function densityEstimate(
  samples: number[][],
  pooled: number[],
  [min, max]: [number, number],
  requestedBandwidth: number | undefined,
  content: ChartContent
) {
  const span = max - min;
  const bandwidth =
    requestedBandwidth ?? (deviation(pooled) || span / 4) * Math.pow(pooled.length, -0.2);
  if (!Number.isFinite(bandwidth) || bandwidth <= 0) {
    throw new RangeError('Density bandwidth must be positive and finite.');
  }

  const normalizer = Math.sqrt(2 * Math.PI) * bandwidth;
  const rows = Array.from({ length: 61 }, (_, index) => {
    const x = min + span * (index / 60);
    const values = samples.map((group) => {
      if (!group.length) return null;

      const average = mean(group, (sample) => {
        const distance = (x - sample) / bandwidth;
        return Math.exp(-0.5 * Math.pow(distance, 2));
      })!;
      return number(average / normalizer, 'Density');
    });

    return { key: String(index), label: formatAxis(content, x), x, low: x, high: x, values };
  });

  return {
    rows,
    notes: ['Gaussian kernel density estimate. Bandwidth ' + formatAxis(content, bandwidth) + '.'],
  };
}

function histogramBins(
  samples: number[][],
  domain: [number, number],
  binCount: number,
  content: ChartContent
) {
  const generator = bin<number, number>().domain(domain).thresholds(binCount);
  const seriesBins = samples.map((group) => generator(group));
  const rows: DistributionModel['rows'] = [];

  for (const [index, bucket] of (seriesBins[0] ?? []).entries()) {
    const low = bucket.x0!;
    const high = bucket.x1!;
    if (!(low < high)) continue;

    rows.push({
      key: String(index),
      label: formatAxis(content, low) + ' to ' + formatAxis(content, high),
      x: low + (high - low) / 2,
      low,
      high,
      values: seriesBins.map((group) => group[index].length),
    });
  }

  const last = rows.at(-1);
  if (last) {
    // D3 can emit a final zero-width bin for an upper-bound observation.
    for (const [index, buckets] of seriesBins.entries()) {
      const upper = buckets.at(-1)!;
      if (domain[0] !== domain[1] && upper.x0 === upper.x1) last.values[index]! += upper.length;
    }

    last.label += ' inclusive';
  }

  return {
    rows,
    notes: [
      'Intervals include their lower bound. The last interval also includes its upper bound.',
    ],
  };
}

export function distributionModel(
  options: DistributionChartOptions,
  content: ChartContent
): DistributionModel {
  const series = readSeries(options.series);
  const samples = options.series.map((group) =>
    group.samples.map((value) => number(value, group.label + ' sample'))
  );
  const pooled = samples.flat();
  const domain = sampleDomain(pooled);
  const variant = option(
    options.variant ?? 'histogram',
    ['histogram', 'frequency', 'density'],
    'distribution variant'
  );
  const rowLabel = text(options.xLabel, 'xLabel');
  const binCount = options.bins ?? 10;
  if (!Number.isInteger(binCount) || binCount < 1 || binCount > 100) {
    throw new RangeError('bins must be an integer from 1 to 100.');
  }

  const { rows, notes } = !pooled.length
    ? { rows: [], notes: [] }
    : variant === 'density'
      ? densityEstimate(samples, pooled, domain, options.bandwidth, content)
      : histogramBins(samples, domain, binCount, content);

  return {
    ...content,
    type: 'histogram',
    variant,
    rows,
    domain,
    notes,
    rowLabel,
    series,
    headers: [rowLabel, ...series.map(({ label }) => label)],
    extent: rowsExtent(rows),
  };
}
