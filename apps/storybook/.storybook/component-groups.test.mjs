import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { loadCsf } from 'storybook/internal/csf-tools';
import { storyGroups } from '../../../scripts/lib/story-groups.js';

test('component stories share one purpose group and origin badge across renderers', () => {
  const root = fileURLToPath(new URL('../../../packages/usx-components/src/', import.meta.url));
  const groups = new Set(Object.values(storyGroups));
  const components = new Map();
  for (const file of readdirSync(root, { recursive: true })) {
    if (!/\.stories\.[jt]sx?$/.test(file)) continue;
    const fileName = join(root, file);
    const { meta } = loadCsf(readFileSync(fileName, 'utf8'), {
      fileName, makeTitle: (title) => title,
    }).parse();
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
});
