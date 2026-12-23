import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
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
  for (const name of ['usx-contracts', 'usx-react', 'usx', 'usx-theme']) {
    const pkg = JSON.parse(fs.readFileSync(path.join(REPO_ROOT, `packages/${name}/package.json`), 'utf8'));
    assert.deepEqual(manifest.packages[pkg.name], { registry: 'npm', version: pkg.version });
  }
  const uswds = JSON.parse(fs.readFileSync(path.join(REPO_ROOT, 'node_modules/@uswds/uswds/package.json'), 'utf8'));
  assert.deepEqual(manifest.packages[uswds.name], { registry: 'npm', version: uswds.version });
  assert.equal(manifest.packages['solex-usx-django'].registry, 'pypi');
  assert.ok(manifest.packages['solex-usx-django'].version);
  assert.equal(manifest.schemaVersion, 2);
});

test('the public JSON export and the JavaScript manifest describe the same release', () => {
  const requireContracts = createRequire(path.join(REPO_ROOT, 'packages/usx-contracts/package.json'));
  assert.deepEqual(requireContracts('@solexllc/usx-contracts/contracts.json'), manifest);
});

test('every component and subcomponent publishes its search aliases under the canonical key', () => {
  for (const [name, config] of configs) {
    assert.ok(config.aliases.length, name);
    assert.deepEqual(manifest.components[name].aliases, config.aliases, name);
    assert.ok(!config.aliases.includes(name), name);
  }
});

test('direct enhancements resolve through public exports, including independently staged USX modules', async () => {
  const resolve = createRequire(path.join(REPO_ROOT, 'packages/usx/package.json')).resolve;
  const modules = new Set();
  for (const [name, config] of configs) {
    const { enhancements } = manifest.components[name];
    assert.deepEqual(enhancements, config.enhancements, name);
    for (const specifier of enhancements ?? []) modules.add(specifier);
  }
  for (const specifier of modules) {
    const file = resolve(specifier);
    assert.ok(fs.existsSync(file), specifier);
    if (specifier.startsWith('@solexllc/usx/')) {
      const { default: behavior } = await import(file);
      for (const method of ['on', 'off', 'init']) assert.equal(typeof behavior[method], 'function', specifier);
    }
  }
});

test('enhancements preserve ordering, internal behavior and the distinction between none and unknown', () => {
  const { components } = manifest;
  assert.deepEqual(components.alert.enhancements, []);
  const changed = new Map(configs);
  const alert = { ...configs.get('alert') };
  delete alert.enhancements;
  changed.set('alert', alert);
  assert.equal(Object.hasOwn(buildContractManifest(changed).components.alert, 'enhancements'), false);
  assert.deepEqual(components.combobox.enhancements, ['@uswds/uswds/js/usa-combo-box']);
  assert.deepEqual(components.popover.enhancements, ['@solexllc/usx/js/popover']);
  assert.deepEqual(components['file-input'].enhancements, [
    '@uswds/uswds/js/usa-file-input', '@solexllc/usx/js/file-input',
  ]);
  assert.deepEqual(components['date-range-picker'].enhancements, [
    '@uswds/uswds/js/usa-date-picker', '@uswds/uswds/js/usa-date-range-picker',
  ]);
  assert.deepEqual(components['time-picker'].enhancements, [
    '@uswds/uswds/js/usa-combo-box', '@uswds/uswds/js/usa-time-picker',
  ]);
  assert.deepEqual(components['data-table'].enhancements, ['@solexllc/usx/js/data-table']);
  assert.deepEqual(components.card.enhancements, components.carousel.enhancements);
  assert.deepEqual(components['card-group'].enhancements, []);
  assert.deepEqual(components['chat-composer'].enhancements, ['@solexllc/usx/js/popover', '@solexllc/usx/js/chat']);
  assert.deepEqual(components.tooltip.enhancements, []);
});

