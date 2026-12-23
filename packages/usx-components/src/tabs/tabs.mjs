import { components, enhancementDisabled } from '../../../usx/src/js/enhancement.mjs';

const ROOT = '.usx-tabs';
const instances = new WeakMap();

function connect(tabs) {
  if (enhancementDisabled(tabs)) return;

  const list = tabs.querySelector(':scope > .usx-tabs__list');
  const panels = [...tabs.querySelectorAll(':scope > .usx-tabs__panels > .usx-tabs__panel')];
  const links = [...(list?.querySelectorAll(':scope > li > .usx-tabs__tab') || [])];
  if (!links.length || links.length !== panels.length || panels.some((panel, i) =>
    !panel.id || !links[i].id || links[i].getAttribute('href') !== `#${panel.id}` ||
    tabs.ownerDocument.getElementById(panel.id) !== panel
  )) return;

  const previous = instances.get(tabs);
  if (previous?.links.length === links.length &&
      links.every((link, i) => previous.links[i] === link && previous.panels[i] === panels[i])) return;
  previous?.disconnect();

  const view = tabs.ownerDocument.defaultView;
  const hashIndex = () => {
    let id;
    try { id = decodeURIComponent(view.location.hash.slice(1)); } catch { return -1; }
    return panels.findIndex((panel) => panel.id === id);
  };
  let selected = hashIndex();
  if (selected < 0) selected = 0;

  list.setAttribute('role', 'tablist');
  links.forEach((link, i) => {
    link.parentElement.setAttribute('role', 'presentation');
    link.setAttribute('role', 'tab');
    link.setAttribute('aria-controls', panels[i].id);
    panels[i].setAttribute('role', 'tabpanel');
    panels[i].setAttribute('aria-labelledby', link.id);
  });

  const select = (index, updateUrl = false) => {
    if (index < 0) return;
    if (panels[selected].contains(tabs.ownerDocument.activeElement) && index !== selected) {
      links[index].focus({ preventScroll: true });
    }
    selected = index;
    links.forEach((link, i) => {
      link.setAttribute('aria-selected', String(i === index));
      link.tabIndex = i === index ? 0 : -1;
      panels[i].hidden = i !== index;
    });
    if (updateUrl && hashIndex() !== index) {
      view.history.pushState(view.history.state, '', `#${encodeURIComponent(panels[index].id)}`);
    }
  };

  const orient = () => {
    tabs.dataset.orientation = 'horizontal';
    if (tabs.dataset.overflow !== 'scroll' && list.scrollWidth > list.clientWidth + 1) {
      tabs.dataset.orientation = 'vertical';
    }
    list.setAttribute('aria-orientation', tabs.dataset.orientation);
  };

  const click = (event) => {
    const link = event.target.closest?.('.usx-tabs__tab');
    if (!links.includes(link) || event.defaultPrevented || event.button !== 0 ||
        event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    select(links.indexOf(link), true);
  };
  const keydown = (event) => {
    const index = links.indexOf(event.target.closest?.('.usx-tabs__tab'));
    if (index < 0 || event.defaultPrevented) return;
    const vertical = tabs.dataset.orientation === 'vertical';
    const next = vertical ? 'ArrowDown' : 'ArrowRight';
    const previous = vertical ? 'ArrowUp' : 'ArrowLeft';
    let target = -1;
    if (event.key === next) target = (index + 1) % links.length;
    if (event.key === previous) target = (index - 1 + links.length) % links.length;
    if (event.key === 'Home') target = 0;
    if (event.key === 'End') target = links.length - 1;
    if (target >= 0) {
      event.preventDefault();
      links[target].focus();
    } else if (event.key === ' ') {
      event.preventDefault();
      select(index, true);
    }
  };
  const restore = () => {
    const index = hashIndex();
    if (index >= 0) select(index);
    else if (!view.location.hash) select(0);
  };

  tabs.addEventListener('click', click);
  tabs.addEventListener('keydown', keydown);
  view.addEventListener('popstate', restore);
  view.addEventListener('hashchange', restore);
  tabs.dataset.enhanced = 'true';
  select(selected);
  orient();
  const modeObserver = new view.MutationObserver(orient);
  modeObserver.observe(tabs, { attributes: true, attributeFilter: ['data-overflow'] });
  const observer = view.ResizeObserver ? new view.ResizeObserver(orient) : null;
  if (observer) observer.observe(tabs);
  else view.addEventListener('resize', orient);
  instances.set(tabs, {
    links,
    panels,
    disconnect() {
      modeObserver.disconnect();
      observer?.disconnect();
      view.removeEventListener('resize', orient);
      tabs.removeEventListener('click', click);
      tabs.removeEventListener('keydown', keydown);
      view.removeEventListener('popstate', restore);
      view.removeEventListener('hashchange', restore);
    },
  });
}

const tabs = {
  init(root = document.body) { components(root, ROOT).forEach(connect); },
  on(root = document.body) { components(root, ROOT).forEach(connect); },
  off(root = document.body) {
    components(root, ROOT).forEach((element) => {
      instances.get(element)?.disconnect();
      instances.delete(element);
    });
  },
};

export default tabs;
