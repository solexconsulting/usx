import { line, symbol } from 'd3';

import { svgLayer, type PlotLayers } from '../../rendering/layers.js';
import { drawCartesianAxes } from '../../rendering/cartesian.js';
import { pointSymbols, seriesDashPattern, seriesFill } from '../../rendering/series.js';
import type { DistributionModel } from './model.js';

type DistributionLayer = ReturnType<typeof svgLayer>;
type DistributionAxes = ReturnType<typeof drawCartesianAxes>;

function drawHistogramSeries(
  series: DistributionLayer,
  model: DistributionModel,
  index: number,
  { frame, x, y, bottom }: DistributionAxes,
  chartId: string
) {
  const fill = seriesFill(frame, index, chartId);
  for (const [row, bin] of model.rows.entries()) {
    const value = bin.values[index];
    if (value === null) continue;
    const height = bottom - y(value);
    const bandwidth = (x(bin.high) - x(bin.low)) / model.series.length;
    series
      .append('rect')
      .attr('class', 'usx-viz__column')
      .attr('data-viz-row', row)
      .attr('data-viz-series', index)
      .attr('x', x(bin.low) + bandwidth * index + 0.25)
      .attr('y', height ? y(value) : bottom - 1)
      .attr('width', Math.max(0, bandwidth - 0.5))
      .attr('height', height || 1)
      .attr('fill', fill);
  }
}

function drawDistributionCurve(
  series: DistributionLayer,
  model: DistributionModel,
  index: number,
  { x, y }: DistributionAxes
) {
  const isDensity = model.variant === 'density';
  const markerArea = isDensity ? 8 : 25;
  const points = model.rows.map((row, rowIndex) => ({
    x: row.x,
    value: row.values[index],
    rowIndex,
  }));
  series
    .append('path')
    .attr('class', 'usx-viz__line')
    .attr('stroke-dasharray', seriesDashPattern(index))
    .attr(
      'd',
      line<(typeof points)[number]>()
        .defined((point) => point.value !== null)
        .x((point) => x(point.x))
        .y((point) => y(point.value ?? 0))(points)
    );
  series
    .selectAll('path.usx-viz__mark')
    .data(points.filter((point) => point.value !== null))
    .join('path')
    .attr('class', 'usx-viz__mark' + (isDensity ? ' usx-viz__mark--on-selection' : ''))
    .attr('data-viz-row', ({ rowIndex }) => rowIndex)
    .attr('data-viz-series', index)
    .attr('transform', (point) => 'translate(' + x(point.x) + ' ' + y(point.value ?? 0) + ')')
    .attr('d', symbol(pointSymbols[index], markerArea)());
}

export function renderDistribution(
  plot: HTMLElement,
  model: DistributionModel,
  width: number,
  chartId: string,
  layers: PlotLayers
) {
  if (!model.extent) return;
  const axes = drawCartesianAxes(
    plot,
    model,
    Math.max(width, 238),
    model.domain,
    [0, model.extent[1]],
    layers
  );
  const guide = svgLayer(axes.frame, layers, 'selection')
    .append('line')
    .attr('class', 'usx-viz__line-guide')
    .attr('y1', 14)
    .attr('y2', axes.bottom);
  if (layers.has('marks')) {
    const marks = svgLayer(axes.frame, layers, 'marks');
    for (const [index] of model.series.entries()) {
      const series = marks.append('g').attr('class', 'usx-viz__series--' + (index + 1));
      if (model.variant === 'histogram') {
        drawHistogramSeries(series, model, index, axes, chartId);
      } else {
        drawDistributionCurve(series, model, index, axes);
      }
    }
  }

  return (row: number) => {
    const x = axes.x(model.rows[row].x);
    guide.attr('x1', x).attr('x2', x);
  };
}
