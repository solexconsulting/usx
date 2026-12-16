import { axisLeft, scaleLinear } from 'd3';
import type { ChartModel } from '../data.js';
import { svgLayer, type PlotLayers } from './layers.js';

export function axisTextScale(plot: HTMLElement): number {
  const fontSize = plot.ownerDocument.defaultView?.getComputedStyle(plot).fontSize;
  return Math.max(1, (parseFloat(fontSize ?? '') || 16) / 16);
}

export function fitSvgLabel(label: SVGTextElement, width: number): void {
  if (label.getComputedTextLength() <= width) return;
  const characters = Array.from(label.textContent ?? '');
  let length = characters.length;
  while (length > 1 && label.getComputedTextLength() > width) {
    label.textContent = characters.slice(0, --length).join('') + '…';
  }
}

export function numericAxis(domain: number[], range: [number, number], ticks: number) {
  // Keep D3's domain arithmetic finite for very large or very small inputs.
  const magnitude = Math.max(...domain.map(Math.abs));
  const factor = magnitude > 1e100 || (magnitude > 0 && magnitude < 1e-100) ? magnitude : 1;
  const axis = scaleLinear(
    domain.map((value) => value / factor),
    range
  ).nice(ticks);
  const limit = Number.MAX_VALUE / factor;
  axis.domain(axis.domain().map((value) => Math.max(-limit, Math.min(limit, value))));
  return {
    axis,
    position: (value: number) => axis(value / factor),
    value: (tick: number) => Math.max(-Number.MAX_VALUE, Math.min(Number.MAX_VALUE, tick * factor)),
  };
}

export function scientificNumber(formatter: Intl.NumberFormat): Intl.NumberFormat {
  return new Intl.NumberFormat(formatter.resolvedOptions().locale, {
    notation: 'scientific',
    maximumSignificantDigits: 4,
  });
}

export function requiresScientificNotation(value: number): boolean {
  const magnitude = Math.abs(value);
  return magnitude >= 1e15 || (magnitude > 0 && magnitude < 0.001);
}

export function verticalAxis(
  model: ChartModel,
  domain: number[],
  baseHeight: number,
  { percentage = false, textScale = 1 } = {}
) {
  const topInset = 14;
  const bottomInset = 31;
  const height = baseHeight + (topInset + bottomInset) * (textScale - 1);
  const top = topInset * textScale;
  const bottom = height - bottomInset * textScale;
  const scale = numericAxis(domain, [bottom, top], 4);
  const compact = new Intl.NumberFormat(model.number.resolvedOptions().locale, {
    notation: 'compact',
    maximumSignificantDigits: 4,
  });
  const scientific = scientificNumber(model.number);
  const format = (tick: number) => {
    const value = scale.value(tick);
    return (
      (requiresScientificNotation(value) ? scientific : compact).format(value) +
      (percentage ? '%' : '')
    );
  };
  const longestLabel = Math.max(...scale.axis.ticks(4).map((tick) => format(tick).length), 0);
  return {
    ...scale,
    height,
    top,
    bottom,
    format,
    left: Math.max(42, 16 + longestLabel * 8) * textScale,
  };
}

export function drawVerticalAxis(
  svg: SVGSVGElement,
  scale: ReturnType<typeof verticalAxis>,
  left: number,
  right: number,
  layers: PlotLayers
): void {
  const transform = 'translate(' + left + ' 0)';
  svgLayer(svg, layers, 'gridlines')
    .attr('class', 'usx-viz__gridlines')
    .attr('transform', transform)
    .call(
      axisLeft(scale.axis)
        .ticks(4)
        .tickSize(left - right)
        .tickFormat(() => '')
    )
    .call((group) => group.select('.domain').remove());
  svgLayer(svg, layers, 'axes')
    .attr('class', 'usx-viz__axis')
    .attr('transform', transform)
    .call(
      axisLeft(scale.axis)
        .ticks(4)
        .tickFormat((tick) => scale.format(tick.valueOf()))
        .tickSizeOuter(0)
    );
}
