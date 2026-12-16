import { symbol } from 'd3';
import { range } from '../../data.js';

import { svgLayer, type PlotLayers } from '../../rendering/layers.js';
import { drawCartesianAxes } from '../../rendering/cartesian.js';
import { pointSymbols, seriesFill } from '../../rendering/series.js';
import type { ScatterModel } from './model.js';

function markDomain([min, max]: [number, number]): [number, number] {
  const padding = (max / 2 - min / 2) * 0.12;
  return [Math.max(-Number.MAX_VALUE, min - padding), Math.min(Number.MAX_VALUE, max + padding)];
}

export function renderScatter(
  plot: HTMLElement,
  model: ScatterModel,
  width: number,
  id: string,
  layers: PlotLayers
) {
  if (!model.domain || !model.extent) return;
  const yDomain = range([
    ...model.extent,
    model.trend?.start[1] ?? null,
    model.trend?.end[1] ?? null,
  ])!;
  const { frame, x, y } = drawCartesianAxes(
    plot,
    model,
    Math.max(width, 238),
    markDomain(model.domain),
    markDomain(yDomain),
    layers
  );
  if (model.trend) {
    const { start, end } = model.trend;
    svgLayer(frame, layers, 'annotations')
      .append('line')
      .attr('class', 'usx-viz__reference')
      .attr('x1', x(start[0]))
      .attr('x2', x(end[0]))
      .attr('y1', y(start[1]))
      .attr('y2', y(end[1]));
  }
  if (!layers.has('marks')) return;
  const marks = svgLayer(frame, layers, 'marks');
  const largest = model.rows.reduce((max, { size }) => Math.max(max, size), 0);
  const fills =
    model.variant === 'bubble'
      ? Array.from({ length: Math.max(1, model.groups.length) }, (_, index) =>
          seriesFill(frame, index, id)
        )
      : [];
  for (const [index, row] of model.rows.entries()) {
    if (model.variant === 'bubble') {
      const radius = largest && row.size ? 16 * Math.sqrt(row.size / largest) : 2;
      marks
        .append('circle')
        .attr('class', 'usx-viz__column usx-viz__series--' + (row.group + 1))
        .attr('data-viz-row', index)
        .attr('data-viz-series', 0)
        .attr('cx', x(row.x))
        .attr('cy', y(row.y))
        .attr('r', radius)
        .attr('fill', fills[row.group]);
      continue;
    }
    marks
      .append('path')
      .attr('class', 'usx-viz__mark usx-viz__series--' + (row.group + 1))
      .attr('data-viz-row', index)
      .attr('data-viz-series', 0)
      .attr('transform', 'translate(' + x(row.x) + ' ' + y(row.y) + ')')
      .attr('d', symbol(pointSymbols[row.group], 55)());
  }
}