test('document ID definitions include nested panels and exclude references, group names and application keys', () => {
  const c = manifest.components;
  for (const prop of [
    c.accordion.props.id, c['accordion-item'].props.id, c.modal.props.id, c.popover.props.id,
    c.popover.props.panelHeadingId, c.popover.props.menuItems.items.properties.id,
    c.tabs.props.items.items.properties.id, c['radio-buttons'].props.options.items.properties.id,
    c.footer.props.signUp.properties.emailId, c.page.props.titleId, c.fieldset.props.hintId,
  ]) assert.equal(prop.documentId, 'definition');
  for (const prop of [c.label.props.htmlFor, c.page.props.ariaLabelledby, c.skipnav.props.target,
    c['chat-directory'].props.formId]) assert.equal(prop.documentId, 'reference');
  for (const prop of [c.popover.props.name, c['radio-buttons'].props.name, c['error-page'].props.referenceId,
    c.chat.props.messages.items.properties.id, c.chat.props.currentUserId, c['data-table'].props.primaryKey]) {
    assert.equal(prop.documentId, undefined);
  }
});

test('metadata schema rejects malformed aliases, enhancements and identifier roles', () => {
  const validate = new Ajv().compile(JSON.parse(fs.readFileSync(SCHEMA_PATH, 'utf8')));
  const config = structuredClone(configs.get('popover'));
  for (const aliases of [null, 'flyout', [1], [''], ['  '], ['flyout '], ['flyout', 'flyout']]) {
    assert.equal(validate({ ...config, aliases }), false);
  }
  for (const enhancements of [null, 'popover', ['../popover.mjs'], ['', 1], [...config.enhancements, ...config.enhancements]]) {
    assert.equal(validate({ ...config, enhancements }), false);
  }
  const id = config.props.menuItems.items.properties.id;
  id.documentId = 'unique';
  assert.equal(validate(config), false);
  id.documentId = 'definition';
  id.type = 'number';
  assert.equal(validate(config), false);
});

