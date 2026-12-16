import {
  observeChart,
  type ChartChange,
  type ChartController,
  type ChartState,
} from '../controller.js';

export interface ChartPart<T extends HTMLElement = HTMLElement> {
  readonly element: T;
  destroy(): void;
}

export function createPart<T extends HTMLElement>(
  getElement: T | (() => T),
  dispose?: () => void
): ChartPart<T> {
  const current = typeof getElement === 'function' ? getElement : () => getElement;
  let destroyed = false;
  return {
    get element() {
      return current();
    },
    destroy() {
      if (destroyed) return;
      destroyed = true;
      try {
        dispose?.();
      } finally {
        current().remove();
      }
    },
  };
}

export function bindPart<T extends HTMLElement>(
  node: T,
  chart: ChartController,
  update: (state: ChartState) => void,
  changes?: ChartChange
): ChartPart<T> {
  try {
    return createPart(node, observeChart(chart, update, changes));
  } catch (error) {
    node.remove();
    throw error;
  }
}
