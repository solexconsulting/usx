import { enhancementDisabled } from '../../../usx/src/js/enhancement.mjs';

const eventName = 'usx:pagination:page-change';
const pagerSelector = '.usx-pagination, .usx-pagination__nav, .usx-pagination__step-options';
const listeners = new WeakMap();
const handledEvents = new WeakSet();

function connect(root) {
  const pagerFor = (target) => {
    const pager = target.closest?.('.usx-pagination') || target.closest?.(pagerSelector);
    if (!pager || !root.contains(pager) || enhancementDisabled(pager) ||
      pager.matches('.usx-data-table__pagination')) return null;
    return pager;
  };
  const request = (pager, page, pageSize) => pager.dispatchEvent(new CustomEvent(eventName, {
    bubbles: true, cancelable: true, detail: { page, pageSize },
  }));

  const click = (event) => {
    if (event.defaultPrevented || handledEvents.has(event)) return;
    const link = event.target.closest?.('a[data-usx-pagination-page]');
    const pager = link && pagerFor(link);
    if (!pager) return;
    handledEvents.add(event);
    const page = Number(link.dataset.usxPaginationPage);
    if (!Number.isInteger(page) || page < 1 || link.getAttribute('aria-disabled') === 'true') {
      event.preventDefault();
      return;
    }
    const href = link.getAttribute('href')?.trim();
    const hasUrl = Boolean(href && href !== '#');
    if (hasUrl && (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)) return;
    const nav = link.closest('.usx-pagination__nav');
    const pageSize = Number(nav?.dataset.usxPaginationPageSize ?? pager.dataset.usxPaginationPageSize) || 10;
    if (!request(pager, page, pageSize) || !hasUrl) event.preventDefault();
  };

  const change = (event) => {
    if (handledEvents.has(event) || !event.target.matches?.('.usx-pagination__step-options select')) return;
    const pager = pagerFor(event.target);
    const pageSize = Number(event.target.value);
    if (pager && Number.isInteger(pageSize) && pageSize > 0) {
      handledEvents.add(event);
      request(pager, 1, pageSize);
    }
  };

  root.addEventListener('click', click);
  root.addEventListener('change', change);
  return () => {
    root.removeEventListener('click', click);
    root.removeEventListener('change', change);
  };
}

const pagination = {
  init(root = document.body) {
    // Delegate from the supplied root so replacing its rendered contents needs no re-init.
    if (listeners.has(root)) return;
    const remove = connect(root);
    listeners.set(root, remove);
  },
  on(root = document.body) { pagination.init(root); },
  off(root = document.body) {
    listeners.get(root)?.();
    listeners.delete(root);
  },
};

export default pagination;
