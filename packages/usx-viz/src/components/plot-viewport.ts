import type { createMapNavigation } from '../charts/map/navigation.js';
import { drawPlot, type SelectionGuide } from '../charts/render.js';
import {
  chartState,
  observeChart,
  type ChartController,
  type ChartSnapshot,
} from '../controller.js';
import type { Model } from '../model.js';
import { axisTextScale } from '../rendering/axes.js';
import type { PlotLayers } from '../rendering/layers.js';
import { setMarkHighlight } from '../rendering/selection.js';
import type { bindPlotInteractions } from './plot-interactions.js';

interface PlotViewport {
  container: HTMLDivElement;
  plot: HTMLDivElement;
  hint: HTMLParagraphElement;
  summary?: HTMLParagraphElement;
  exposeMetricReading: boolean;
  focusFallback: () => HTMLElement | null;
}

interface PlotRendering {
  id: string;
  width?: number;
  layers: PlotLayers;
  map: ReturnType<typeof createMapNavigation>;
  interactions?: ReturnType<typeof bindPlotInteractions>;
}

function scrollsHorizontally(model: Model): boolean {
  return (
    model.type === 'heatmap' ||
    ((model.type === 'bar' || model.type === 'grouped-bar') && model.orientation === 'vertical')
  );
}

function describePlot(
  viewport: PlotViewport,
  { hasData, title, type }: ChartSnapshot,
  hadFocus: boolean
) {
  const { plot, hint, summary, exposeMetricReading, focusFallback } = viewport;
  const overflows =
    hasData &&
    plot.classList.contains('usx-viz__plot--scroll') &&
    plot.scrollWidth > plot.clientWidth;

  hint.hidden = !overflows;
  if (overflows) {
    plot.tabIndex = 0;
    plot.removeAttribute('aria-hidden');
    plot.setAttribute('role', 'region');
    plot.setAttribute('aria-label', 'Scrollable plot for ' + title);
    plot.setAttribute('aria-describedby', summary ? hint.id + ' ' + summary.id : hint.id);
    return;
  }

  if (hadFocus) focusFallback()?.focus();
  plot.removeAttribute('tabindex');

  if (summary) {
    plot.setAttribute('role', 'img');
    plot.setAttribute('aria-label', title);
    plot.setAttribute('aria-describedby', summary.id);
  } else {
    if (exposeMetricReading && type === 'metric') plot.removeAttribute('aria-hidden');
    else plot.setAttribute('aria-hidden', 'true');
    plot.removeAttribute('role');
    plot.removeAttribute('aria-label');
    plot.removeAttribute('aria-describedby');
  }
}

export function observePlot(
  chart: ChartController,
  viewport: PlotViewport,
  { id, width, layers, map, interactions }: PlotRendering
): () => void {
  const state = chartState(chart);
  const { container, plot, summary } = viewport;
  let drawnModel: Model | undefined;
  let guide: SelectionGuide | undefined;
  let viewportWidth = -1;
  let textScale = 1;
  let observedLabel: SVGTextElement | null = null;
  let labelLength: number | undefined;

  const Resize = plot.ownerDocument.defaultView?.ResizeObserver;
  const observer = Resize ? new Resize(redrawAfterResize) : undefined;

  function highlightSelection() {
    const point = state.point;
    if (!layers.has('selection') || !point) return;

    const { row, series } = point;
    const observation = '[data-viz-row="' + row + '"][data-viz-series="' + series + '"]';
    const group = '[data-viz-group="' + row + '"]';
    for (const mark of plot.querySelectorAll('[data-viz-selected]')) {
      setMarkHighlight(mark, 'selected', false);
    }
    for (const mark of plot.querySelectorAll(observation + ', ' + group)) {
      setMarkHighlight(mark, 'selected', true);
    }
    guide?.(row, series);
  }

  function redraw(preserveMapView = false) {
    const { activeElement } = plot.getRootNode() as Document | ShadowRoot;
    const { hasData } = state.snapshot;
    if (!summary) container.hidden = !hasData;
    plot.hidden = !hasData;
    interactions?.clearPreview();

    viewportWidth = plot.clientWidth;
    textScale = axisTextScale(plot);
    const renderedWidth = width ?? viewportWidth;
    if (observedLabel) observer?.unobserve(observedLabel);

    plot.replaceChildren();
    const drawing =
      renderedWidth > 0 && state.model.extent
        ? drawPlot(plot, state.model, renderedWidth, id, layers)
        : undefined;
    guide = typeof drawing === 'function' ? drawing : undefined;

    for (const svg of plot.querySelectorAll('svg')) svg.setAttribute('aria-hidden', 'true');
    interactions?.afterDraw();
    map.setCanvas(typeof drawing === 'object' ? drawing : undefined, preserveMapView);
    highlightSelection();
    describePlot(viewport, state.snapshot, activeElement === plot);

    observedLabel = plot.querySelector('svg text:not(:empty)');
    labelLength = observedLabel?.getComputedTextLength();
    if (observedLabel) observer?.observe(observedLabel);
  }

  function redrawAfterResize() {
    if (
      plot.clientWidth !== viewportWidth ||
      axisTextScale(plot) !== textScale ||
      observedLabel?.getComputedTextLength() !== labelLength
    ) {
      redraw(true);
    }
  }

  function onChartChange({ model }: { model: Model }) {
    if (model === drawnModel) {
      highlightSelection();
      interactions?.clearPreview();
      return;
    }

    drawnModel = model;
    const scrollable = scrollsHorizontally(model);
    plot.classList.toggle('usx-viz__plot--scroll', scrollable);
    plot.classList.toggle('usx-overflow-x-auto', scrollable);
    redraw();
  }

  let unsubscribe: (() => void) | undefined;
  try {
    unsubscribe = observeChart(chart, onChartChange, 'snapshot');
    observer?.observe(plot);
  } catch (error) {
    observer?.disconnect();
    unsubscribe?.();
    throw error;
  }

  return () => {
    observer?.disconnect();
    unsubscribe?.();
  };
}
