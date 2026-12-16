import { renderMetricValue } from '../charts/metric/plot.js';
import type { ChartController } from '../controller.js';
import { appendElement } from '../dom.js';
import { bindPart, type ChartPart } from './part.js';

export function mountChartMetricValue(
  host: HTMLElement,
  chart: ChartController
): ChartPart<HTMLDivElement> {
  const reading = appendElement(host, 'div', 'usx-viz-part');
  return bindPart(reading, chart, ({ model }) => {
    reading.replaceChildren();
    reading.hidden = model.type !== 'metric';
    if (model.type === 'metric') renderMetricValue(reading, model);
  });
}
