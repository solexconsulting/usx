import {
  chartState,
  observeChart,
  type ChartController,
  type ChartSnapshot,
} from '../controller.js';
import { appendElement } from '../dom.js';
import type { Model } from '../model.js';
import { bindPart, createPart, type ChartPart } from './part.js';

export function mountChartFigure(
  host: HTMLElement,
  chart: ChartController
): ChartPart<HTMLElement> {
  chartState(chart);
  const figure = appendElement(host, 'figure', 'usx-viz minw-0 margin-0');
  return bindPart(figure, chart, ({ snapshot }) =>
    figure.setAttribute('aria-label', snapshot.title)
  );
}

export function mountChartBody(host: HTMLElement): ChartPart<HTMLDivElement> {
  return createPart(appendElement(host, 'div', 'usx-viz__body usx-viz-part minw-0'));
}

function headingTag(level: ChartSnapshot['headingLevel']) {
  return `h${level}` as const;
}

export function mountChartTitle(
  host: HTMLElement,
  chart: ChartController
): ChartPart<HTMLHeadingElement> {
  const className = 'usx-viz__title usx-viz-part margin-0';
  let title = appendElement(host, headingTag(chartState(chart).snapshot.headingLevel), className);
  const unsubscribe = observeChart(chart, ({ snapshot }) => {
    const tag = headingTag(snapshot.headingLevel);
    if (title.localName !== tag) {
      const heading = host.ownerDocument.createElement(tag);
      heading.className = className;
      title.replaceWith(heading);
      title = heading;
    }
    title.textContent = snapshot.title;
  });
  return createPart(() => title, unsubscribe);
}

export function mountChartSummary(
  host: HTMLElement,
  chart: ChartController
): ChartPart<HTMLParagraphElement> {
  const summary = appendElement(
    host,
    'p',
    'usx-viz__summary usx-viz-part measure-4 margin-top-1 margin-bottom-0'
  );
  return bindPart(summary, chart, ({ snapshot }) => {
    summary.textContent = snapshot.summary;
  });
}

export function mountChartNotes(
  host: HTMLElement,
  chart: ChartController
): ChartPart<HTMLUListElement> {
  const notes = appendElement(
    host,
    'ul',
    'usx-viz__notes usx-viz-part margin-top-1 margin-bottom-0 padding-left-2'
  );
  return bindPart(notes, chart, ({ snapshot }) => {
    notes.replaceChildren();
    for (const note of snapshot.notes) appendElement(notes, 'li', '', note);
    notes.hidden = !snapshot.notes.length;
  });
}

export function mountChartCaption(
  host: HTMLElement,
  chart: ChartController
): ChartPart<HTMLElement> {
  chartState(chart);
  const caption = appendElement(
    host,
    host.localName === 'figure' ? 'figcaption' : 'div',
    'usx-viz__caption usx-viz-part'
  );
  const title = mountChartTitle(caption, chart);
  const summary = mountChartSummary(caption, chart);
  const notes = mountChartNotes(caption, chart);
  return createPart(caption, () => {
    for (const child of [title, summary, notes]) child.destroy();
  });
}

export interface ChartAxisLabelOptions {
  axis: 'value' | 'category';
}

function categoryAxisLabel(model: Model) {
  switch (model.type) {
    case 'bar':
    case 'grouped-bar':
      return model.orientation === 'vertical' ? model.rowLabel : '';
    case 'line':
    case 'area':
    case 'histogram':
      return model.rowLabel;
    case 'scatter':
      return model.xLabel;
    default:
      return '';
  }
}

export function mountChartAxisLabel(
  host: HTMLElement,
  chart: ChartController,
  { axis }: ChartAxisLabelOptions
): ChartPart<HTMLDivElement> {
  const category = axis === 'category';
  const label = appendElement(
    host,
    'div',
    'usx-viz__axis-label usx-viz-part' +
      (category ? ' usx-viz__axis-label--category text-center' : ' margin-bottom-1')
  );
  return bindPart(label, chart, ({ model }) => {
    const percent =
      (model.type === 'grouped-bar' || model.type === 'area') && model.mode === 'percent';
    const value = percent ? 'Share of total' : model.valueLabel;
    label.textContent = category ? categoryAxisLabel(model) : value;
    label.hidden = !label.textContent;
  });
}

export function mountChartEmptyState(
  host: HTMLElement,
  chart: ChartController
): ChartPart<HTMLParagraphElement> {
  const text = appendElement(
    host,
    'p',
    'usx-viz__empty usx-viz-part',
    'No values are available to chart.'
  );
  return bindPart(text, chart, ({ snapshot }) => {
    text.hidden = snapshot.hasData;
  });
}
