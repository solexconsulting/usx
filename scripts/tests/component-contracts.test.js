import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import Ajv from 'ajv';
import { componentContracts } from '../../packages/usx-contracts/src/contracts.js';
import { buildContractManifest, loadComponentConfigs, REPO_ROOT, SCHEMA_PATH } from '../lib/component-configs.js';

const { configs, errors } = loadComponentConfigs();
assert.equal(errors.size, 0);
const manifest = componentContracts;

test('the existing manifest describes every component and each real renderer binding', () => {
  assert.deepEqual(Object.keys(manifest.components).sort(), [...configs.keys()].sort());
  for (const [name, contract] of Object.entries(manifest.components)) {
    const entry = contract.renderers.react.subpath?.slice(2) || 'index';
    const exports = fs.readFileSync(path.join(REPO_ROOT, `packages/usx-react/src/${entry}.js`), 'utf8');
    assert.ok(exports.includes(`export { default as ${contract.renderers.react.export} }`), name);
    assert.equal(contract.renderers.react.package, '@solexllc/usx-react');
    assert.equal(contract.renderers.react.subpath, name === 'chat' || name.startsWith('chat-') ? './chat' : undefined);
    assert.equal(contract.renderers.django.component, name);
    assert.equal(contract.renderers.django.module, 'usx_django');
    assert.equal(contract.renderers.django.function, 'render_component');
    assert.equal(contract.renderers.django.tag, name.replace(/-/g, '_'));
    assert.ok(fs.existsSync(path.join(REPO_ROOT, 'packages/usx-components/src', contract.renderers.django.template)), name);
  }
  assert.equal(manifest.components.sidenav.renderers.react.export, 'SideNav');
});

test('release identities are explicit and separate from component versions', () => {
  for (const name of ['usx-contracts', 'usx-react', 'usx']) {
    const pkg = JSON.parse(fs.readFileSync(path.join(REPO_ROOT, `packages/${name}/package.json`), 'utf8'));
    assert.deepEqual(manifest.packages[pkg.name], { registry: 'npm', version: pkg.version });
  }
  assert.equal(manifest.packages['solex-usx-django'].registry, 'pypi');
  assert.ok(manifest.packages['solex-usx-django'].version);
  assert.equal(manifest.schemaVersion, 2);
});

test('subcomponent relationships are explicit and distinct from composition', () => {
  for (const [name, contract] of Object.entries(manifest.components)) {
    assert.ok(['component', 'subcomponent'].includes(contract.kind), name);
    if (contract.kind === 'subcomponent') {
      assert.ok(contract.parents.length > 0, name);
      for (const parent of contract.parents) {
        assert.ok(manifest.components[parent].subcomponents.includes(name), `${parent} -> ${name}`);
      }
    } else {
      assert.equal(contract.parents, undefined, name);
    }
    for (const child of contract.subcomponents || []) {
      assert.ok(manifest.components[child].parents.includes(name), `${name} -> ${child}`);
    }
  }
  assert.deepEqual(manifest.components.accordion.subcomponents, ['accordion-item']);
  assert.deepEqual(manifest.components['accordion-item'].parents, ['accordion']);
  const paginationParts = ['pagination-navigation', 'pagination-step-options', 'pagination-summary'];
  assert.deepEqual(manifest.components.pagination.subcomponents, paginationParts);
  for (const name of paginationParts) {
    assert.equal(manifest.components[name].kind, 'subcomponent');
    assert.deepEqual(manifest.components[name].parents, ['pagination']);
  }
  const chatParents = {
    'chat-attachment': 'chat-attachments',
    'chat-attachments': 'chat-bubble',
    'chat-bubble': 'chat-message',
    'chat-composer': 'chat',
    'chat-context': 'chat',
    'chat-controls': 'chat',
    'chat-directory': 'chat',
    'chat-directory-item': 'chat-directory',
    'chat-history': 'chat',
    'chat-message': 'chat',
    'chat-message-actions': 'chat-message',
    'chat-window': 'chat',
  };
  assert.deepEqual(Object.keys(manifest.components).filter((name) => name.startsWith('chat-')).sort(), Object.keys(chatParents).sort());
  for (const [name, parent] of Object.entries(chatParents)) {
    assert.equal(manifest.components[name].kind, 'subcomponent', name);
    assert.deepEqual(manifest.components[name].parents, [parent], name);
  }
  for (const name of ['label', 'tag', 'button', 'avatar']) {
    assert.equal(manifest.components[name].kind, 'component');
  }
  assert.equal(manifest.components['tag-group'].subcomponents, undefined);
});

