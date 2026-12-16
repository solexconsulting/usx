import { axisBottom, scaleBand, select, type ScaleBand } from 'd3';
import {
  axisTextScale,
  drawVerticalAxis,
  fitSvgLabel,
  numericAxis,
  requiresScientificNotation,
  scientificNumber,
  verticalAxis,
} from '../../rendering/axes.js';
import { formatValue } from '../../data.js';
import { appendElement } from '../../dom.js';
import type { BarModel, GroupedBarModel } from './model.js';
import { svgLayer, type PlotLayers } from '../../rendering/layers.js';
import { seriesFill } from '../../rendering/series.js';

export function renderBars(plot: HTMLElement, model: BarModel, layers: PlotLayers): void {
  if (!model.extent) return;
  const [min, max] = model.extent;
  const domain = [Math.min(0, min), Math.max(0, max)];
  if (min === 0 && max === 0) domain[1] = 1;
  const { axis, position: x, value: axisValue } = numericAxis(domain, [0, 100], 10);
  const zero = x(0);
  const list = appendElement(plot, 'ul', 'usx-viz__bars add-list-reset');

  for (const [
    index,
    {
      label,
      values: [value],
    },
  ] of model.rows.entries()) {
    const row = appendElement(list, 'li', 'usx-viz__bar-row padding-1');
    row.dataset.vizRow = String(index);
    row.dataset.vizSeries = '0';
    const labels = appendElement(
      row,
      'div',
      'usx-viz__bar-labels display-flex flex-wrap flex-justify'
    );
    if (layers.has('axes'))
      appendElement(labels, 'span', 'usx-viz__bar-category', label).dataset.vizLayer = 'axes';
    if (layers.has('annotations')) {
      appendElement(
        labels,
        'strong',
        'usx-viz__bar-value',
        formatValue(model, value)
      ).dataset.vizLayer = 'annotations';
    }
    const svg = select(row)
      .append('svg')
      .attr('class', 'usx-viz__bar display-block width-full height-2 overflow-visible')
      .attr('data-viz-track', layers.has('gridlines') ? '' : null)
      .attr('viewBox', '0 0 100 16')
      .attr('preserveAspectRatio', 'none');
    if (layers.has('marks') && value !== null && value !== 0) {
      const end = x(value);
      svg
        .append('rect')
        .attr('data-viz-layer', 'marks')
        .attr('class', 'usx-viz__mark usx-viz__series--1')
        .attr('x', Math.min(end, zero))
        .attr('width', Math.abs(end - zero))
        .attr('height', 16);
    }
    if (layers.has('axes'))
      svg
        .append('line')
        .attr('data-viz-layer', 'axes')
        .attr('class', 'usx-viz__baseline')
        .attr('x1', zero)
        .attr('x2', zero)
        .attr('y2', 16);
  }

  if (!layers.has('axes')) return;
  const scale = appendElement(
    plot,
    'div',
    'usx-viz__bar-scale display-flex flex-wrap flex-justify'
  );
  scale.dir = 'ltr';
  scale.dataset.vizLayer = 'axes';
  const scientific = scientificNumber(model.number);
  for (const tick of axis.domain()) {
    const value = axisValue(tick);
    appendElement(
      scale,
      'span',
      'usx-viz__scale-label',
      (requiresScientificNotation(value) ? scientific : model.number).format(value)
    );
  }
}

