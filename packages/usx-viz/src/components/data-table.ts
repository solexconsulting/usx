import { chartState, type ChartController } from '../controller.js';
import { appendElement } from '../dom.js';
import { bindPart, createPart, type ChartPart } from './part.js';

export function mountChartTableCaption(
  host: HTMLTableElement,
  chart: ChartController
): ChartPart<HTMLTableCaptionElement> {
  const caption = appendElement(host, 'caption', 'usx-viz__table-caption');
  host.prepend(caption);
  return bindPart(caption, chart, ({ snapshot }) => {
    const name = snapshot.title + ' data';
    caption.textContent = snapshot.type === 'bar' ? name : name + ' (' + snapshot.valueLabel + ')';
  });
}

export function mountChartTableHead(
  host: HTMLTableElement,
  chart: ChartController
): ChartPart<HTMLTableSectionElement> {
  const header = appendElement(host, 'thead', 'usx-viz__table-head');
  const firstBody = host.tBodies.item(0) ?? host.tFoot;
  if (firstBody) host.insertBefore(header, firstBody);
  return bindPart(header, chart, ({ snapshot }) => {
    header.replaceChildren();
    const row = header.insertRow();
    for (const label of snapshot.headers) {
      appendElement(row, 'th', 'usx-viz__column-heading', label).scope = 'col';
    }
  });
}

export function mountChartTableBody(
  host: HTMLTableElement,
  chart: ChartController
): ChartPart<HTMLTableSectionElement> {
  const body = appendElement(host, 'tbody', 'usx-viz__table-body');
  return bindPart(body, chart, ({ snapshot }) => {
    body.replaceChildren();
    for (const { label, cells } of snapshot.rows) {
      const row = body.insertRow();
      appendElement(row, 'th', 'usx-viz__row-heading', label).scope = 'row';
      for (const cell of cells) appendElement(row, 'td', 'usx-viz__table-value', cell);
    }
    if (!snapshot.rows.length) {
      const cell = body.insertRow().insertCell();
      cell.colSpan = snapshot.headers.length;
      cell.textContent = 'No data to display.';
    }
  });
}

export function mountChartTable(
  host: HTMLElement,
  chart: ChartController
): ChartPart<HTMLTableElement> {
  chartState(chart);
  const table = appendElement(
    host,
    'table',
    'usa-table usx-table usx-viz__table usx-viz-part width-full margin-0'
  );
  const caption = mountChartTableCaption(table, chart);
  const head = mountChartTableHead(table, chart);
  const body = mountChartTableBody(table, chart);
  return createPart(table, () => {
    for (const child of [caption, head, body]) child.destroy();
  });
}

export interface ChartTablePart extends ChartPart<HTMLDivElement> {
  readonly table: HTMLTableElement;
}

export function mountChartDataTable(host: HTMLElement, chart: ChartController): ChartTablePart {
  chartState(chart);
  const scroll = appendElement(
    host,
    'div',
    'usa-table-container--scrollable usx-viz__table-scroll usx-viz-part margin-y-1'
  );
  scroll.tabIndex = 0;
  scroll.setAttribute('role', 'region');
  const table = mountChartTable(scroll, chart);
  const view = bindPart(scroll, chart, ({ snapshot }) => {
    scroll.setAttribute('aria-label', snapshot.title + ' data');
  });
  return {
    ...createPart(scroll, () => {
      view.destroy();
      table.destroy();
    }),
    table: table.element,
  };
}

export interface ChartDisclosureOptions {
  open?: boolean;
  label?: string;
}

export interface ChartDisclosurePart extends ChartPart<HTMLDetailsElement> {
  readonly summary: HTMLElement;
}

export function mountChartDisclosure(
  host: HTMLElement,
  chart: ChartController,
  { open = false, label = 'View data' }: ChartDisclosureOptions = {}
): ChartDisclosurePart {
  const details = appendElement(
    host,
    'details',
    'usx-details usx-details--borderless usx-viz__details usx-viz-part margin-top-1'
  );
  details.open = open;
  const summary = appendElement(details, 'summary', 'usx-summary usx-viz__disclosure padding-y-1');
  appendElement(summary, 'span', 'usx-summary-text', label);
  const view = bindPart(details, chart, ({ snapshot }) => {
    summary.setAttribute('aria-label', label + ' for ' + snapshot.title);
  });
  return { ...view, summary };
}

export function mountChartDataDisclosure(
  host: HTMLElement,
  chart: ChartController,
  options?: ChartDisclosureOptions
): ChartDisclosurePart & { readonly table: HTMLTableElement } {
  const details = mountChartDisclosure(host, chart, options);
  const content = appendElement(details.element, 'div', 'usx-details__content');
  const data = mountChartDataTable(content, chart);
  return {
    ...createPart(details.element, () => {
      data.destroy();
      details.destroy();
    }),
    summary: details.summary,
    table: data.table,
  };
}