test('example content is preserved separately and never merged into prop defaults', () => {
  for (const [name, config] of configs) {
    const contract = manifest.components[name];
    assert.deepEqual(contract.props, config.props);
    if (Object.hasOwn(config, 'default')) assert.deepEqual(contract.examples, { default: config.default });
    else assert.equal(contract.examples, undefined);
  }
  const slider = manifest.components['range-slider'];
  assert.equal(slider.examples.default.step, 10);
  assert.equal(slider.props.step.default, 1);
});

test('avatar contract examples do not depend on demo image files', () => {
  const { avatar, 'avatar-group': group, identifier } = manifest.components;
  const examples = [
    avatar.examples.default,
    ...group.examples.default.avatarProps,
    ...identifier.examples.default.avatarProps,
  ];
  for (const example of examples) {
    assert.equal(example.variant, 'initials');
    assert.ok(example.value);
    assert.equal(example.src, undefined);
  }
});

test('corrected contracts describe composition and actual renderer differences', () => {
  const { button, layout, alert, icon } = manifest.components;
  const siteAlert = manifest.components['site-alert'];
  const modal = manifest.components.modal;
  assert.equal(button.version, 4);
  assert.equal(layout.version, 3);
  assert.equal(alert.version, 3);
  assert.deepEqual(alert.props.textAs.options, ['p', 'div']);
  assert.equal(Object.hasOwn(alert.props, 'text'), false);
  assert.equal(siteAlert.version, 5);
  assert.equal(siteAlert.props.sticky.default, false);
  assert.deepEqual(siteAlert.props.alertTextAs.options, ['p', 'div']);
  assert.equal(siteAlert.props.children.type, 'slot');
  assert.equal(Object.hasOwn(siteAlert.props, 'alertText'), false);
  assert.equal(Object.hasOwn(siteAlert.props, 'alertContent'), false);
  assert.equal(modal.version, 4);
  assert.deepEqual(modal.props.descriptionAs.options, ['p', 'div']);
  assert.equal(Object.hasOwn(modal.props, 'description'), false);
  assert.equal(icon.version, 3);
  assert.ok(button.props.variant.options.includes('unstyled'));
  assert.equal(button.props.tighten.default, false);
  assert.equal(button.props.children.type, 'slot');
  for (const name of ['children', 'leftSidebar', 'rightSidebar']) assert.equal(layout.props[name].type, 'slot');
  assert.equal(Object.hasOwn(layout.props, 'content'), false);
  for (const contract of [button, alert]) assert.equal(contract.props.style.type, 'object');
  assert.equal(button.props.style.renderers.django.supported, false);
  assert.equal(alert.props.style.renderers, undefined);
  assert.deepEqual(icon.props.style.type, ['string', 'object']);
  assert.equal(icon.props.style.renderers.react.type, 'object');
  assert.equal(icon.props.style.renderers.django.type, 'string');
  assert.equal(Object.hasOwn(icon.props.style, 'default'), false);
  // Developer callbacks and HTML-capable slots remain described, not filtered.
  assert.equal(button.props.onClick.type, 'function');
  assert.equal(alert.props.children.type, 'slot');
});

