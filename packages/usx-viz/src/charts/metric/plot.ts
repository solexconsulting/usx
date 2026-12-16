import { arc, line, scaleUtc, select } from 'd3';
import type { MetricModel } from './model.js';
import { formatValue, range } from '../../data.js';
import { appendElement } from '../../dom.js';
import { axisTextScale, numericAxis } from '../../rendering/axes.js';
import { svgLayer, type PlotLayers } from '../../rendering/layers.js';

export function renderMetricValue(plot: HTMLElement, model: MetricModel) {
  const reading = appendElement(
    plot,
    'div',
    'usx-viz__metric display-flex flex-wrap flex-align-baseline padding-y-1'
  );
  const current = appendElement(
    reading,
    'strong',
    'usx-viz__metric-number',
    formatValue(model, model.currentValue)
  );
  current.dataset.vizRow = '0';
  current.dataset.vizSeries = '0';
  if (model.target !== undefined) {
    const target = appendElement(reading, 'span', '', 'Target ' + formatValue(model, model.target));
    target.dataset.vizRow = '1';
    target.dataset.vizSeries = '0';
  }
  return reading;
}

type MetricLayer = ReturnType<typeof svgLayer>;

interface MetricLayers {
  tracks: MetricLayer;
  marks: MetricLayer;
  annotations: MetricLayer;
}

function renderSparkline(
  model: MetricModel,
  { marks, annotations }: MetricLayers,
  width: number,
  height: number
) {
  if (!model.history.length) return;

  const {
    domain: [min, max],
    history,
    target,
  } = model;
  const dates = history.map(({ date }) => +date);
  const x = scaleUtc([dates[0], dates[dates.length - 1]], [12, width - 12]);
  const [low, high] = range(history.map(({ value }) => value)) ?? model.domain;
  const y = numericAxis(
    [Math.min(min, low, target ?? min), Math.max(max, high, target ?? max)],
    [height - 10, 10],
    4
  );
  marks
    .append('path')
    .attr('class', 'usx-viz__line usx-viz__series--1')
    .attr(
      'd',
      line<MetricModel['history'][number]>()
        .defined(({ value }) => value !== null)
        .x(({ date }) => x(date))
        .y(({ value }) => y.position(value ?? 0))(history)
    );
  const offset = model.rows.length - history.length;
  for (const [index, { date, value }] of history.entries()) {
    if (value === null) continue;
    marks
      .append('circle')
      .attr('class', 'usx-viz__mark usx-viz__series--1')
      .attr('data-viz-row', offset + index)
      .attr('data-viz-series', 0)
      .attr('cx', x(date))
      .attr('cy', y.position(value))
      .attr('r', 3.5);
  }

  if (target !== undefined) {
    const targetY = y.position(target);
    annotations
      .append('line')
      .attr('class', 'usx-viz__metric-target')
      .attr('data-viz-row', 1)
      .attr('data-viz-series', 0)
      .attr('x1', 12)
      .attr('x2', width - 12)
      .attr('y1', targetY)
      .attr('y2', targetY)
      .attr('stroke-dasharray', '4 4');
  }
}

function renderGauge(
  model: MetricModel,
  { tracks, marks, annotations }: MetricLayers,
  width: number,
  proportion: (value: number) => number
) {
  const half = width / 2;
  const radius = half - 10;
  const shape = arc<{ startAngle: number; endAngle: number }>()
    .innerRadius(radius * 0.73)
    .outerRadius(radius);
  const center = 'translate(' + half + ' ' + half + ')';
  const angle = (value: number) => (proportion(value) - 0.5) * Math.PI;
  tracks
    .attr('transform', center)
    .append('path')
    .attr('class', 'usx-viz__metric-track')
    .attr('d', shape({ startAngle: -Math.PI / 2, endAngle: Math.PI / 2 }));
  if (model.currentValue !== null) {
    marks
      .attr('transform', center)
      .append('path')
      .attr('class', 'usx-viz__mark usx-viz__series--1')
      .attr('data-viz-row', 0)
      .attr('data-viz-series', 0)
      .attr('d', shape({ startAngle: -Math.PI / 2, endAngle: angle(model.currentValue) }));
  }
  if (model.target !== undefined) {
    const theta = angle(model.target);
    annotations
      .attr('transform', center)
      .append('line')
      .attr('class', 'usx-viz__metric-target')
      .attr('data-viz-row', 1)
      .attr('data-viz-series', 0)
      .attr('x1', Math.sin(theta) * radius * 0.7)
      .attr('y1', -Math.cos(theta) * radius * 0.7)
      .attr('x2', Math.sin(theta) * radius)
      .attr('y2', -Math.cos(theta) * radius);
  }
}

