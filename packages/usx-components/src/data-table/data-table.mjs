// Progressive enhancement shared by React, Django, and static USX data tables.
import { enhancementDisabled } from '../../../usx/src/js/enhancement.mjs';
const instances = new WeakMap();
const observers = new WeakMap();
const selector = '[data-usx-data-table]';

function roots(root) {
  return [...(root.matches?.(selector) ? [root] : []), ...root.querySelectorAll(selector)];
}

function enhance(shell, previousState = null) {
  if (instances.has(shell) || enhancementDisabled(shell)) return;
  const table = shell.querySelector('table.usx-data-table');
  if (!table) return;
  const rows = [...table.querySelectorAll('tbody .usx-data-table__row')];
  const selectAll = table.querySelector('thead input[type="checkbox"]');
  const caption = table.querySelector('caption')?.textContent.trim() || 'Data table';
  const head = [...table.querySelectorAll('thead th')];
  const restoredAttributes = new Map();
  const restoredProperties = new Map();
  const restoredHtml = new Map();
  const rememberAttribute = (element, name) => {
    if (!element) return;
    if (!restoredAttributes.has(element)) restoredAttributes.set(element, new Map());
    const attributes = restoredAttributes.get(element);
    if (!attributes.has(name)) attributes.set(name, element.getAttribute(name));
  };
  const rememberProperty = (element, name) => {
    if (!element) return;
    if (!restoredProperties.has(element)) restoredProperties.set(element, new Map());
    const properties = restoredProperties.get(element);
    if (!properties.has(name)) properties.set(name, element[name]);
  };
  const rememberHtml = (element) => {
    if (element && !restoredHtml.has(element)) restoredHtml.set(element, element.innerHTML);
  };
  const setAttribute = (element, name, value) => {
    if (!element) return;
    rememberAttribute(element, name);
    if (value === null) element.removeAttribute(name);
    else element.setAttribute(name, value);
  };
  const setHidden = (element, value) => setAttribute(element, 'hidden', value ? '' : null);
  const setClass = (element, name, value) => {
    if (!element || element.classList.contains(name) === value) return;
    rememberAttribute(element, 'class');
    element.classList.toggle(name, value);
  };
  const setChecked = (input, value) => {
    if (!input) return;
    rememberProperty(input, 'checked');
    input.checked = value;
  };
  const setValue = (input, value) => {
    if (!input) return;
    rememberProperty(input, 'value');
    input.value = value;
  };
  const setText = (element, value) => {
    if (!element) return;
    rememberHtml(element);
    element.textContent = value;
  };
  const originalChildren = new Map([...table.tBodies].map((body) => [body, [...body.childNodes]]));
  const injectedPageItems = new Set();
  const live = shell.ownerDocument.createElement('div');
  live.className = 'usa-sr-only';
  live.setAttribute('aria-live', 'polite');
  shell.append(live);

  const toolbar = shell.querySelector('.usx-data-table__toolbar');
  const searchInput = toolbar?.querySelector('input.usa-input.usx-input');
  const searchMarkup = shell.dataset.searchQuery ?? '';
  const searchValue = previousState?.searchMarkup === searchMarkup && previousState?.searchInput !== searchInput
    ? previousState.searchValue : undefined;
  if (searchInput && searchValue !== undefined) setValue(searchInput, searchValue);
  if (searchInput && previousState && searchMarkup !== previousState.searchMarkup && searchMarkup !== previousState.lastEmittedQuery)
    setValue(searchInput, searchMarkup);
  let query = searchInput?.value.trim().toLocaleLowerCase() || '';
  let lastEmittedQuery = previousState?.lastEmittedQuery ?? searchMarkup;
  let page = Math.max(1, Number(shell.dataset.currentPage) || 1);
  let pageSize = Math.max(1, Number(shell.dataset.pageSize) || 10);
  const requestedDirection = shell.dataset.initialSortDirection;
  const initialSortKey = ['asc', 'desc'].includes(requestedDirection) ? shell.dataset.initialSortKey : null;
  let sortIndex = initialSortKey
    ? head.findIndex((header) => header.dataset.columnKey === initialSortKey && header.hasAttribute('data-usx-sortable'))
    : -1;
  let sortDirection = sortIndex < 0 ? 0 : requestedDirection === 'desc' ? -1 : 1;
  const originalOrder = new Map(rows.map((row, index) => [row, index]));
  const serverTotal = Number(shell.dataset.totalCount);
  const serverSide = shell.hasAttribute('data-total-count') && Number.isFinite(serverTotal);
  const selectedMarkup = shell.getAttribute('data-selected-keys');
  let selection;
  try {
    selection = previousState && previousState.selectedMarkup === selectedMarkup
      ? new Set(previousState.selection)
      : new Set(JSON.parse(selectedMarkup || '[]').map(String));
  } catch {
    selection = new Set();
  }
  const rowSelectionMarkup = previousState?.rowSelectionMarkup ?? new WeakMap();
  rows.forEach((row) => {
    const selected = row.getAttribute('data-selected');
    if (selected !== null && rowSelectionMarkup.get(row) !== selected) {
      const key = String(row.dataset.rowKey ?? row.querySelector('.usx-data-table__cell--selection input')?.value ?? '');
      if (selected === 'true') selection.add(key);
      else selection.delete(key);
    }
    rowSelectionMarkup.set(row, selected);
    const input = row.querySelector('.usx-data-table__cell--selection input');
    if (input) setChecked(input, selection.has(String(row.dataset.rowKey ?? input.value)));
    setClass(row, 'usx-data-table__row--selected', selection.has(String(row.dataset.rowKey ?? input?.value ?? '')));
  });
  const pager = shell.hasAttribute('data-paginate') ? shell.querySelector('.usx-pagination') : null;
  const summary = pager?.querySelector('.usx-pagination__summary');
  const previous = pager?.querySelector('.usa-pagination__previous-page');
  const next = pager?.querySelector('.usa-pagination__next-page');
  let empty;
  const listeners = [];
  let selfObserver;
  const observationOptions = {
    childList: true, subtree: true, attributes: true,
    attributeFilter: ['data-total-count', 'data-current-page', 'data-page-size',
      'data-initial-sort-key', 'data-initial-sort-direction', 'data-selected-keys',
      'data-search-query', 'data-search-debounce', 'data-item-singular', 'data-item-plural',
      'data-selected', 'data-expanded'],
  };
  const pauseObservation = (action) => {
    selfObserver?.disconnect();
    try { return action(); }
    finally { if (selfObserver) selfObserver.observe(shell, observationOptions); }
  };
  let searchTimer;
  let searchFocused = previousState?.searchFocused ?? false;
  let searchSelection = previousState?.searchSelection ?? null;
  const listen = (element, type, handler) => {
    element.addEventListener(type, handler);
    listeners.push(() => element.removeEventListener(type, handler));
  };
  const emit = (name, detail) => shell.dispatchEvent(new CustomEvent(`usx:data-table:${name}`, {
    bubbles: true, detail,
  }));

  const valueAt = (row, index, key) => {
    const cell = key
      ? [...row.cells].find((item) => item.dataset.columnKey === key)
      : row.cells[index];
    return cell?.getAttribute('data-sort-value') ?? cell?.textContent?.trim() ?? '';
  };
  const collectBlocks = () => {
    const blocks = [];
    for (const body of table.tBodies) {
      const bodyRows = [...body.querySelectorAll(':scope > tr.usx-data-table__row')];
      let block = [];
      let end = -1;
      bodyRows.forEach((row, index) => {
        block.push(row);
        for (const cell of row.cells) end = Math.max(end, index + cell.rowSpan - 1);
        if (index >= end) { blocks.push(block); block = []; }
      });
      if (block.length) blocks.push(block);
    }
    return blocks;
  };
  let pageCount = 1;
  const updateSelectAll = () => {
    if (!selectAll) return;
    const enabled = rows.map((row) => row.querySelector('input[type="checkbox"]'))
      .filter((input) => input && !input.disabled && !input.closest('tr').hidden);
    const selected = enabled.filter((input) => input.checked).length;
    setChecked(selectAll, enabled.length > 0 && selected === enabled.length);
    rememberProperty(selectAll, 'indeterminate');
    selectAll.indeterminate = selected > 0 && selected < enabled.length;
  };
  const selectedKeys = () => [...selection];
  const refresh = () => pauseObservation(() => {
    const matchingBlocks = collectBlocks().filter((block) => serverSide || block.some((row) =>
      (row.hasAttribute('data-search-value') ? row.dataset.searchValue : row.textContent)
        .toLocaleLowerCase().includes(query)));
    const matching = matchingBlocks.flat();
    const count = matching.length;
    const pageBlocks = [[]];
    let pageRows = 0;
    for (const block of matchingBlocks) {
      if (pageRows && pageRows + block.length > pageSize) { pageBlocks.push([]); pageRows = 0; }
      pageBlocks[pageBlocks.length - 1].push(block);
      pageRows += block.length;
    }
    const pages = serverSide ? Math.max(1, Math.ceil(serverTotal / pageSize)) : pageBlocks.length;
    pageCount = pages;
    page = Math.min(page, pages);
    const visible = new Set((pager && !serverSide ? pageBlocks[page - 1] : matchingBlocks).flat());
    const first = serverSide ? (page - 1) * pageSize + 1 : pageBlocks.slice(0, page - 1).flat(2).length + 1;
    const last = serverSide ? Math.min(page * pageSize, serverTotal) : first + pageBlocks[page - 1].flat().length - 1;
    rows.forEach((row) => {
      setHidden(row, !visible.has(row));
      const detail = row.nextElementSibling;
      if (detail?.classList.contains('usx-data-table__detail-row')) {
        const button = row.querySelector('.usx-data-table__detail-toggle');
        setHidden(detail, !visible.has(row) || button?.getAttribute('aria-expanded') !== 'true');
      }
    });
    updateSelectAll();
    for (const header of table.querySelectorAll('.usx-data-table__group--header')) {
      const group = header.nextElementSibling;
      setHidden(header, !group?.querySelector('.usx-data-table__row:not([hidden])'));
    }
    if (empty) {
      setHidden(empty, count !== 0 || !query);
    }
    const total = serverSide ? serverTotal : count;
    const totalPages = serverSide ? Math.max(1, Math.ceil(total / pageSize)) : pages;
    const itemLabel = total === 1 ? shell.dataset.itemSingular || 'item' : shell.dataset.itemPlural || 'items';
    const rangeStart = total ? first : 0;
    const rangeEnd = total ? last : 0;
    const rangeText = `Showing ${rangeStart}–${rangeEnd} of ${total} ${itemLabel}`;
    if (summary && summary.textContent.trim().replace(/\s+/g, ' ') !== rangeText) setText(summary, rangeText);
    const nav = pager?.querySelector('.usx-pagination__nav');
    if (nav) {
      setClass(nav, 'display-none', totalPages <= 1);
      setAttribute(nav, 'data-usx-pagination-current-page', String(page));
      setAttribute(nav, 'data-usx-pagination-page-size', String(pageSize));
      setAttribute(nav, 'data-usx-pagination-total-items', String(total));
      const list = nav.querySelector('.usa-pagination__list');
      const firstPage = list?.querySelector('.usa-pagination__page-no');
      for (let number = 1; !serverSide && number <= totalPages && firstPage; number++) {
        let item = [...list.querySelectorAll('.usa-pagination__page-no')][number - 1];
        if (!item) { item = firstPage.cloneNode(true); injectedPageItems.add(item); list.insertBefore(item, next?.closest('li') || null); }
        const link = item.querySelector('a');
        setAttribute(link, 'data-usx-pagination-page', String(number));
        setText(link, String(number));
        setAttribute(link, 'aria-label', `Page ${number}`);
        setClass(link, 'usa-current', number === page);
        setAttribute(link, 'aria-current', number === page ? 'page' : null);
      }
      if (!serverSide) [...list.querySelectorAll('.usa-pagination__page-no')].forEach((item, index) => setHidden(item, index >= totalPages));
      for (const [link, target, disabled] of [[previous, page - 1, page === 1], [next, page + 1, page === totalPages]]) {
        if (!link) continue;
        setAttribute(link, 'data-usx-pagination-page', String(target));
        setClass(link, 'display-none', disabled);
        setAttribute(link, 'aria-disabled', String(disabled));
        setAttribute(link, 'tabindex', disabled ? '-1' : '0');
      }
    }
    if (!summary) live.textContent = pager ? rangeText : `${total} ${itemLabel} found. Page ${page} of ${totalPages}.`;
  });

  if (shell.hasAttribute('data-searchable') && searchInput) {
      const emitSearch = () => {
        clearTimeout(searchTimer);
        lastEmittedQuery = searchInput.value;
        emit('search', { query: searchInput.value });
      };
      listen(searchInput, 'focus', () => { searchFocused = true; });
      listen(searchInput, 'blur', () => {
        queueMicrotask(() => { if (searchInput.isConnected) searchFocused = false; });
      });
      listen(searchInput, 'select', () => {
        searchSelection = [searchInput.selectionStart, searchInput.selectionEnd];
      });
      listen(searchInput, 'input', () => {
        query = searchInput.value.trim().toLocaleLowerCase();
        searchSelection = [searchInput.selectionStart, searchInput.selectionEnd];
        if (!serverSide) { page = 1; refresh(); }
        clearTimeout(searchTimer);
        const delay = Math.max(0, Number(shell.dataset.searchDebounce) || 0);
        if (delay) searchTimer = setTimeout(emitSearch, delay);
        else emitSearch();
      });
      listen(searchInput, 'keydown', (event) => {
        if (event.key === 'Enter') { event.preventDefault(); emitSearch(); }
      });
  }

  if (pager) {
    const requestPage = (detail) => pager.dispatchEvent(new CustomEvent('usx:pagination:page-change', {
      bubbles: true, cancelable: true, detail,
    }));
    const sizeSelect = pager.querySelector('.usx-pagination__step-options select');
    if (sizeSelect) {
      rememberProperty(sizeSelect, 'value');
      sizeSelect.value = String(pageSize);
      listen(sizeSelect, 'change', () => {
        const nextSize = Number(sizeSelect.value);
        if (!Number.isInteger(nextSize) || nextSize < 1) return;
        const detail = { page: 1, pageSize: nextSize };
        if (!requestPage(detail)) return;
        if (!serverSide) { pageSize = nextSize; page = 1; refresh(); }
      });
    }
    listen(pager, 'click', (event) => {
      const link = event.target.closest('[data-usx-pagination-page]');
      if (!link || !pager.contains(link)) return;
      event.preventDefault();
      if (link.getAttribute('aria-disabled') === 'true') return;
      const target = Number(link.dataset.usxPaginationPage);
      if (Number.isInteger(target) && target >= 1 && target <= pageCount) {
        const detail = { page: target, pageSize };
        if (!requestPage(detail)) return;
        if (!serverSide) { page = target; refresh(); }
      }
    });
  }

  empty = shell.querySelector('.usx-data-table__empty');
  const injectedEmpty = !empty && !table.querySelector('.usx-data-table__placeholder-row');
  if (injectedEmpty) {
    empty = shell.ownerDocument.createElement('p');
    empty.className = 'usx-data-table__empty';
    empty.setAttribute('role', 'status');
    empty.textContent = 'No matching rows.';
    empty.hidden = true;
    shell.append(empty);
  }

  const applySort = () => {
    const header = head[sortIndex];
    const key = header?.dataset.columnKey;
    const blocks = collectBlocks();
    for (const body of serverSide ? [] : table.tBodies) {
      const sorted = blocks.filter((block) => block[0].parentElement === body)
        .sort((a, b) => sortDirection && key
          ? sortDirection * valueAt(a[0], sortIndex, key).localeCompare(
            valueAt(b[0], sortIndex, key), undefined, { numeric: true })
          : originalOrder.get(a[0]) - originalOrder.get(b[0]));
      for (const block of sorted) for (const row of block) {
        const detail = row.nextElementSibling?.classList.contains('usx-data-table__detail-row')
          ? row.nextElementSibling : null;
        body.append(row);
        if (detail) body.append(detail);
      }
    }
    rows.splice(0, rows.length, ...collectBlocks().flat());
    head.forEach((cell) => setAttribute(cell, 'aria-sort', null));
    if (header && sortDirection) setAttribute(header, 'aria-sort', sortDirection === 1 ? 'ascending' : 'descending');
    for (const cell of table.querySelectorAll('tbody [data-column-key]')) {
      setAttribute(cell, 'data-sort-active', !!key && !!sortDirection && cell.dataset.columnKey === key ? '' : null);
    }
    for (const cell of head) {
      const button = cell.querySelector('.usx-data-table__sort-button');
      if (!button) continue;
      const label = cell.dataset.sortLabel || cell.dataset.columnKey;
      const next = cell === header && sortDirection === 1 ? 'descending' : 'ascending';
      button.setAttribute('aria-label', `Sort by ${label} ${next}`);
      button.title = `Sort by ${label} ${next}`;
    }
  };

  head.forEach((header, index) => {
    if (!header.hasAttribute('data-usx-sortable')) return;
    const key = header.dataset.columnKey;
    const label = header.textContent.trim();
    setAttribute(header, 'data-sort-label', label);
    const button = shell.ownerDocument.createElement('button');
    button.type = 'button';
    button.className = 'usx-data-table__sort-button';
    button.setAttribute('aria-label', `Sort by ${label} ascending`);
    button.title = `Sort by ${label} ascending`;
    button.innerHTML = '<svg class="usx-data-table__sort-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><g class="descending"><path d="M17 17L15.59 15.59L12.9999 18.17V2H10.9999V18.17L8.41 15.58L7 17L11.9999 22L17 17Z"/></g><g class="ascending"><path transform="rotate(180, 12, 12)" d="M17 17L15.59 15.59L12.9999 18.17V2H10.9999V18.17L8.41 15.58L7 17L11.9999 22L17 17Z"/></g><g class="unsorted"><polygon points="15.17 15 13 17.17 13 6.83 15.17 9 16.58 7.59 12 3 7.41 7.59 8.83 9 11 6.83 11 17.17 8.83 15 7.42 16.41 12 21 16.59 16.41 15.17 15"/></g></svg>';
    header.append(button);
    listen(button, 'click', () => {
      sortDirection = sortIndex !== index ? 1 : sortDirection === 1 ? -1 : sortDirection === -1 ? 0 : 1;
      sortIndex = sortDirection ? index : -1;
      pauseObservation(applySort);
      if (!serverSide) { page = 1; refresh(); }
      live.textContent = sortDirection ? `${caption} sorted by ${label} ${sortDirection === 1 ? 'ascending' : 'descending'}.`
        : `${caption} returned to its original order.`;
      emit('sort', { key: sortDirection ? key : null, direction: sortDirection === 1 ? 'asc' : sortDirection === -1 ? 'desc' : null });
    });
  });
  if (sortIndex >= 0) applySort();

  const emitSelection = (before) => {
    const current = selectedKeys();
    emit('select', {
      selectedKeys: current,
      added: current.filter((key) => !before.has(key)),
      removed: [...before].filter((key) => !selection.has(key)),
    });
  };
  if (selectAll) listen(selectAll, 'change', () => {
    const before = new Set(selection);
    for (const row of rows) {
      if (row.hidden) continue;
      const input = row.querySelector('input[type="checkbox"]');
      if (input && !input.disabled) {
        const key = String(row.dataset.rowKey ?? input.value);
        setChecked(input, selectAll.checked);
        if (input.checked) selection.add(key);
        else selection.delete(key);
        setClass(row, 'usx-data-table__row--selected', input.checked);
      }
    }
    updateSelectAll();
    emitSelection(before);
  });
  for (const input of table.querySelectorAll('tbody input[type="checkbox"], tbody input[type="radio"]')) {
    listen(input, 'change', () => {
      const before = new Set(selection);
      if (input.type === 'radio') {
        selection.clear();
        for (const radio of table.querySelectorAll('tbody input[type="radio"]')) {
          const row = radio.closest('tr');
          if (radio.checked) selection.add(String(row?.dataset.rowKey ?? radio.value));
          setClass(row, 'usx-data-table__row--selected', radio.checked);
        }
      } else {
        const row = input.closest('tr');
        const key = String(row?.dataset.rowKey ?? input.value);
        if (input.checked) selection.add(key);
        else selection.delete(key);
        setClass(row, 'usx-data-table__row--selected', input.checked);
        updateSelectAll();
      }
      emitSelection(before);
    });
  }
  const activateRow = (event) => {
    const row = event.target.closest('.usx-data-table__row--clickable');
    if (!row || !table.contains(row) || row.classList.contains('usx-data-table__row--disabled')) return;
    if (event.type === 'click' && event.target.closest(
      'a, button, input, select, textarea, label, .usx-data-table__cell--selection, .usx-data-table__cell--detail-toggle'
    )) return;
    if (event.type === 'keydown') {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      if (event.target !== row) return;
      event.preventDefault();
    }
    emit('row-activate', { rowKey: row.dataset.rowKey, row });
  };
  listen(table, 'click', activateRow);
  listen(table, 'keydown', activateRow);
  const expansion = new Map();
  const disclosureSelector = ':is(.usx-data-table__group-toggle, .usx-data-table__detail-toggle)[aria-controls]';
  for (const button of table.querySelectorAll(disclosureSelector)) {
    const target = shell.ownerDocument.getElementById(button.getAttribute('aria-controls'));
    if (!target || !table.contains(target)) continue;
    const detail = button.classList.contains('usx-data-table__detail-toggle');
    const markup = button.getAttribute('data-expanded');
    const previous = previousState?.expansion.get(button);
    let expanded = previous?.markup === markup
      ? previous.expanded : (markup ?? button.getAttribute('aria-expanded')) === 'true';
    const show = (open) => {
      expanded = open;
      expansion.set(button, { markup, expanded });
      setAttribute(button, 'aria-expanded', String(open));
      setHidden(target, !open);
      if (detail && !button.hasAttribute('data-detail-label')) {
        setAttribute(button, 'aria-label', `${open ? 'Collapse' : 'Expand'} row details`);
      }
    };
    show(expanded);
    listen(button, 'click', () => {
      show(!expanded);
      if (detail) emit('detail-toggle', { rowKey: button.closest('tr')?.dataset.rowKey, expanded });
      else emit('group-toggle', { group: target.id, expanded });
    });
  }
  let sentinelObserver;
  const sentinel = shell.hasAttribute('data-infinite') ? table.querySelector('.usx-data-table__sentinel') : null;
  if (sentinel && typeof IntersectionObserver !== 'undefined') {
    sentinelObserver = new IntersectionObserver((entries) => {
      if (entries[0]?.isIntersecting) emit('more', {});
    }, { threshold: 0.1 });
    sentinelObserver.observe(sentinel);
  }
  refresh();
  setAttribute(shell, 'data-enhanced', 'true');
  const state = () => ({
    selection: [...selection], selectedMarkup, rowSelectionMarkup, expansion,
    lastEmittedQuery, searchMarkup, searchInput, searchValue: searchInput?.value,
    searchFocused: searchFocused || shell.ownerDocument.activeElement === searchInput,
    searchSelection: searchFocused || searchInput === shell.ownerDocument.activeElement
      ? [searchInput.selectionStart, searchInput.selectionEnd] : searchSelection,
  });
  const cleanup = ({ restoreOrder = true } = {}) => {
    selfObserver?.disconnect();
    clearTimeout(searchTimer);
    listeners.forEach((remove) => remove());
    sentinelObserver?.disconnect();
    if (restoreOrder && !serverSide) {
      for (const [body, children] of originalChildren) {
        for (const child of children) if (child.parentNode === body) body.append(child);
      }
    }
    for (const item of injectedPageItems) item.remove();
    for (const [element, attributes] of restoredAttributes) {
      for (const [name, value] of attributes) {
        if (value === null) element.removeAttribute(name);
        else element.setAttribute(name, value);
      }
    }
    for (const [element, properties] of restoredProperties) {
      for (const [name, value] of properties) element[name] = value;
    }
    for (const [element, html] of restoredHtml) element.innerHTML = html;
    if (injectedEmpty) empty?.remove();
    live.remove();
    table.querySelectorAll('.usx-data-table__sort-button').forEach((button) => button.remove());
  };
  instances.set(shell, cleanup);
  if (shell.dataset.observe !== 'false' && typeof MutationObserver !== 'undefined') {
    selfObserver = new MutationObserver((records) => {
      const changed = records.some((record) => record.type === 'attributes'
        ? record.target === shell || record.target.matches?.('.usx-data-table__row') || record.target.matches?.(disclosureSelector)
        : record.target !== live && !live.contains(record.target));
      if (!changed) return;
      const next = state();
      cleanup({ restoreOrder: false });
      instances.delete(shell);
      enhance(shell, next);
      const replacement = shell.querySelector('.usx-data-table__toolbar input.usa-input.usx-input');
      if (next.searchFocused && replacement && replacement !== next.searchInput) {
        replacement.focus({ preventScroll: true });
        if (next.searchSelection?.[0] != null) replacement.setSelectionRange(...next.searchSelection);
      }
    });
    selfObserver.observe(shell, observationOptions);
  }
}

const dataTable = {
  init(root = document.body) { roots(root).forEach((shell) => enhance(shell)); },
  on(root = document.body) {
    if (observers.has(root)) return;
    dataTable.init(root);
    const observer = new MutationObserver((records) => {
      for (const record of records) for (const node of record.addedNodes) {
        if (node.nodeType === 1) dataTable.init(node);
      }
    });
    observer.observe(root, { childList: true, subtree: true });
    observers.set(root, observer);
  },
  off(root = document.body) {
    observers.get(root)?.disconnect();
    observers.delete(root);
    roots(root).forEach((shell) => { instances.get(shell)?.(); instances.delete(shell); });
  },
};

export default dataTable;
