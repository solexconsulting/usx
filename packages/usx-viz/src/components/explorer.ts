import type { ChartController, ChartSnapshot } from '../controller.js';
import { appendElement } from '../dom.js';
import { bindPart, createPart, type ChartPart } from './part.js';

export interface ChartSelectOptions {
  dimension: 'row' | 'series';
}

export interface ChartStepOptions {
  direction: 'previous' | 'next';
}

export interface ChartControlsOptions {
  focusFallback?: () => HTMLElement | null;
}

export interface ChartExplorerOptions extends ChartControlsOptions {
  reading?: boolean;
}

export function mountChartSelect(
  host: HTMLElement,
  chart: ChartController,
  { dimension }: ChartSelectOptions
): ChartPart<HTMLLabelElement> & { readonly input: HTMLSelectElement } {
  const label = appendElement(
    host,
    'label',
    'usa-label usx-label usx-viz__field usx-viz-part minw-0 margin-0'
  );
  const text = appendElement(label, 'span', 'usx-viz__field-label');
  const input = appendElement(label, 'select', 'usa-select usx-select usx-viz__select maxw-none');
  let choices: ChartSnapshot['rows'] | ChartSnapshot['series'] | undefined;
  const view = bindPart(
    label,
    chart,
    ({ snapshot, point }) => {
      const items = dimension === 'row' ? snapshot.rows : snapshot.series;
      if (items !== choices) {
        choices = items;
        text.textContent = dimension === 'row' ? snapshot.rowLabel : 'Series';
        input.replaceChildren();
        for (const [index, { label }] of items.entries()) {
          appendElement(input, 'option', '', label).value = String(index);
        }
      }
      input.selectedIndex = point?.[dimension] ?? -1;
      input.setAttribute('aria-disabled', String(!point));
    },
    'snapshot'
  );

  function select() {
    const { rows, series, selection } = chart.getSnapshot();
    const index = input.selectedIndex;
    if (index < 0 || !selection) return;
    chart.select(
      dimension === 'row'
        ? { ...selection, rowKey: rows[index].key }
        : { ...selection, seriesId: series[index].id }
    );
  }
  input.addEventListener('change', select);
  return {
    element: label,
    input,
    destroy() {
      input.removeEventListener('change', select);
      view.destroy();
    },
  };
}

export function mountChartStepButton(
  host: HTMLElement,
  chart: ChartController,
  { direction }: ChartStepOptions
): ChartPart<HTMLButtonElement> {
  const previous = direction === 'previous';
  const text = previous ? 'Previous' : 'Next';
  const button = appendElement(
    host,
    'button',
    'usa-button usa-button--outline usx-button usx-viz__step usx-viz-part margin-0',
    text
  );
  button.type = 'button';
  const view = bindPart(
    button,
    chart,
    ({ snapshot, point }) => {
      button.setAttribute('aria-label', text + ' ' + snapshot.rowLabel.toLowerCase());
      const disabled =
        !point || (previous ? point.row === 0 : point.row === snapshot.rows.length - 1);
      button.setAttribute('aria-disabled', String(disabled));
    },
    'snapshot'
  );

  function step() {
    const { rows, selection } = chart.getSnapshot();
    if (!selection) return;
    const index = rows.findIndex(({ key }) => key === selection.rowKey);
    const row = rows[index + (previous ? -1 : 1)];
    if (row) chart.select({ rowKey: row.key, seriesId: selection.seriesId });
  }
  button.addEventListener('click', step);
  return createPart(button, () => {
    button.removeEventListener('click', step);
    view.destroy();
  });
}

export function mountChartReading(
  host: HTMLElement,
  chart: ChartController
): ChartPart<HTMLParagraphElement> {
  const status = appendElement(
    host,
    'p',
    'usx-viz__reading usx-viz-part margin-top-2 margin-bottom-0 padding-top-1 border-top-1px border-subtle'
  );
  status.setAttribute('role', 'status');
  status.setAttribute('aria-atomic', 'true');
  return bindPart(
    status,
    chart,
    ({ snapshot }) => {
      const reading = snapshot.reading;
      if (status.textContent === (reading ? reading.label + reading.value : '')) return;
      status.replaceChildren();
      if (!reading) return;
      status.append(reading.label);
      appendElement(status, 'strong', 'usx-viz__reading-value', reading.value);
    },
    'snapshot'
  );
}

export function mountChartControls(
  host: HTMLElement,
  chart: ChartController,
  { focusFallback }: ChartControlsOptions = {}
): ChartPart<HTMLFieldSetElement> {
  const controls = appendElement(
    host,
    'fieldset',
    'usa-fieldset usx-fieldset usx-viz__controls usx-viz-part minw-0'
  );
  appendElement(
    controls,
    'legend',
    'usa-legend usx-legend usx-viz__explorer-heading margin-bottom-1',
    'Explore chart'
  );
  const fields = appendElement(controls, 'div', 'usx-viz__fields');
  const row = mountChartSelect(fields, chart, { dimension: 'row' });
  const series = mountChartSelect(fields, chart, { dimension: 'series' });
  const nav = appendElement(
    controls,
    'div',
    'usx-viz__step-controls display-flex flex-wrap margin-top-1'
  );
  const previous = mountChartStepButton(nav, chart, { direction: 'previous' });
  const next = mountChartStepButton(nav, chart, { direction: 'next' });
  const view = bindPart(controls, chart, ({ snapshot }) => {
    const { activeElement } = controls.getRootNode() as Document | ShadowRoot;
    if (!snapshot.rows.length && controls.contains(activeElement)) focusFallback?.()?.focus();
    else if (
      (snapshot.series.length < 2 && series.element.contains(activeElement)) ||
      (snapshot.rows.length < 2 && nav.contains(activeElement))
    )
      row.input.focus();
    controls.hidden = !snapshot.rows.length;
    series.element.hidden = snapshot.series.length < 2;
    nav.hidden = snapshot.rows.length < 2;
  });
  return createPart(controls, () => {
    view.destroy();
    for (const child of [row, series, previous, next]) child.destroy();
  });
}

export function mountChartExplorer(
  host: HTMLElement,
  chart: ChartController,
  { reading = true, focusFallback }: ChartExplorerOptions = {}
): ChartPart<HTMLDivElement> {
  const panel = appendElement(host, 'div', 'usx-viz__explorer usx-viz-part margin-top-3');
  const controls = mountChartControls(panel, chart, { focusFallback });
  const status = reading ? mountChartReading(panel, chart) : undefined;
  const view = bindPart(panel, chart, ({ snapshot }) => {
    panel.hidden = !snapshot.rows.length;
  });
  return createPart(panel, () => {
    view.destroy();
    controls.destroy();
    status?.destroy();
  });
}
