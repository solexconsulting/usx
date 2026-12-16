import { createChart, isChartController, type ChartController } from './controller.js';
import { appendElement } from './dom.js';
import type { ChartOptions } from './options.js';
import {
  mountChartAxisLabel,
  mountChartBody,
  mountChartCaption,
  mountChartDataDisclosure,
  mountChartEmptyState,
  mountChartExplorer,
  mountChartFigure,
  mountChartLegend,
  mountChartMapControls,
  type ChartDisclosurePart,
  type ChartPart,
} from './parts.js';
import { bindPart } from './components/part.js';
import { mountPlot } from './components/plot.js';
import type { ChartInteractionOptions } from './components/plot-interactions.js';
import { allLayers } from './rendering/layers.js';

export { createChart } from './controller.js';
export type {
  ChartController,
  ChartReading,
  ChartRow,
  ChartSelection,
  ChartSnapshot,
} from './controller.js';
export type * from './options.js';
export * from './parts.js';

export interface Chart extends ChartPart {
  readonly controller: ChartController;
  update(options: ChartOptions): void;
}

export interface ChartMountOptions extends ChartInteractionOptions {
  /** Show the keyboard explorer. Defaults to true. */
  explorer?: boolean;
  /** Show the View data disclosure. Defaults to true. */
  dataDisclosure?: boolean;
}

const mounted = new WeakSet<HTMLElement>();
const layersWithoutSelection = [...allLayers].filter((layer) => layer !== 'selection');

/** Mount the default accessible chart layout. Pass a controller to share it with custom parts. */
export function mountChart(
  host: HTMLElement,
  source: ChartOptions | ChartController,
  {
    explorer = true,
    dataDisclosure = true,
    selectOnClick = explorer,
    tooltip = explorer,
  }: ChartMountOptions = {}
): Chart {
  if (mounted.has(host)) throw new Error('This element already has a mounted USX chart.');
  const controller = isChartController(source) ? source : createChart(source);
  const figure = mountChartFigure(host, controller);
  const children: ChartPart[] = [figure];
  let disclosure: ChartDisclosurePart | undefined;
  if (!dataDisclosure) figure.element.tabIndex = -1;
  const focusFallback = () => disclosure?.summary ?? figure.element;

  function destroy() {
    if (!children.length) return;
    for (const child of children.reverse()) child.destroy();
    children.length = 0;
    mounted.delete(host);
  }

  try {
    children.push(mountChartCaption(figure.element, controller));
    const body = mountChartBody(figure.element);
    children.push(body);
    const visualArea = appendElement(body.element, 'div', 'usx-viz__visual-area');
    const visual = appendElement(visualArea, 'div', 'usx-viz__visual');
    children.push(
      bindPart(visual, controller, ({ snapshot }) => {
        const { activeElement } = visual.getRootNode() as Document | ShadowRoot;
        if (!snapshot.hasData && visual.contains(activeElement)) focusFallback().focus();
        visual.hidden = !snapshot.hasData;
      })
    );
    children.push(mountChartLegend(visual, controller));
    children.push(mountChartAxisLabel(visual, controller, { axis: 'value' }));
    const plot = mountPlot(
      visual,
      controller,
      {
        layers: explorer || selectOnClick ? undefined : layersWithoutSelection,
        selectOnClick,
        tooltip,
        decorative: true,
        mapControls: false,
        focusFallback,
      },
      { exposeMetricReading: !explorer }
    );
    children.push(plot);
    const mapControls = mountChartMapControls(visualArea, plot.mapNavigation, { focusFallback });
    visualArea.prepend(mapControls.element);
    children.push(mapControls);
    children.push(mountChartAxisLabel(visual, controller, { axis: 'category' }));
    children.push(mountChartEmptyState(body.element, controller));

    if (explorer) children.push(mountChartExplorer(body.element, controller, { focusFallback }));
    if (dataDisclosure) {
      disclosure = mountChartDataDisclosure(body.element, controller);
      children.push(disclosure);
    }
    mounted.add(host);
  } catch (error) {
    destroy();
    throw error;
  }

  return {
    element: figure.element,
    controller,
    update(options) {
      if (!children.length) throw new Error('This USX chart has been destroyed.');
      controller.update(options);
    },
    destroy,
  };
}