test('standalone prerequisites allow external labels, generated values and custom markup', () => {
  const c = manifest.components;
  for (const [name, contract] of Object.entries(c)) {
    if (!contract.examples?.default) continue;
    for (const key of contract.required) assert.ok(contract.examples.default[key] != null, name + '.' + key);
  }
  for (const name of ['combobox', 'time-picker']) {
    assert.deepEqual(c[name].required, ['id']);
    assert.match(c[name].props.label.description, /external label/);
  }
  assert.deepEqual(c['character-count'].required, ['id', 'max']);
  assert.deepEqual(c['date-range-picker'].required, ['startId', 'endId']);
  assert.deepEqual(c.checkbox.required, ['id']);
  assert.deepEqual(c.switch.required, ['id']);
  assert.deepEqual(c['calendar-date'].required, ['datetime']);
  assert.deepEqual(c['chat-message'].required, ['message']);
  assert.deepEqual(c.table.required, []);
  assert.deepEqual(c.pagination.required, []);
  assert.deepEqual(c['pagination-step-options'].required, ['pageSize', 'id']);
  for (const name of ['accordion', 'checkbox-group', 'select', 'toggle', 'data-table']) {
    assert.ok(!c[name].required.includes('id'), name);
  }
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
  assert.equal(button.version, 6);
  assert.equal(layout.version, 5);
  assert.equal(alert.version, 5);
  assert.deepEqual(alert.props.textAs.options, ['p', 'div']);
  assert.equal(Object.hasOwn(alert.props, 'text'), false);
  assert.equal(siteAlert.version, 7);
  assert.equal(siteAlert.props.sticky.default, false);
  assert.deepEqual(siteAlert.props.alertTextAs.options, ['p', 'div']);
  assert.equal(siteAlert.props.children.type, 'slot');
  assert.equal(Object.hasOwn(siteAlert.props, 'alertText'), false);
  assert.equal(Object.hasOwn(siteAlert.props, 'alertContent'), false);
  assert.equal(modal.version, 6);
  assert.deepEqual(modal.props.descriptionAs.options, ['p', 'div']);
  assert.equal(Object.hasOwn(modal.props, 'description'), false);
  assert.equal(icon.version, 5);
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

test('design guidance exports match every authored entry without changing the runtime manifest', async () => {
  const fromPackage = createRequire(path.join(REPO_ROOT, 'packages/usx-contracts/package.json'));
  const guidance = fromPackage('@solexllc/usx-contracts/guidance.json');
  const { default: js } = await import(fromPackage.resolve('@solexllc/usx-contracts/guidance'));
  assert.deepEqual(js, guidance);
  assert.deepEqual(Object.keys(guidance).sort(), [...configs.keys()].sort());
  const schema = fromPackage('@solexllc/usx-contracts/guidance.schema.json');
  const validate = new Ajv().compile(schema);
  for (const [name, entry] of Object.entries(guidance)) {
    const source = path.join(REPO_ROOT, 'packages/usx-components/src', name, 'guidance.json');
    assert.deepEqual(entry, JSON.parse(fs.readFileSync(source, 'utf8')), name);
    assert.ok(validate(entry), name);
    assert.equal(manifest.components[name].guidance, undefined);
  }
  assert.ok(guidance.combobox.alternatives.some(({ component }) => component === 'select'));
});

test('guidance rejects missing advice, unfinished templates, unsafe links and invalid targets', async () => {
  const { guidanceErrors } = await import('../lib/design-guidance.js');
  const file = (relative) => JSON.parse(fs.readFileSync(path.join(REPO_ROOT, relative), 'utf8'));
  const button = file('packages/usx-components/src/button/guidance.json');
  const problems = (entry) => guidanceErrors('button', entry, configs);
  assert.deepEqual(problems(button), []);
  assert.ok(problems(file('scripts/components/templates/component/guidance.json')).length);
  for (const changes of [
    { do: [] }, { dont: [' '] }, { overview: undefined }, { extra: true },
    { references: [{ title: 'Example', url: 'javascript:void(0)' }] },
    { related: ['button'] }, { related: ['link'] }, { related: ['missing'] },
    { alternatives: [{ component: 'missing', when: 'Example' }] },
  ]) assert.ok(problems({ ...button, ...changes }).length, JSON.stringify(changes));
});

test('global guidance comparisons resolve to component use cases', () => {
  const fromPackage = createRequire(path.join(REPO_ROOT, 'packages/usx-contracts/package.json'));
  const topics = fromPackage('@solexllc/usx-contracts/design-guidance.json');
  const source = path.join(REPO_ROOT, 'packages/usx-components/design-guidance.json');
  assert.deepEqual(topics, JSON.parse(fs.readFileSync(source, 'utf8')));
  const { comparisons, ...guides } = topics;
  for (const [task, names] of Object.entries(comparisons)) {
    assert.ok(names.length >= 2, task);
    assert.equal(new Set(names).size, names.length);
    for (const name of names) assert.ok(configs.has(name), name);
  }
  for (const { title, intro, sections } of Object.values(guides)) {
    assert.ok(title && intro && Object.keys(sections).length);
  }
});

test('shared guidance validates topic text, sources and comparison targets before packaging', async () => {
  const { sharedGuidanceErrors } = await import('../lib/design-guidance.js');
  const principles = { title: 'Principles', intro: 'Start here', sections: { Choices: 'Compare controls.' } };
  const comparisons = { Actions: ['button', 'link'] };
  const check = (changes) => sharedGuidanceErrors({ principles, comparisons, ...changes }, configs);
  assert.deepEqual(check({}), []);
  assert.ok(check({ principles: { ...principles, sections: { Choices: '  ' } } }).length);
  assert.ok(check({ principles: { ...principles, references: [{ title: 'Source', url: 'javascript:void(0)' }] } }).length);
  assert.ok(check({ comparisons: { Actions: ['link', 'link'] } }).length);
  assert.match(check({ comparisons: { Actions: ['button', 'missing'] } })[0], /missing/);
});