function renderLinearMetric(
  model: MetricModel,
  { tracks, marks, annotations }: MetricLayers,
  width: number,
  proportion: (value: number) => number
) {
  const [min] = model.domain;
  const x = (value: number) => 12 + proportion(value) * (width - 24);
  tracks
    .append('rect')
    .attr('class', 'usx-viz__metric-track')
    .attr('x', 12)
    .attr('y', 14)
    .attr('height', 30)
    .attr('width', width - 24);
  let start = min;
  if (model.variant === 'bullet') {
    for (const [index, { to }] of model.ranges.entries()) {
      tracks
        .append('rect')
        .attr('class', 'usx-viz__shade')
        .attr('x', x(start))
        .attr('y', 14)
        .attr('height', 30)
        .attr('width', x(to) - x(start))
        .style('--usx-viz-intensity', String(15 + (index * 35) / model.ranges.length) + '%');
      start = to;
    }
  }
  if (model.currentValue !== null) {
    const bullet = model.variant === 'bullet';
    marks
      .append('rect')
      .attr('class', 'usx-viz__mark usx-viz__series--1')
      .attr('data-viz-row', 0)
      .attr('data-viz-series', 0)
      .attr('x', 12)
      .attr('y', bullet ? 22 : 14)
      .attr('height', bullet ? 14 : 30)
      .attr('width', x(model.currentValue) - 12);
  }
  if (model.target !== undefined) {
    annotations
      .append('line')
      .attr('class', 'usx-viz__metric-target')
      .attr('data-viz-row', 1)
      .attr('data-viz-series', 0)
      .attr('x1', x(model.target))
      .attr('x2', x(model.target))
      .attr('y1', 10)
      .attr('y2', 48);
  }
}

function renderMetricBounds(
  model: MetricModel,
  frame: SVGSVGElement,
  layers: PlotLayers,
  width: number,
  baseline: number
) {
  const [min, max] = model.domain;
  const axes = svgLayer(frame, layers, 'axes');
  axes
    .append('text')
    .attr('class', 'usx-viz__axis')
    .attr('x', 12)
    .attr('y', baseline)
    .text(formatValue(model, min));
  axes
    .append('text')
    .attr('class', 'usx-viz__axis')
    .attr('x', width - 12)
    .attr('y', baseline)
    .attr('text-anchor', 'end')
    .text(formatValue(model, max));
}

export function renderMetric(
  plot: HTMLElement,
  model: MetricModel,
  availableWidth: number,
  layers: PlotLayers
) {
  if (layers.has('annotations')) renderMetricValue(plot, model).dataset.vizLayer = 'annotations';
  if (model.variant === 'kpi' || !model.extent) return;

  const width =
    model.variant === 'gauge'
      ? Math.min(340, Math.max(210, availableWidth))
      : Math.max(225, availableWidth);
  const textScale = axisTextScale(plot);
  const height =
    model.variant === 'gauge'
      ? width / 2 + 27 * textScale
      : model.variant === 'sparkline'
        ? 110
        : 66 + (textScale - 1) * 18;
  const svg = select(plot)
    .append('svg')
    .attr('class', 'usx-viz__chart-svg display-block maxw-full height-auto')
    .attr('viewBox', '0 0 ' + width + ' ' + height)
    .attr('width', width)
    .attr('height', height);
  const frame = svg.node()!;
  const drawingLayers = {
    tracks: svgLayer(frame, layers, 'gridlines'),
    marks: svgLayer(frame, layers, 'marks'),
    annotations: svgLayer(frame, layers, 'annotations'),
  };

  if (model.variant === 'sparkline') {
    renderSparkline(model, drawingLayers, width, height);
    return;
  }

  const [min, max] = model.domain;
  const proportion = (value: number) => Math.max(0, Math.min(1, (value - min) / (max - min)));
  if (model.variant === 'gauge') {
    renderGauge(model, drawingLayers, width, proportion);
  } else {
    renderLinearMetric(model, drawingLayers, width, proportion);
  }

  renderMetricBounds(model, frame, layers, width, height - 4 * textScale);
}