test('source metadata validation rejects malformed renderer annotations', () => {
  const schema = JSON.parse(fs.readFileSync(SCHEMA_PATH, 'utf8'));
  const validate = new Ajv({ allowUnionTypes: true }).compile(schema);
  const config = structuredClone(configs.get('icon'));
  config.props.style.renderers.django.supported = 'yes';
  assert.equal(validate(config), false);
  config.props.style.renderers = { unknown: { type: 'string' } };
  assert.equal(validate(config), false);
});

test('subcomponent configs require parents and ordinary components reject them', () => {
  const schema = JSON.parse(fs.readFileSync(SCHEMA_PATH, 'utf8'));
  const validate = new Ajv({ allowUnionTypes: true }).compile(schema);
  const item = structuredClone(configs.get('accordion-item'));
  delete item.parents;
  assert.equal(validate(item), false);
  const tag = structuredClone(configs.get('tag'));
  tag.parents = ['tag-group'];
  assert.equal(validate(tag), false);
});

test('generation rejects a missing or external template instead of publishing a broken binding', () => {
  for (const template of ['missing/template.django.html', '../../package.json']) {
    const changed = new Map(configs);
    changed.set('button', { ...configs.get('button'), template });
    assert.throws(() => buildContractManifest(changed), /Missing or invalid Django template/);
  }
});

test('generation rejects invalid subcomponent parents', () => {
  for (const parent of ['missing', 'accordion-item']) {
    const changed = new Map(configs);
    changed.set('accordion-item', { ...configs.get('accordion-item'), parents: [parent] });
    assert.throws(() => buildContractManifest(changed), /Invalid parent/);
  }
});

test('renderable children are slots, including nested composition and scaffold metadata', () => {
  function check(props, location) {
    for (const [name, prop] of Object.entries(props)) {
      const key = `${location}.${name}`;
      if (name === 'children') {
        // SideNav children are recursive navigation data, not rendered content.
        assert.equal(prop.type, key === 'sidenav.items.items.children' ? 'array' : 'slot', key);
      }
      if (prop.properties) check(prop.properties, key);
      if (prop.items?.properties) check(prop.items.properties, `${key}.items`);
    }
  }
  for (const [name, contract] of Object.entries(manifest.components)) check(contract.props, name);
  for (const name of ['page', 'section', 'breadcrumb', 'prose', 'table', 'data-table', 'in-page-nav']) {
    assert.equal(manifest.components[name].props.children.type, 'slot', name);
  }
  const scaffold = JSON.parse(fs.readFileSync(path.join(REPO_ROOT, 'scripts/components/templates/component/config.json'), 'utf8'));
  assert.equal(scaffold.props.children.type, 'slot');
});

test('content slots preserve the distinction from string-only renderer inputs', () => {
  for (const [component, props] of Object.entries({
    page: ['title', 'eyebrow', 'children'],
    section: ['children'],
    attribution: ['media', 'primary', 'secondary'],
    fieldset: ['legend', 'hint', 'error'],
    swap: ['onContent', 'offContent'],
    table: ['caption'],
    'data-table': ['caption', 'placeholder'],
  })) {
    for (const prop of props) assert.equal(manifest.components[component].props[prop].type, 'slot', `${component}.${prop}`);
  }
  assert.equal(Object.hasOwn(manifest.components.prose.props, 'content'), false);
  assert.equal(Object.hasOwn(manifest.components['in-page-nav'].props, 'content'), false);
  assert.deepEqual(manifest.components['text-area'].props.error.type, ['string', 'boolean']);
  assert.equal(manifest.components['in-page-nav'].props.children.renderers?.django?.supported, undefined);
  assert.equal(manifest.components.table.props.children.renderers.django.supported, false);
});

test('Chat message bodies and Drawer triggers have one content prop', () => {
  const { components } = manifest;
  const messageProps = [
    components.chat.props.messages.items.properties,
    components['chat-message'].props.message.properties,
  ];
  for (const props of [components['chat-bubble'].props, ...messageProps]) {
    assert.equal(props.children.type, 'slot');
    assert.equal(props.formatText.type, 'boolean');
    assert.equal(Object.hasOwn(props, 'text'), false);
    assert.equal(Object.hasOwn(props, 'content'), false);
  }
  assert.equal(components.drawer.props.trigger.type, 'slot');
  assert.equal(Object.hasOwn(components.drawer.props, 'label'), false);
});

