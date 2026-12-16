import {
  select,
  symbol,
  symbolCircle,
  symbolCross,
  symbolDiamond,
  symbolSquare,
  symbolStar,
  symbolTriangle,
} from 'd3';
import { appendElement } from '../dom.js';
import type { ChartSeries } from '../options.js';

export const pointSymbols = [
  symbolCircle,
  symbolSquare,
  symbolDiamond,
  symbolTriangle,
  symbolCross,
  symbolStar,
];
const dashPatterns = [null, '7 4', '2 4', '8 3 2 3', '12 4', '4 3 4 6'];
const hatchPaths = [
  '',
  'M-2 2L2 -2M0 8L8 0M6 10L10 6',
  'M2 2h.1M6 6h.1',
  'M0 4h8',
  'M4 0v8',
  'M0 4h8M4 0v8',
];

export function seriesFill(svg: SVGSVGElement, index: number, prefix: string): string {
  if (index === 0) return 'currentColor';
  const id = prefix + '-pattern-' + index;
  const pattern = select(svg)
    .append('defs')
    .append('pattern')
    .attr('id', id)
    .attr('class', 'usx-viz__series--' + (index + 1))
    .attr('patternUnits', 'userSpaceOnUse')
    .attr('width', 8)
    .attr('height', 8);
  pattern.append('rect').attr('class', 'usx-viz__mark').attr('width', 8).attr('height', 8);
  pattern.append('path').attr('d', hatchPaths[index]).attr('class', 'usx-viz__hatch');
  return 'url(#' + id + ')';
}

export function renderLegend(
  legend: HTMLElement,
  series: readonly ChartSeries[],
  appearance: 'fill' | 'line' | 'point',
  chartId: string
): void {
  for (const [index, { label, dashed }] of series.entries()) {
    const entry = appendElement(
      legend,
      'li',
      'usx-viz__legend-entry display-flex flex-align-center minw-0'
    );
    const icon = select(entry)
      .append('svg')
      .attr('viewBox', '0 0 32 16')
      .attr('class', 'usx-viz__legend-swatch width-4 height-2 usx-viz__series--' + (index + 1))
      .attr('aria-hidden', 'true');
    if (appearance === 'fill') {
      icon
        .append('rect')
        .attr('class', 'usx-viz__column')
        .attr('x', 5)
        .attr('y', 1)
        .attr('width', 22)
        .attr('height', 14)
        .attr('fill', seriesFill(icon.node()!, index, chartId + '-legend'));
    } else {
      if (appearance === 'line')
        icon
          .append('line')
          .attr('class', 'usx-viz__line')
          .attr('x2', 32)
          .attr('y1', 8)
          .attr('y2', 8)
          .attr('stroke-dasharray', seriesDashPattern(index, dashed));
      icon
        .append('path')
        .attr('class', 'usx-viz__mark')
        .attr('transform', 'translate(16 8)')
        .attr('d', symbol(pointSymbols[index], 28)());
    }
    appendElement(entry, 'span', 'usx-viz__legend-label', label);
  }
}

export function seriesDashPattern(index: number, dashed?: boolean) {
  if (dashed === false) return null;
  return dashPatterns[index] ?? (dashed ? dashPatterns[1] : null);
}