function drawGroupedColumns(
  frame: SVGSVGElement,
  model: GroupedBarModel | BarModel,
  y: ReturnType<typeof verticalAxis>,
  groups: ScaleBand<number>,
  chartId: string,
  layers: PlotLayers
) {
  const marks = svgLayer(frame, layers, 'marks');
  if (!layers.has('marks')) return;

  const stacked = model.type === 'grouped-bar' ? model.segments : undefined;
  const series = model.series.map((_, index) => index);
  const bars = scaleBand(series, [0, groups.bandwidth()]).padding(0.14);
  const fills = series.map((index) => seriesFill(frame, index, chartId));
  const slotWidth = stacked ? groups.bandwidth() : bars.bandwidth();
  const maxBarWidth = Math.min(52, slotWidth);
  const zero = y.position(0);

  for (const [row, { values }] of model.rows.entries()) {
    const x = groups(row)! + (slotWidth - maxBarWidth) / 2;
    const group = marks.append('g').attr('transform', 'translate(' + x + ' 0)');
    for (const [index, value] of values.entries()) {
      if (value === null) continue;
      const segment = stacked ? stacked[row][index] : [0, value];
      if (!segment) continue;

      const top = Math.min(y.position(segment[0]), y.position(segment[1]));
      const size = Math.abs(y.position(segment[0]) - y.position(segment[1]));
      if (stacked && size === 0) continue;
      group
        .append('rect')
        .attr('class', 'usx-viz__column usx-viz__series--' + (index + 1))
        .attr('data-viz-row', row)
        .attr('data-viz-series', index)
        .attr('fill', fills[index])
        .attr('x', stacked ? 0 : bars(index)!)
        .attr('y', size === 0 ? zero - 2 : top)
        .attr('height', size || 2)
        .attr('width', maxBarWidth);
    }
  }
}

export function renderGroupedBars(
  plot: HTMLElement,
  model: GroupedBarModel | BarModel,
  availableWidth: number,
  chartId: string,
  layers: PlotLayers
): ((row: number) => void) | undefined {
  if (!model.extent || availableWidth < 1) return;
  const [min, max] = model.extent;
  const domain = [Math.min(0, min), Math.max(0, max)];
  if (min === 0 && max === 0) domain[1] = 1;
  const textScale = axisTextScale(plot);
  const y = verticalAxis(model, domain, 326, {
    percentage: model.type === 'grouped-bar' && model.mode === 'percent',
    textScale,
  });
  const { height } = y;
  const longestLabel = model.rows.reduce(
    (max, { tickLabel }) => Math.max(max, tickLabel.length),
    0
  );
  const groupWidth = Math.max(
    Math.min(102, longestLabel * 8 + 14) * textScale,
    model.series.length * 14 + 16
  );
  const width = Math.max(availableWidth, y.left + model.rows.length * groupWidth + 20);
  const right = width - 18;
  const indices = model.rows.map((_, index) => index);
  const groups = scaleBand(indices, [y.left, right]).padding(0.19);
  const zero = y.position(0);
  const svg = select(plot)
    .append('svg')
    .attr('class', 'usx-viz__grouped-chart display-block maxw-none')
    .attr('viewBox', '0 0 ' + width + ' ' + height)
    .attr('width', width)
    .attr('height', height);

  const frame = svg.node()!;
  const guide = svgLayer(frame, layers, 'selection')
    .append('rect')
    .attr('class', 'usx-viz__group-guide')
    .attr('y', y.top)
    .attr('height', y.bottom - y.top)
    .attr('width', groups.bandwidth());
  drawVerticalAxis(frame, y, y.left, right, layers);
  svgLayer(frame, layers, 'axes')
    .attr('class', 'usx-viz__axis')
    .attr('transform', 'translate(0 ' + y.bottom + ')')
    .call(
      axisBottom(groups)
        .tickFormat((index) => model.rows[index].tickLabel)
        .tickSizeOuter(0)
    )
    .selectAll<SVGTextElement, number>('text')
    .each(function fitGroupLabel() {
      fitSvgLabel(this, groups.step() - 8);
    });

  drawGroupedColumns(frame, model, y, groups, chartId, layers);

  svgLayer(frame, layers, 'axes')
    .append('line')
    .attr('class', 'usx-viz__baseline')
    .attr('x1', y.left)
    .attr('x2', right)
    .attr('y1', zero)
    .attr('y2', zero);

  return (row) => {
    const left = groups(row)!;
    guide.attr('x', left);
    const right = left + groups.bandwidth();
    if (left < plot.scrollLeft) plot.scrollLeft = Math.max(0, left - 12);
    else if (right > plot.scrollLeft + plot.clientWidth) {
      plot.scrollLeft = right - plot.clientWidth + 12;
    }
  };
}
