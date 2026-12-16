import { chartReading, chartState, type ChartController } from '../controller.js';
import { appendElement } from '../dom.js';
import { setMarkHighlight } from '../rendering/selection.js';

export interface ChartInteractionOptions {
  /** Show the hover preview above the plot. Enabled by default when all plot layers are mounted. */
  tooltip?: boolean;
  /** Select a mark on click or tap when equivalent keyboard controls are available. */
  selectOnClick?: boolean;
}

const markSelector = '[data-viz-row][data-viz-series]';
const svgNamespace = 'http://www.w3.org/2000/svg';

export function bindPlotInteractions(
  container: HTMLElement,
  plot: HTMLElement,
  chart: ChartController,
  { tooltip: showPreview, selectOnClick }: ChartInteractionOptions
) {
  const state = chartState(chart);
  const doc = plot.ownerDocument;
  const view = doc.defaultView;
  const events = new AbortController();
  const marksByHitTarget = new WeakMap<Element, SVGPathElement>();
  const preview = showPreview
    ? appendElement(
        container,
        'div',
        'usx-viz__preview margin-bottom-05 overflow-hidden text-no-wrap'
      )
    : undefined;
  let active: Element | undefined;
  let dismissed: Element | undefined;

  if (preview) {
    preview.setAttribute('aria-hidden', 'true');
    plot.before(preview);
  }

  function markAt(event: MouseEvent) {
    const { target, clientX, clientY } = event;
    if (!view || !(target instanceof view.Element) || !plot.contains(target)) return;
    const hitMark = marksByHitTarget.get(target);
    if (!hitMark) return target.closest(markSelector) ?? undefined;

    const root = plot.getRootNode() as Document | ShadowRoot;
    let nearest = hitMark;
    let nearestDistance = Infinity;
    for (const candidate of root.elementsFromPoint(clientX, clientY)) {
      const mark = marksByHitTarget.get(candidate);
      if (!mark) continue;
      const { x, y, width, height } = candidate.getBoundingClientRect();
      const distance = (clientX - x - width / 2) ** 2 + (clientY - y - height / 2) ** 2;
      if (distance < nearestDistance) {
        nearest = mark;
        nearestDistance = distance;
      }
    }
    return nearest;
  }

  function pointOf(mark: Element) {
    const row = Number(mark.getAttribute('data-viz-row'));
    const series = Number(mark.getAttribute('data-viz-series'));
    return { row, series };
  }

  function clearPreview() {
    if (active) setMarkHighlight(active, 'hovered', false);
    active = undefined;
    dismissed = undefined;
    if (preview) {
      preview.hidden = !state.snapshot.hasData;
      preview.textContent = '';
    }
  }

  function enterMark(event: PointerEvent) {
    if (!preview || event.pointerType === 'touch') return;
    const mark = markAt(event);
    if (mark !== dismissed) dismissed = undefined;
    if (!mark || mark === active || mark === dismissed) return;
    if (active) setMarkHighlight(active, 'hovered', false);
    active = mark;
    setMarkHighlight(mark, 'hovered', true);
    const { label, value } = chartReading(state.model, pointOf(mark));
    preview.textContent = label + value;
  }

  function dismissPreview(event: KeyboardEvent) {
    if (event.key !== 'Escape' || !active) return;
    const mark = active;
    clearPreview();
    dismissed = mark;
  }

  function select(event: MouseEvent) {
    const mark = markAt(event);
    if (!mark) return;
    const { row, series } = pointOf(mark);
    chart.select({
      rowKey: state.snapshot.rows[row].key,
      seriesId: state.snapshot.series[series].id,
    });
    if (active) clearPreview();
    dismissed = mark;
  }

  const { signal } = events;
  if (selectOnClick) {
    plot.classList.add('usx-viz__plot--selectable');
    plot.addEventListener('click', select, { signal });
  }
  if (preview) {
    plot.addEventListener('pointerover', enterMark, { signal });
    plot.addEventListener('pointermove', enterMark, { signal });
    container.addEventListener('pointerleave', clearPreview, { signal });
    doc.addEventListener('keydown', dismissPreview, { signal });
  }

  return {
    clearPreview,
    afterDraw() {
      // Curves hide unselected observations visually. Keep a pointer target at each sampled value.
      for (const mark of plot.querySelectorAll<SVGPathElement>(
        'path.usx-viz__mark--on-selection'
      )) {
        const hit = doc.createElementNS(svgNamespace, 'circle');
        hit.setAttribute('class', 'usx-viz__observation-hit');
        hit.setAttribute('r', '10');
        hit.setAttribute('fill', 'none');
        hit.setAttribute('pointer-events', 'visibleFill');
        hit.setAttribute('transform', mark.getAttribute('transform') ?? '');
        mark.after(hit);
        marksByHitTarget.set(hit, mark);
      }
    },
    destroy() {
      events.abort();
      preview?.remove();
    },
  };
}
