import { arc, pie, select } from 'd3';
import { formatValue, percent } from '../../data.js';
import { svgLayer, type PlotLayers } from '../../rendering/layers.js';
import { seriesFill } from '../../rendering/series.js';
import type { PartModel } from './model.js';

export function waffleCounts(shares: readonly number[]): number[] {
  const quotas = shares.map((value) => value * 100);
  const counts = quotas.map(Math.floor);
  const order = quotas
    .map((quota, index) => ({ index, remainder: quota - counts[index] }))
    .sort((a, b) => b.remainder - a.remainder);
  const missing = 100 - counts.reduce((total, count) => total + count, 0);
  for (const { index } of order.slice(0, missing)) counts[index]++;
  return counts;
}

interface CompositionMarks {
  segments: ReturnType<typeof svgLayer>;
  fills: string[];
  weights: number[];
}

function drawCompositionBar(
  frame: SVGSVGElement,
  model: PartModel,
  chartWidth: number,
  total: number,
  layers: PlotLayers,
  { segments, fills, weights }: CompositionMarks
) {
  let start = 12;
  for (const [index, share] of weights.entries()) {
    const span = share * (chartWidth - 24);
    if (span) {
      segments
        .append('rect')
        .attr('data-viz-row', index)
        .attr('data-viz-series', 0)
        .attr('class', 'usx-viz__column usx-viz__series--' + (index + 1))
        .attr('fill', fills[index])
        .attr('x', start)
        .attr('y', 6)
        .attr('width', span)
        .attr('height', 34);
    }
    start += span;
  }

  const axes = svgLayer(frame, layers, 'axes');
  axes.append('text').attr('class', 'usx-viz__axis').attr('x', 12).attr('y', 58).text('0');
  axes
    .append('text')
    .attr('class', 'usx-viz__axis')
    .attr('x', chartWidth - 12)
    .attr('y', 58)
    .attr('text-anchor', 'end')
    .text(
      model.variant === 'percent'
        ? percent(model, 1)
        : Number.isFinite(total)
          ? formatValue(model, total)
          : 'Total'
    );
}

function drawWaffle(size: number, { segments, fills, weights }: CompositionMarks) {
  const tile = size / 10;
  let position = 0;
  for (const [index, count] of waffleCounts(weights).entries()) {
    for (let cell = 0; cell < count; cell++, position++) {
      segments
        .append('rect')
        .attr('class', 'usx-viz__column usx-viz__series--' + (index + 1))
        .attr('data-viz-row', index)
        .attr('data-viz-series', 0)
        .attr('fill', fills[index])
        .attr('x', (position % 10) * tile + 2)
        .attr('y', Math.floor(position / 10) * tile + 2)
        .attr('width', tile - 4)
        .attr('height', tile - 4);
    }
  }
}

function drawSlices(
  frame: SVGSVGElement,
  model: PartModel,
  size: number,
  total: number,
  layers: PlotLayers,
  { segments, fills, weights }: CompositionMarks
) {
  const slices = pie<number>().sort(null).padAngle(0.013)(weights);
  const radius = size / 2 - 7;
  const shape = arc<(typeof slices)[number]>()
    .innerRadius(model.variant === 'donut' ? radius * 0.57 : 0)
    .outerRadius(radius);
  const center = 'translate(' + size / 2 + ' ' + size / 2 + ')';
  segments.attr('transform', center);
  for (const [index, slice] of slices.entries()) {
    if (!slice.value) continue;
    segments
      .append('path')
      .attr('class', 'usx-viz__column usx-viz__series--' + (index + 1))
      .attr('data-viz-row', index)
      .attr('data-viz-series', 0)
      .attr('d', shape(slice))
      .attr('fill', fills[index]);
  }

  if (model.variant === 'donut') {
    const labels = svgLayer(frame, layers, 'annotations').attr('transform', center);
    const format = new Intl.NumberFormat(model.number.resolvedOptions().locale, {
      notation: 'compact',
      maximumSignificantDigits: 3,
    });
    labels
      .append('text')
      .attr('class', 'usx-viz__metric-number')
      .attr('text-anchor', 'middle')
      .attr('y', -2)
      .text(Number.isFinite(total) && total < 1e15 ? format.format(total) : '');
    labels
      .append('text')
      .attr('class', 'usx-viz__axis')
      .attr('text-anchor', 'middle')
      .attr('y', 19)
      .text('Total');
  }
}

export function renderPart(
  plot: HTMLElement,
  model: PartModel,
  width: number,
  id: string,
  layers: PlotLayers
) {
  if (!model.extent) return;
  const weights = model.shares.map((value) => value ?? 0);
  const horizontal = model.variant === 'stacked' || model.variant === 'percent';
  const size = Math.min(Math.max(180, width), 340);
  const chartWidth = horizontal ? Math.max(238, width) : size;
  const height = horizontal ? 68 : size;
  const svg = select(plot)
    .append('svg')
    .attr(
      'class',
      'usx-viz__chart-svg usx-viz__composition display-block maxw-full height-auto margin-x-auto'
    )
    .attr('viewBox', '0 0 ' + chartWidth + ' ' + height)
    .attr('width', chartWidth)
    .attr('height', height);
  const frame = svg.node()!;
  const fills = layers.has('marks') ? weights.map((_, index) => seriesFill(frame, index, id)) : [];
  const segments = svgLayer(frame, layers, 'marks');
  const total = model.rows.reduce((sum, row) => sum + (row.values[0] ?? 0), 0);

  const marks = { segments, fills, weights };

  if (horizontal) {
    drawCompositionBar(frame, model, chartWidth, total, layers, marks);
  } else if (model.variant === 'waffle') {
    drawWaffle(size, marks);
  } else {
    drawSlices(frame, model, size, total, layers, marks);
  }
}
