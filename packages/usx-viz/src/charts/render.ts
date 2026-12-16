import type { Model } from '../model.js';
import type { PlotLayers } from '../rendering/layers.js';
import { renderHorizontalComparison } from './category/comparison.js';
import { renderBars, renderGroupedBars } from './category/plot.js';
import { renderDistribution } from './distribution/plot.js';
import { renderHeatmap } from './heatmap/plot.js';
import { renderMap } from './map/plot.js';
import { renderMetric } from './metric/plot.js';
import { renderPart } from './part-to-whole/plot.js';
import { renderScatter } from './scatter/plot.js';
import { renderTimeSeries } from './time-series/plot.js';

export type SelectionGuide = (row: number, series: number) => void;

export function drawPlot(
  plot: HTMLElement,
  model: Model,
  width: number,
  id: string,
  layers: PlotLayers
): SelectionGuide | ReturnType<typeof renderMap> | void {
  switch (model.type) {
    case 'bar':
      return model.orientation === 'horizontal'
        ? renderBars(plot, model, layers)
        : renderGroupedBars(plot, model, width, id, layers);
    case 'grouped-bar':
      return model.orientation === 'vertical'
        ? renderGroupedBars(plot, model, width, id, layers)
        : renderHorizontalComparison(plot, model, width, id, layers);
    case 'line':
    case 'area':
      return renderTimeSeries(plot, model, width, id, layers);
    case 'dot':
      return renderHorizontalComparison(plot, model, width, id, layers);
    case 'part-to-whole':
      return renderPart(plot, model, width, id, layers);
    case 'histogram':
      return renderDistribution(plot, model, width, id, layers);
    case 'scatter':
      return renderScatter(plot, model, width, id, layers);
    case 'heatmap':
      return renderHeatmap(plot, model, width, layers);
    case 'map':
      return renderMap(plot, model, width, layers);
    case 'metric':
      return renderMetric(plot, model, width, layers);
  }
}
