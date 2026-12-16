import { area, axisBottom, line, scaleUtc, select, symbol, type ScaleTime } from 'd3';
import { axisTextScale, drawVerticalAxis, verticalAxis } from '../../rendering/axes.js';
import type { TimeSeriesModel } from './model.js';
import { svgLayer, type PlotLayers } from '../../rendering/layers.js';
import { pointSymbols, seriesDashPattern, seriesFill } from '../../rendering/series.js';

function drawTimeSeriesLayers(
  frame: SVGSVGElement,
  model: TimeSeriesModel,
  x: ScaleTime<number, number>,
  y: ReturnType<typeof verticalAxis>,
  chartId: string,
  layers: PlotLayers
) {
  const [left, right] = x.range();
  const annotations = svgLayer(frame, layers, 'annotations');
  const marks = svgLayer(frame, layers, 'marks');

  for (const { value } of model.references) {
    annotations
      .append('line')
      .attr('class', 'usx-viz__reference')
      .attr('x1', left)
      .attr('x2', right)
      .attr('y1', y.position(value))
      .attr('y2', y.position(value));
  }

  for (const [index, configuration] of model.series.entries()) {
    const seriesClass = 'usx-viz__series--' + (index + 1);
    const series = marks.append('g').attr('class', seriesClass);
    const points = model.rows.map(({ date, values, bands }, row) => {
      const segment = model.segments ? model.segments[row][index] : [0, values[index]];
      return {
        date,
        row,
        value: segment?.[1] ?? null,
        base: segment?.[0] ?? 0,
        band: bands[index],
      };
    });
    const shape = area<(typeof points)[number]>().x(({ date }) => x(date));
    if (layers.has('marks') && model.type === 'area') {
      series
        .append('path')
        .attr('class', model.segments ? 'usx-viz__stack-area' : 'usx-viz__area')
        .attr('fill', model.segments ? seriesFill(frame, index, chartId) : 'currentColor')
        .attr(
          'd',
          shape
            .defined(({ value }) => value !== null)
            .y0(({ base }) => y.position(base))
            .y1(({ value }) => y.position(value ?? 0))(points)
        );
    } else if (layers.has('annotations') && points.some(({ band }) => band)) {
      annotations
        .append('g')
        .attr('class', seriesClass)
        .append('path')
        .attr('class', 'usx-viz__area')
        .attr(
          'd',
          shape
            .defined(({ band }) => band !== null)
            .y0(({ band }) => y.position(band?.[0] ?? 0))
            .y1(({ band }) => y.position(band?.[1] ?? 0))(points)
        );
    }

    if (!layers.has('marks')) continue;

    const path = line<(typeof points)[number]>()
      .defined(({ value }) => value !== null)
      .x(({ date }) => x(date))
      .y(({ value }) => y.position(value ?? 0));
    series
      .append('path')
      .attr('class', 'usx-viz__line')
      .attr('stroke-dasharray', seriesDashPattern(index, configuration.dashed))
      .attr('d', path(points));
    series
      .selectAll('path.usx-viz__mark')
      .data(points.filter(({ value }) => value !== null))
      .join('path')
      .attr('class', ({ row }) =>
        model.markers || (points[row - 1]?.value == null && points[row + 1]?.value == null)
          ? 'usx-viz__mark'
          : 'usx-viz__mark usx-viz__mark--on-selection'
      )
      .attr('data-viz-row', ({ row }) => row)
      .attr('data-viz-series', index)
      .attr(
        'transform',
        ({ date, value }) => 'translate(' + x(date) + ' ' + y.position(value ?? 0) + ')'
      )
      .attr('d', symbol(pointSymbols[index], 26)());
  }
}

export function renderTimeSeries(
  plot: HTMLElement,
  model: TimeSeriesModel,
  availableWidth: number,
  chartId: string,
  layers: PlotLayers
): ((row: number) => void) | undefined {
  if (!model.extent || availableWidth < 1) return;

  const width = Math.max(240, availableWidth);
  const textScale = axisTextScale(plot);
  const baseHeight = Math.max(224, Math.min(360, Math.round(width * 0.56)));

  let [min, max] = model.extent;
  if (model.type === 'area') [min, max] = [Math.min(0, min), Math.max(0, max)];
  const span = min === max ? Math.max(Number.MIN_VALUE, (Math.abs(min) || 20) * 0.05) : 0;
  const domain = [Math.max(-Number.MAX_VALUE, min - span), Math.min(Number.MAX_VALUE, max + span)];
  const y = verticalAxis(model, domain, baseHeight, {
    percentage: model.mode === 'percent',
    textScale,
  });
  const { height, bottom } = y;
  const left = Math.min(width / 2, y.left);
  const right = width - 18;
  const svg = select(plot)
    .append('svg')
    .attr('class', 'usx-viz__line-chart display-block width-full height-auto')
    .attr('viewBox', '0 0 ' + width + ' ' + height)
    .attr('width', width)
    .attr('height', height);

  const first = +model.rows[0].date;
  const last = +model.rows[model.rows.length - 1].date;
  const padding = first === last ? 86400000 : 0;
  const x = scaleUtc([first - padding, last + padding], [left, right]);
  const xAxis = axisBottom(x)
    .ticks(Math.max(2, Math.floor((right - left) / (110 * textScale))))
    .tickFormat((date) => model.tickDate.format(date.valueOf()))
    .tickSizeOuter(0);
  if (first === last) xAxis.tickValues([new Date(first)]);

  const frame = svg.node()!;
  drawVerticalAxis(frame, y, left, right, layers);
  const guide = svgLayer(frame, layers, 'selection')
    .append('line')
    .attr('class', 'usx-viz__line-guide')
    .attr('y1', y.top)
    .attr('y2', bottom);
  const ticks = svgLayer(frame, layers, 'axes')
    .attr('class', 'usx-viz__axis')
    .attr('transform', 'translate(0 ' + bottom + ')')
    .call(xAxis)
    .selectAll<SVGTextElement, Date>('.tick text')
    .attr('text-anchor', (date) => {
      if (x(date) < left + 42) return 'start';
      if (x(date) > right - 42) return 'end';
      return 'middle';
    });
  let previousEnd = 0;
  ticks.each(function hideOverlappingLabels(date) {
    const length = this.getComputedTextLength();
    const anchor = this.getAttribute('text-anchor');
    const start = x(date) - (anchor === 'end' ? length : anchor === 'middle' ? length / 2 : 0);
    if (start < previousEnd || start + length > width) this.remove();
    else previousEnd = start + length + 8;
  });

  drawTimeSeriesLayers(frame, model, x, y, chartId, layers);

  return (row) => {
    const position = x(model.rows[row].date);
    guide.attr('x1', position).attr('x2', position);
  };
}
