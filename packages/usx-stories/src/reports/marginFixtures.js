import { parseSnapshot } from '../../../../scripts/snapshots/snapshotFile.ts';
import { mountChart } from '../../../usx-viz/src/index';
import '../../../usx-viz/src/styles.scss';
import { barExamples } from '../visualizations/catalog/bars/examples.js';

const snapshots = import.meta.glob(
  '../../../usx-react/src/components/*/*.{react,django}-snapshot.html',
  {
    query: '?raw',
    import: 'default',
  }
);

const componentNames = Object.keys(
  import.meta.glob('../../../usx-react/src/components/*/config.json')
)
  .map((path) => path.split('/').at(-2))
  .sort();

const fixtureSources = {
  'accordion-item': 'accordion',
  'chat-attachment': 'chat-attachments',
  legend: 'fieldset',
  summary: 'details',
};

const componentSelectors = {
  'accordion-item': '.usa-accordion__heading, .usa-accordion__content',
  'back-to-top': 'a.usa-button',
  'chat-attachment': '.usx-chat__attachments > li',
  'chat-attachments': '.usx-chat__attachments',
  'chat-bubble': '.usx-chat__bubble',
  'chat-composer': '.usx-chat__composer',
  'chat-context': '.usx-chat__context',
  'chat-controls': '.usx-chat__controls',
  'chat-directory': '.usx-chat__directory',
  'chat-directory-item': 'li:has(> .usx-chat__directory-item)',
  'chat-history': '.usx-chat__older-history',
  'chat-message': '.usx-chat__message',
  'chat-message-actions': '.usx-chat__message-tools',
  'chat-window': 'section.usx-chat, section.usx-chat__window',
  code: '.usx-mockup-code',
  combobox: '.usa-combo-box',
  'copy-to-clipboard': '.usx-copy',
  'file-list': '.usx-file-input__list',
  pagination: '.usx-pagination',
  'pagination-navigation': '.usx-pagination__nav',
  'pagination-step-options': '.usx-pagination__step-options',
  'pagination-summary': '.usx-pagination__summary',
  'radio-buttons': '.usa-radio',
  'range-slider': 'input.usa-range',
  'text-area': 'textarea.usa-textarea',
  villain: '.usa-hero',
};

function margin(side, units) {
  return { side, units, utility: `margin-${side}-${units}`, rem: units / 2 };
}

export const margins = [
  margin('top', 2),
  margin('right', 3),
  margin('bottom', 4),
  margin('left', 5),
];
const alternateMargins = margins.map(({ side, units }) => margin(side, units + 1));

function applyMargins(element) {
  for (const name of Array.from(element.classList)) {
    if (name.split(':').at(-1).startsWith('margin-')) element.classList.remove(name);
  }
  element.classList.add(...margins.map(({ utility }) => utility));
  element.dataset.marginTarget = '';
}

function targetContext(target) {
  const path = [target.localName];
  for (let wrapper = target.parentElement; wrapper; wrapper = wrapper.parentElement) {
    path.unshift(`${wrapper.localName}.${Array.from(wrapper.classList).sort().join('.')}`);
  }
  return path.join(' > ');
}

function findSamples(html, selector) {
  const template = document.createElement('template');
  const contexts = new Set();
  const samples = [];

  for (const section of parseSnapshot(html)) {
    template.innerHTML = section.html;
    const targets = Array.from(template.content.querySelectorAll(selector)).filter(
      (element) => !element.parentElement?.closest(selector)
    );
    const context = Array.from(new Set(targets.map(targetContext)))
      .sort()
      .join('\n');
    if (!context || contexts.has(context)) continue;

    contexts.add(context);
    targets.forEach(applyMargins);
    template.content.querySelectorAll('img').forEach((image) => (image.loading = 'lazy'));
    samples.push({ markup: template.innerHTML, story: section.title });
  }

  return samples;
}

function describeFixture(component, sample, alternate = false) {
  return {
    id: alternate ? `${component}:${sample.story}` : component,
    label: alternate ? `${component} (${sample.story})` : component,
    ...sample,
  };
}

async function loadFixture(component, source) {
  const name = fixtureSources[component] ?? component;
  const selector = componentSelectors[component] ?? `.usx-${component}, .usa-${component}`;
  const path = `../../../usx-react/src/components/${name}/${name}.${source}-snapshot.html`;
  const load = snapshots[path];
  if (!load) return [describeFixture(component, { issue: 'Snapshot missing' })];

  const samples = findSamples(await load(), selector);
  if (!samples.length) return [describeFixture(component, { issue: `No match for ${selector}` })];

  return samples.map((sample, index) => describeFixture(component, sample, index > 0));
}

export async function loadMarginFixtures(source) {
  const groups = await Promise.all(
    componentNames.map((component) => loadFixture(component, source))
  );
  const fixtures = groups.flat();
  if (source === 'react')
    fixtures.push(describeFixture('viz-figure', { story: 'Horizontal Bars' }));
  return fixtures;
}

export function mountMarginFixture(host, fixture) {
  if (fixture.id === 'viz-figure') {
    const chart = mountChart(host, barExamples.horizontalBar);
    applyMargins(chart.element);
    return () => chart.destroy();
  }

  host.innerHTML = fixture.markup ?? '';
  return () => host.replaceChildren();
}

function readMargins(targets, cases, view, rootFontSize) {
  const styles = targets.map((element) => view.getComputedStyle(element));
  return cases.map(({ side, utility, rem }) => {
    const values = Array.from(
      new Set(styles.map((style) => style.getPropertyValue(`margin-${side}`)))
    );
    const expected = rem * rootFontSize;
    const matches = values.every(
      (value) => value.endsWith('px') && Math.abs(parseFloat(value) - expected) <= 0.01
    );
    const actual = values.join(' / ');
    return { actual, failure: matches ? null : `${utility} expected ${expected}px, got ${actual}` };
  });
}

export function measureMargins(host, fixtures) {
  const view = host.ownerDocument.defaultView;
  const rootFontSize = parseFloat(
    view.getComputedStyle(host.ownerDocument.documentElement).fontSize
  );
  return fixtures.map((fixture) => {
    const { id, label, issue } = fixture;
    if (issue) return { id, label, failures: [issue] };

    const unmount = mountMarginFixture(host, fixture);
    try {
      const targets = Array.from(host.querySelectorAll('[data-margin-target]'));
      if (!targets.length) return { id, label, failures: ['Component element missing'] };

      const primary = readMargins(targets, margins, view, rootFontSize);
      targets.forEach((target) => {
        margins.forEach(({ utility }, index) => {
          target.classList.replace(utility, alternateMargins[index].utility);
        });
      });
      const alternate = readMargins(targets, alternateMargins, view, rootFontSize);

      return {
        id,
        label,
        values: primary.map(({ actual }) => actual),
        failures: primary
          .map(({ failure }, index) => failure ?? alternate[index].failure)
          .filter(Boolean),
      };
    } finally {
      unmount();
    }
  });
}
