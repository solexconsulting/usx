import { axisBottom, select, symbol } from 'd3';
import { formatValue } from '../../data.js';
import { appendElement } from '../../dom.js';
import { axisTextScale, numericAxis } from '../../rendering/axes.js';
import type { PlotLayers } from '../../rendering/layers.js';
import { pointSymbols, seriesFill } from '../../rendering/series.js';
import type { DotModel, GroupedBarModel } from './model.js';

type ComparisonAxis = ReturnType<typeof numericAxis>;

interface ComparisonLayout {
  width: number;
  rowHeight: number;
  textScale: number;
  axis: ComparisonAxis;
  connected: boolean;
}

function drawRowMarks(
  frame: SVGSVGElement,
  model: GroupedBarModel | DotModel,
  rowIndex: number,
  id: string,
  { axis: x, rowHeight: height, connected }: ComparisonLayout
) {
  const svg = select(frame);
  const { values } = model.rows[rowIndex];
  const dots = model.type === 'dot';
  const stems = dots && model.variant === 'lollipop';
  const stacked = dots ? undefined : model.segments;
  const barHeight = 12;

  const visibleValues = values.filter((value): value is number => value !== null);
  if (connected && visibleValues.length > 1) {
    svg
      .append('line')
      .attr('data-viz-layer', 'marks')
      .attr('class', 'usx-viz__baseline')
      .attr('x1', x.position(Math.min(...visibleValues)))
      .attr('x2', x.position(Math.max(...visibleValues)))
      .attr('y1', height / 2)
      .attr('y2', height / 2);
  }
  for (const [index, value] of values.entries()) {
    if (value === null) continue;
    const y = stacked || connected ? height / 2 : 11 + 19 * index;
    const seriesClass = ' usx-viz__series--' + (index + 1);
    if (stems) {
      svg
        .append('line')
        .attr('data-viz-layer', 'marks')
        .attr('class', 'usx-viz__baseline' + seriesClass)
        .attr('x1', x.position(0))
        .attr('x2', x.position(value))
        .attr('y1', y)
        .attr('y2', y);
    }
    if (dots) {
      svg
        .append('path')
        .attr('data-viz-layer', 'marks')
        .attr('class', 'usx-viz__mark' + seriesClass)
        .attr('data-viz-row', rowIndex)
        .attr('data-viz-series', index)
        .attr('transform', 'translate(' + x.position(value) + ' ' + y + ')')
        .attr('d', symbol(pointSymbols[index], 48)());
    } else {
      const segment = stacked ? stacked[rowIndex][index] : [0, value];
      if (!segment) continue;
      const start = x.position(segment[0]);
      const end = x.position(segment[1]);
      if (stacked && start === end) continue;
      svg
        .append('rect')
        .attr('data-viz-layer', 'marks')
        .attr('class', 'usx-viz__column' + seriesClass)
        .attr('data-viz-row', rowIndex)
        .attr('data-viz-series', index)
        .attr('x', Math.min(start, end))
        .attr('y', y - barHeight / 2)
        .attr('height', barHeight)
        .attr('width', Math.abs(end - start) || 2)
        .attr('fill', seriesFill(svg.node()!, index, id + '-row-' + rowIndex));
    }
  }
}

function drawComparisonAxis(
  plot: HTMLElement,
  model: GroupedBarModel | DotModel,
  { width, axis: x, textScale }: ComparisonLayout
) {
  const axisHeight = 24 * textScale;
  select(plot)
    .append('svg')
    .attr('data-viz-layer', 'axes')
    .attr('viewBox', '0 0 ' + width + ' ' + axisHeight)
    .attr('width', width)
    .attr('height', axisHeight)
    .append('g')
    .attr('class', 'usx-viz__axis')
    .call(
      axisBottom(x.axis)
        .ticks(4)
        .tickFormat((tick) => {
          const label = formatValue(model, x.value(tick.valueOf()));
          return model.type === 'grouped-bar' && model.mode === 'percent' ? label + '%' : label;
        })
    )
    .selectAll<SVGTextElement, number>('.tick text')
    .each(function alignEdgeLabel(tick) {
      const center = x.axis(tick);
      const half = this.getComputedTextLength() / 2;
      if (center < half) this.setAttribute('text-anchor', 'start');
      else if (center + half > width) this.setAttribute('text-anchor', 'end');
    });
}

export function renderHorizontalComparison(
  plot: HTMLElement,
  model: GroupedBarModel | DotModel,
  width: number,
  id: string,
  layers: PlotLayers
) {
  if (!model.extent || width < 1) return;
  const dots = model.type === 'dot';
  const stacked = dots ? undefined : model.segments;
  const stems = dots && model.variant === 'lollipop';
  const connected = dots && (model.variant === 'connected' || model.variant === 'dumbbell');
  let [min, max] = model.extent;
  if (!dots || stems) [min, max] = [Math.min(0, min), Math.max(0, max)];
  if (min === max) {
    min = Math.max(-Number.MAX_VALUE, min - (Math.abs(min) * 0.05 || 1));
    max = Math.min(Number.MAX_VALUE, max + (Math.abs(max) * 0.05 || 1));
  }
  const textScale = axisTextScale(plot);
  const inset = Math.min(12 * textScale, width / 4);
  const x = numericAxis([min, max], [inset, width - inset], 4);
  const height = stacked || connected ? 24 : Math.max(24, model.series.length * 19 + 4);
  const layout = { width, rowHeight: height, textScale, axis: x, connected };

  const list = appendElement(plot, 'ul', 'usx-viz__bars usx-viz__comparisons add-list-reset');
  for (const [rowIndex, { label }] of model.rows.entries()) {
    const row = appendElement(list, 'li', 'usx-viz__bar-row padding-y-1');
    row.dataset.vizGroup = String(rowIndex);
    if (layers.has('axes'))
      appendElement(row, 'div', 'usx-viz__axis-label margin-bottom-1', label).dataset.vizLayer =
        'axes';
    const svg = select(row)
      .append('svg')
      .attr('viewBox', '0 0 ' + width + ' ' + height)
      .attr('width', width)
      .attr('height', height);
    if (layers.has('gridlines') && min <= 0 && max >= 0) {
      svg
        .append('line')
        .attr('data-viz-layer', 'gridlines')
        .attr('class', 'usx-viz__gridlines usx-viz__baseline')
        .attr('x1', x.position(0))
        .attr('x2', x.position(0))
        .attr('y2', height);
    }
    if (layers.has('marks')) {
      drawRowMarks(svg.node()!, model, rowIndex, id, layout);
    }
  }

  if (layers.has('axes')) drawComparisonAxis(plot, model, layout);
}
