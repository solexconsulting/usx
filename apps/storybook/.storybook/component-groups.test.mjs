import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { loadCsf } from 'storybook/internal/csf-tools';
import { componentLink, componentStory, guidanceIndex, partsOf } from '../../../packages/usx-stories/src/design-guidance/guidanceIndex.js';
import { storyGroups } from '../../../scripts/lib/story-groups.js';

test('component stories share one purpose group and origin badge across renderers', () => {
  const root = fileURLToPath(new URL('../../../packages/usx-components/src/', import.meta.url));
  const groups = new Set(Object.values(storyGroups));
  const components = new Map();
  const entries = [];
  for (const file of readdirSync(root, { recursive: true })) {
    if (!/\.stories\.[jt]sx?$/.test(file)) continue;
    const fileName = join(root, file);
    const { meta } = loadCsf(readFileSync(fileName, 'utf8'), {
      fileName, makeTitle: (title) => title,
    }).parse();
    if (meta.tags?.includes('autodocs')) {
      entries.push({ importPath: fileName, type: 'docs', id: meta.id + '--docs' });
    }
    const [section, group, component] = meta.title.split('/');
    assert.equal(section, 'Components', file);
    assert.ok(groups.has(group) && component, `Invalid group or component in ${file}`);
    assert.ok(meta.id, `Use an explicit ID to preserve bookmarks in ${file}`);
    const origin = meta.tags?.find((tag) => ['USWDS', 'USWDS-Inspired', 'USX'].includes(tag));
    assert.ok(origin, `Missing component badge in ${file}`);
    if (components.has(component)) {
      assert.deepEqual({ group, origin }, components.get(component), `Conflicting group or badge in ${file}`);
    }
    components.set(component, { group, origin });
  }
  assert.deepEqual(new Set([...components.values()].map(({ group }) => group)), groups);

  // Every component needs a Docs destination, directly or through a parent.
  const { components: index } = guidanceIndex(entries);
  for (const renderer of ['React', 'Django', 'HTML']) {
    const pages = Object.keys(index).filter((name) => index[name].docs[renderer]);
    const reachable = pages.flatMap((name) => [name, ...partsOf(index, name, renderer)]);
    assert.deepEqual(new Set(reachable), new Set(Object.keys(index)), renderer);
  }
});

test('guidance uses only available catalog links and retains labels without the index', () => {
  const importPath = '../../packages/usx-components/src/combobox/stories/Combobox.Django.stories.jsx';
  assert.deepEqual(componentStory(importPath), { name: 'combobox', renderer: 'Django' });
  assert.equal(componentStory('../../packages/usx-stories/src/behavior/Unenhanced.React.stories.jsx'), undefined);

  const { components: index, guides } = guidanceIndex({
    guide: { title: 'Design guidance/Essentials', type: 'story', id: 'design-guidance--overview' },
    first: { importPath, type: 'story', id: 'first' },
    second: { importPath, type: 'story', id: 'second' },
    docs: { importPath, type: 'docs', id: 'django-uswds-combobox--docs' },
  });
  assert.deepEqual(index.combobox.docs, { Django: 'django-uswds-combobox--docs' });
  assert.deepEqual(index.combobox.examples, { Django: 'first' });
  assert.deepEqual(guides, new Set(['design-guidance--overview']));
  assert.equal(componentLink(index, 'combobox', 'Django').href, './?path=/docs/django-uswds-combobox--docs');
  assert.deepEqual(componentLink(index, 'button', 'React'), { label: 'Button' });
  assert.deepEqual(componentLink(index, 'TODO', 'React'), { label: 'TODO' });
  const { components: fallback } = guidanceIndex({});
  assert.equal(fallback.sidenav.label, 'SideNav');
  assert.deepEqual(fallback['accordion-item'].parents, ['accordion']);
});

test('nested guidance stops at documented parts and avoids duplicate or circular traversal', () => {
  const components = {
    group: { parents: ['item'], docs: {} },
    item: { parents: ['group'], docs: { React: 'item--docs' } },
    child: { parents: ['group', 'item'], docs: {} },
  };
  assert.deepEqual(partsOf(components, 'group', 'React'), ['child']);
  assert.deepEqual(partsOf(components, 'group', 'HTML'), ['item', 'child']);
});
