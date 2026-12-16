import { axisBottom, select } from 'd3';
import type { ChartModel } from '../data.js';
import { axisTextScale, drawVerticalAxis, numericAxis, verticalAxis } from './axes.js';
import { svgLayer, type PlotLayers } from './layers.js';

function padded([min, max]: [number, number]): [number, number] {
  if (min !== max) return [min, max];
  const offset = Math.max(Number.MIN_VALUE, (Math.abs(min) || 20) * 0.05);
  return [Math.max(-Number.MAX_VALUE, min - offset), Math.min(Number.MAX_VALUE, max + offset)];
}

export function drawCartesianAxes(
  plot: HTMLElement,
  model: ChartModel,
  width: number,
  xDomain: [number, number],
  yDomain: [number, number],
  layers: PlotLayers
) {
  const textScale = axisTextScale(plot);
  const baseHeight = Math.max(228, Math.min(340, width / 1.8));
  const y = verticalAxis(model, padded(yDomain), baseHeight, { textScale });
  const { height } = y;
  const left = Math.min(y.left, width / 2);
  const right = width - 24 * textScale;
  const x = numericAxis(padded(xDomain), [left, right], 4);
  const svg = select(plot)
    .append('svg')
    .attr('class', 'usx-viz__chart-svg display-block maxw-full height-auto')
    .attr('viewBox', '0 0 ' + width + ' ' + height)
    .attr('width', width)
    .attr('height', height);
  const frame = svg.node()!;
  drawVerticalAxis(frame, y, left, right, layers);
  svgLayer(frame, layers, 'axes')
    .attr('class', 'usx-viz__axis')
    .attr('transform', 'translate(0 ' + y.bottom + ')')
    .call(
      axisBottom(x.axis)
        .ticks(width < 440 * textScale ? 3 : 5)
        .tickFormat((tick) => {
          const value = x.value(tick.valueOf());
          const notation =
            Math.abs(value) >= 1e9 || (value !== 0 && Math.abs(value) < 0.001)
              ? 'scientific'
              : 'compact';
          return new Intl.NumberFormat(model.number.resolvedOptions().locale, {
            notation,
            maximumSignificantDigits: 4,
          }).format(value);
        })
        .tickSizeOuter(0)
    );
  return { frame, x: x.position, y: y.position, bottom: y.bottom };
}
