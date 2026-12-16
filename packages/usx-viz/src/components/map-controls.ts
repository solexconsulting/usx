import { select } from 'd3';
import type { ChartMapNavigation } from '../charts/map/navigation.js';
import { appendElement } from '../dom.js';
import { createPart, type ChartPart } from './part.js';

export interface ChartMapControlsOptions {
  focusFallback?: () => HTMLElement | null;
}

type MapControlIcon =
  | 'zoom_in'
  | 'zoom_out'
  | 'arrow_upward'
  | 'arrow_downward'
  | 'arrow_back'
  | 'arrow_forward';

function appendMapIcon(button: HTMLButtonElement, icon: MapControlIcon) {
  const view = button.ownerDocument.defaultView as (Window & { usxBaseUrl?: string }) | null;
  const base = (view?.usxBaseUrl || '/').replace(/\/+$/, '');
  select(button)
    .append('svg')
    .attr('class', 'usa-icon usx-icon usa-icon--size-2')
    .attr('aria-hidden', 'true')
    .attr('focusable', 'false')
    .attr('role', 'img')
    .append('use')
    .attr('href', `${base}/img/sprite.svg#${icon}`);
}

export function mountChartMapControls(
  host: HTMLElement,
  navigation: ChartMapNavigation,
  { focusFallback }: ChartMapControlsOptions = {}
): ChartPart<HTMLFieldSetElement> {
  const controls = appendElement(
    host,
    'fieldset',
    'usa-fieldset usx-fieldset usx-viz__map-controls usx-viz-part minw-0'
  );
  const label = 'Map navigation';
  controls.setAttribute('aria-label', label);
  appendElement(
    controls,
    'legend',
    'usa-legend usx-legend usx-viz__map-legend display-none tablet:display-block margin-bottom-1',
    label
  );
  const tools = appendElement(
    controls,
    'div',
    'usx-viz__map-tools display-flex flex-wrap flex-align-center'
  );
  const actions = new AbortController();

  function segmentedGroup(label: string) {
    const group = appendElement(
      tools,
      'ul',
      'usa-button-group usa-button-group--segmented usx-button-group'
    );
    group.setAttribute('role', 'list');
    group.setAttribute('aria-label', label);
    return group;
  }

  function addButton(
    group: HTMLUListElement,
    label: string,
    icon: MapControlIcon,
    action: () => void
  ) {
    const item = appendElement(group, 'li', 'usa-button-group__item margin-y-0');
    const node = appendElement(
      item,
      'button',
      'usa-button usa-button--outline usx-button padding-1'
    );
    node.type = 'button';
    node.setAttribute('aria-label', label);
    node.title = label;
    appendMapIcon(node, icon);
    node.addEventListener(
      'click',
      () => {
        if (node.getAttribute('aria-disabled') !== 'true') action();
      },
      { signal: actions.signal }
    );
    return node;
  }

  const zoomGroup = segmentedGroup('Zoom');
  const zoomIn = addButton(zoomGroup, 'Zoom in', 'zoom_in', () => navigation.zoomIn());
  const zoomOut = addButton(zoomGroup, 'Zoom out', 'zoom_out', () => navigation.zoomOut());
  const panGroup = segmentedGroup('Pan');
  const panButtons = {
    up: addButton(panGroup, 'Pan up', 'arrow_upward', () => navigation.pan('up')),
    down: addButton(panGroup, 'Pan down', 'arrow_downward', () => navigation.pan('down')),
    left: addButton(panGroup, 'Pan left', 'arrow_back', () => navigation.pan('left')),
    right: addButton(panGroup, 'Pan right', 'arrow_forward', () => navigation.pan('right')),
  };

  function setAvailable(button: HTMLButtonElement, available: boolean) {
    button.setAttribute('aria-disabled', String(!available));
    button.tabIndex = available ? 0 : -1;
  }

  function sync() {
    const view = navigation.getView();
    const { activeElement } = controls.getRootNode() as Document | ShadowRoot;
    if (!view && controls.contains(activeElement)) focusFallback?.()?.focus();
    controls.hidden = !view;
    if (!view) return;
    setAvailable(zoomIn, view.canZoomIn);
    setAvailable(zoomOut, view.canZoomOut);
    for (const direction of ['up', 'down', 'left', 'right'] as const) {
      setAvailable(panButtons[direction], view.canPan[direction]);
    }
  }

  const unsubscribe = navigation.subscribe(sync);
  sync();
  return createPart(controls, () => {
    unsubscribe();
    actions.abort();
  });
}
