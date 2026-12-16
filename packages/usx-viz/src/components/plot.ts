import { chartState, type ChartController } from '../controller.js';
import { appendElement } from '../dom.js';
import { createMapNavigation, type ChartMapNavigation } from '../charts/map/navigation.js';
import { allLayers, type ChartPlotLayer } from '../rendering/layers.js';
import { mountChartDataDisclosure, type ChartDisclosurePart } from './data-table.js';
import { mountChartMapControls } from './map-controls.js';
import { createPart, type ChartPart } from './part.js';
import { bindPlotInteractions, type ChartInteractionOptions } from './plot-interactions.js';
import { observePlot } from './plot-viewport.js';
import { mountChartEmptyState, mountChartNotes, mountChartSummary } from './text.js';

let nextPlotId = 0;

export interface ChartPlotOptions extends ChartInteractionOptions {
  /** Defaults to the current width of the plot host, in CSS pixels. */
  width?: number;
  /** Defaults to all layers the chart type provides. */
  layers?: readonly ChartPlotLayer[];
  /** Set when the plot's text and data are already available elsewhere in the layout. */
  decorative?: boolean;
  /** Set false to mount map navigation separately. Defaults to true. */
  mapControls?: boolean;
  /** Receives focus if a focused scrollable plot stops scrolling or becomes empty. */
  focusFallback?: () => HTMLElement | null;
}

export interface ChartPlotPart extends ChartPart<HTMLDivElement> {
  readonly viewport: HTMLDivElement;
  readonly mapNavigation: ChartMapNavigation;
}

export function mountChartPlot(
  host: HTMLElement,
  chart: ChartController,
  options?: ChartPlotOptions
): ChartPlotPart {
  return mountPlot(host, chart, options);
}

export function mountPlot(
  host: HTMLElement,
  chart: ChartController,
  {
    width,
    layers = [...allLayers],
    decorative = false,
    mapControls = true,
    tooltip,
    selectOnClick = decorative,
    focusFallback,
  }: ChartPlotOptions = {},
  { exposeMetricReading = false } = {}
): ChartPlotPart {
  chartState(chart);
  if (width !== undefined && (!Number.isFinite(width) || width < 1)) {
    throw new RangeError('Chart plot width must be at least one CSS pixel.');
  }
  if (layers.some((layer) => !allLayers.has(layer))) {
    throw new TypeError('Unsupported chart plot layer.');
  }

  const enabled = new Set(layers);
  const showPreview = tooltip ?? enabled.size === allLayers.size;
  const id = 'usx-viz-' + ++nextPlotId;
  const container = appendElement(host, 'div', 'usx-viz__plot-component usx-viz-part');
  const plot = appendElement(container, 'div', 'usx-viz__plot');
  const hint = appendElement(
    container,
    'p',
    'usx-viz__scroll-hint margin-top-1 margin-bottom-0',
    'Scroll to see more of the chart.'
  );
  hint.id = id + '-scroll-hint';
  hint.hidden = true;

  const children: ChartPart[] = [];
  let data: ChartDisclosurePart | undefined;
  let summary: HTMLParagraphElement | undefined;
  let interactions: ReturnType<typeof bindPlotInteractions> | undefined;
  let stopObserving: (() => void) | undefined;
  const getFocusFallback = () => focusFallback?.() ?? data?.summary ?? null;
  const map = createMapNavigation(() => interactions?.clearPreview());

  function destroy() {
    stopObserving?.();
    interactions?.destroy();
    for (const child of children) child.destroy();
    map.setCanvas();
  }

  try {
    if (!decorative) {
      const summaryPart = mountChartSummary(container, chart);
      summary = summaryPart.element;
      summary.id = id + '-summary';
      container.prepend(summary);
      children.push(
        summaryPart,
        mountChartEmptyState(container, chart),
        mountChartNotes(container, chart)
      );
      data = mountChartDataDisclosure(container, chart);
      children.push(data);
    }

    if (enabled.has('marks') && (showPreview || selectOnClick)) {
      interactions = bindPlotInteractions(container, plot, chart, {
        tooltip: showPreview,
        selectOnClick,
      });
    }

    if (mapControls) {
      const controls = mountChartMapControls(container, map.navigation, {
        focusFallback: getFocusFallback,
      });
      if (summary) summary.after(controls.element);
      else container.prepend(controls.element);
      children.push(controls);
    }

    stopObserving = observePlot(
      chart,
      { container, plot, hint, summary, exposeMetricReading, focusFallback: getFocusFallback },
      { id, width, layers: enabled, map, interactions }
    );

    return {
      ...createPart(container, destroy),
      viewport: plot,
      mapNavigation: map.navigation,
    };
  } catch (error) {
    destroy();
    container.remove();
    throw error;
  }
}
