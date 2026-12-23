import assert from 'node:assert/strict';
import test from 'node:test';
import { counterpart, sidebarFilter } from './navigation.js';

const story = (kind, exportName = 'IconOnly', title = 'Components/Navigation/Search') => ({
  id: `${kind}-${title}-${exportName}`,
  title,
  type: 'story',
  importPath: `../../packages/usx-components/src/search/stories/Search.${kind}.stories.jsx`,
  exportName,
});
const react = story('React');
const django = story('Django');
const html = story('HTML', 'AllVariantsReact', 'Components/Navigation/Search/HTML');
const page = story('React', 'FundingPrograms', 'Pages/Data Display');

test('a renderer switch stays on the same component and variant, or is unavailable', () => {
  const other = story('Django', 'IconOnly', 'Components/Actions & Interaction/Button');
  const different = story('Django', 'Default');
  assert.equal(counterpart({ other, different }, react, 'django'), undefined);
  assert.equal(counterpart({ other, different, django }, react, 'django'), django);
  assert.equal(counterpart({ react }, django, 'react'), react);
  assert.equal(counterpart({ react }, html, 'react'), undefined);
});

test('the sidebar shows one renderer plus HTML, including focused views', () => {
  const entries = { react, django, html, page };
  const visible = (filter) => Object.values(entries).filter(filter);
  assert.deepEqual(visible(sidebarFilter('react', entries)), [react, html, page]);
  assert.deepEqual(visible(sidebarFilter('django', entries)), [django, html, page]);
  assert.ok(sidebarFilter('react', { django })(django));
});

test('unenhanced stories switch by display name and keep their original export IDs', () => {
  const example = (kind, name) => ({
    ...story(kind, name + kind, 'Behavior/Unenhanced'),
    importPath: `../../packages/usx-stories/src/behavior/Unenhanced.${kind}.stories.jsx`,
    name,
  });
  const accordion = example('React', 'Accordion');
  const banner = example('Django', 'Banner');
  const target = example('Django', 'Accordion');
  const entries = { accordion, banner, target };
  assert.equal(counterpart(entries, accordion, 'django'), target);
  assert.equal(counterpart(entries, target, 'react'), accordion);
  assert.deepEqual(Object.values(entries).filter(sidebarFilter('django', entries)), [banner, target]);
});
