import type { ChartController } from '../controller.js';
import { formatValue, type ChartModel } from '../data.js';
import { appendElement } from '../dom.js';
import { bindPart, type ChartPart } from './part.js';
import { renderLegend } from '../rendering/series.js';

let nextLegendId = 0;

export interface ChartLegendOptions {
  showSingleSeries?: boolean;
}

export function mountChartLegend(
  host: HTMLElement,
  chart: ChartController,
  { showSingleSeries = false }: ChartLegendOptions = {}
): ChartPart<HTMLUListElement> {
  const legend = appendElement(
    host,
    'ul',
    'usx-viz__legend usx-viz-part add-list-reset display-flex flex-wrap'
  );
  legend.setAttribute('role', 'list');
  const id = 'usx-viz-legend-' + ++nextLegendId;
  return bindPart(legend, chart, ({ model, snapshot }) => {
    legend.replaceChildren();
    if (model.extent) {
      const patterned =
        model.type === 'grouped-bar' ||
        (model.type === 'area' && model.mode !== 'overlap') ||
        (model.type === 'histogram' && model.variant === 'histogram');
      if (
        model.type === 'heatmap' ||
        (model.type === 'map' && ['choropleth', 'regional'].includes(model.variant))
      ) {
        showLegendScale(legend, model);
      } else if (model.type === 'part-to-whole') {
        renderLegend(
          legend,
          model.rows.map(({ key, label }) => ({ id: key, label })),
          'fill',
          id
        );
      } else if (model.type === 'scatter') {
        renderLegend(legend, model.groups, model.variant === 'bubble' ? 'fill' : 'point', id);
      } else if (model.series.length > 1 || showSingleSeries) {
        renderLegend(
          legend,
          model.series,
          patterned || model.type === 'bar' ? 'fill' : model.type === 'dot' ? 'point' : 'line',
          id
        );
      }
    }
    legend.hidden = !legend.childElementCount;
    legend.setAttribute('aria-label', 'Legend for ' + snapshot.title);
  });
}

function showLegendScale(parent: HTMLElement, model: ChartModel) {
  if (!model.extent) return;
  const entry = appendElement(
    parent,
    'li',
    'usx-viz__scale-legend display-flex flex-wrap flex-align-center'
  );
  const [min, max] = model.extent;
  appendElement(entry, 'span', '', formatValue(model, min));
  const ramp = appendElement(entry, 'span', 'usx-viz__scale-ramp display-flex flex-align-center');
  for (const step of ['0%', '15%', '28%', '72%', '100%']) {
    const tile = appendElement(
      ramp,
      'span',
      'usx-viz__shade width-3 height-2 border-1px border-subtle'
    );
    tile.style.setProperty('--usx-viz-intensity', step);
  }
  appendElement(entry, 'span', '', formatValue(model, max));
}