test('Quote references Attribution without duplicating its contract', () => {
  const { props } = manifest.components.quote;
  assert.equal(Object.hasOwn(props, 'attribution'), false);
  assert.equal(props.attributionProps.component, 'attribution');
  assert.equal(props.attributionProps.type, 'object');
  assert.equal(Object.hasOwn(props.attributionProps, 'properties'), false);
  assert.equal(manifest.components[props.attributionProps.component].props.avatarProps.component, 'avatar');
});

test('composed children reference their component contracts', () => {
  const { card, hero, collection, 'checkbox-group': checkboxGroup } = manifest.components;
  for (const [prop, component] of [['tagProps', 'tag'], ['buttonProps', 'button'], ['imageProps', 'image']]) {
    assert.equal(card.props[prop].items.component, component);
  }
  for (const old of ['tags', 'actions', 'images']) assert.equal(Object.hasOwn(card.props, old), false);
  assert.equal(hero.props.buttonProps.component, 'button');
  assert.equal(Object.hasOwn(hero.props, 'button'), false);
  assert.equal(collection.props.items.items.properties.calendarDateProps.component, 'calendar-date');
  assert.equal(Object.hasOwn(collection.props.items.items.properties, 'calendarDate'), false);
  assert.equal(checkboxGroup.props.checkboxProps.items.component, 'checkbox');
  assert.equal(Object.hasOwn(checkboxGroup.props, 'options'), false);
});

test('Accordion items reference the AccordionItem contract', () => {
  const accordion = manifest.components.accordion;
  const item = manifest.components['accordion-item'];
  assert.equal(accordion.props.items.items.component, 'accordion-item');
  assert.deepEqual(accordion.props.items.items.omit, ['headingAs', 'headingClassName', 'contentClassName']);
  assert.deepEqual(item.required, ['id', 'title']);
  for (const prop of ['id', 'title', 'children', 'defaultExpanded', 'headingAs', 'headingClassName', 'contentClassName', 'handleToggle']) {
    assert.ok(item.props[prop], prop);
  }
  assert.equal(item.props.title.type, 'slot');
  assert.equal(Object.hasOwn(item.props, 'content'), false);
  assert.equal(item.props.children.type, 'slot');
  assert.equal(item.props.handleToggle.renderers.django.supported, false);
  assert.equal(item.renderers.react.export, 'AccordionItem');
  assert.equal(item.renderers.django.tag, 'accordion_item');
});

test('Callout replaces Block and Quote references its styling contract', () => {
  assert.equal(manifest.components.block, undefined);
  const { callout, quote } = manifest.components;
  assert.deepEqual(callout.props.orientation.options, ['horizontal', 'vertical']);
  assert.equal(callout.props.orientation.default, 'horizontal');
  for (const removed of ['variant', 'quote', 'color', 'attributionProps', 'contentClassName']) {
    assert.equal(Object.hasOwn(callout.props, removed), false);
  }
  assert.equal(callout.props.children.type, 'slot');
  assert.equal(Object.hasOwn(callout.props, 'content'), false);
  assert.equal(Object.hasOwn(callout.props.strokeColor, 'default'), false);
  assert.equal(quote.props.calloutProps.component, 'callout');
  assert.deepEqual(quote.props.calloutProps.omit, ['as', 'children']);
});

test('Quote source links reference Link and receive their children from sourceTitle', () => {
  const props = manifest.components.quote.props;
  assert.equal(Object.hasOwn(props, 'cite'), false);
  assert.equal(props.sourceLinkProps.component, 'link');
  assert.deepEqual(props.sourceLinkProps.omit, ['children']);
  assert.equal(props.sourceTitle.type, 'slot');
});
