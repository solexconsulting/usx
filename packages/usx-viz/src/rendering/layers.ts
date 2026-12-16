import { select } from 'd3';

export type ChartPlotLayer = 'axes' | 'gridlines' | 'marks' | 'annotations' | 'selection';
export type PlotLayers = ReadonlySet<ChartPlotLayer>;

export const allLayers: PlotLayers = new Set([
  'axes',
  'gridlines',
  'marks',
  'annotations',
  'selection',
]);

export function svgLayer(
  svg: SVGSVGElement | SVGGElement,
  layers: PlotLayers,
  name: ChartPlotLayer
) {
  const selection = select(svg);
  return layers.has(name)
    ? selection.append('g').attr('data-viz-layer', name)
    : selection.select<SVGGElement>('g[data-viz-layer="' + name + '"]');
}
