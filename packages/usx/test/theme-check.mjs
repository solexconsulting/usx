// theme-check.mjs — the single theme guardrail test for the USX styles.
//
// Compiles core and optional Chat Sass entry points and asserts the "static by default,
// no fallback" architecture plus manifest parity:
//   1. default build (src/index.scss, hooks null) has zero global theme var()
//      refs — unconfigured tokens are dropped so USWDS defaults show through.
//   2. themed build (src/themed.scss, hooks on) uses only bare global theme
//      var() refs — runtime values come from theme.css. Component-local
//      properties may retain fallbacks for per-instance overrides.
//   3. neither build leaks a literal "null" (an unguarded composite value).
//   4. every theme var() in the themed build has a manifest entry.
//   5. every manifest entry is consumed by the themed build, unless listed in
//      UNCONSUMED (published for downstream Sass / theme.css chains only).
//   6. every manifest `derivedFrom` names a real manifest entry.
//   7. Sass emits no warnings (deprecations are treated as failures).
//
// Usage: node test/theme-check.mjs   (from packages/usx; also `pnpm test`)

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as sass from 'sass';
import { themeManifest } from '@solexllc/usx-theme/theme-manifest';

const pkgDir = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
// Sass warnings (deprecations, @warn) are collected and reported as failures.
const sassWarnings = [];
// Resolve from the React consumer: Sass's package importer does not support
// self-references. This checks the public export paths through a real install.
const compilePackage = (...entries) => sass.compileString(entries.map((entry, index) =>
  `@use 'pkg:@solexllc/usx${entry}' as entry${index};`
).join('\n'), {
  importers: [new sass.NodePackageImporter(path.resolve(pkgDir, '../usx-react'))],
  logger: { warn: (message) => sassWarnings.push(message) },
}).css;
const coreCss = compilePackage('');
const coreThemedCss = compilePackage('/themed');
const chatCss = compilePackage('/chat');
const chatThemedCss = compilePackage('/chat/themed');
const defaultCss = coreCss + '\n' + chatCss;
const themedCss = coreThemedCss + '\n' + chatThemedCss;

// Tokens published by the theme layer but never referenced directly in
// compiled component CSS — either unused so far, or consumed only through
// theme.css's own var() fallback chains (e.g. --usx-radius-button:
// var(--usx-radius-field)). If one starts appearing in CSS, remove it here.
const UNCONSUMED = new Set([
  '--usx-color-primary-light',
  '--usx-color-primary-vivid',
  '--usx-color-secondary-lighter',
  '--usx-color-secondary-light',
  '--usx-color-secondary-vivid',
  '--usx-color-secondary-dark',
  '--usx-color-accent-cool-dark',
  '--usx-color-accent-cool-darker',
  '--usx-color-accent-warm-lighter',
  '--usx-color-accent-warm-dark',
  '--usx-color-accent-warm-darker',
  '--usx-color-base-lightest',
  '--usx-color-base-lighter',
  '--usx-color-base-light',
  '--usx-color-base-dark',
  '--usx-color-base-ink',
  '--usx-color-base-hover',
  '--usx-color-base-active',
  '--usx-color-info-light',
  '--usx-color-info-dark',
  '--usx-color-info-darker',
  '--usx-color-warning-light',
  '--usx-color-warning-dark',
  '--usx-color-warning-darker',
  '--usx-color-success-light',
  '--usx-color-success-dark',
  '--usx-color-success-darker',
  '--usx-color-error-light',
  '--usx-color-error-dark',
  '--usx-color-error-darker',
  '--usx-color-emergency-dark',
  '--usx-color-disabled-lighter',
  '--usx-color-disabled-light',
  '--usx-color-disabled-dark',
  '--usx-color-disabled-darker',
  '--usx-color-visited',
  '--usx-spacing-sm',
  '--usx-spacing-xl',
  '--usx-typography-font-family-base',
  '--usx-typography-font-size-base',
  '--usx-typography-font-weight-regular',
  '--usx-typography-font-weight-bold',
  '--usx-typography-line-height-base',
  '--border-width-md',
]);

// Every theme var() occurrence as { name, fallback }, nested-paren safe.
function themeVarRefs(css) {
  const refs = [];
  const marker = /var\(--(?:usx-|border-)/g;
  let match;
  while ((match = marker.exec(css)) !== null) {
    const i = match.index;
    let depth = 0;
    let j = i;
    for (; j < css.length; j++) {
      if (css[j] === '(') depth++;
      else if (css[j] === ')' && --depth === 0) break;
    }
    const inner = css.slice(i + 'var('.length, j);
    const comma = inner.indexOf(',');
    refs.push({ name: (comma === -1 ? inner : inner.slice(0, comma)).trim(), fallback: comma !== -1 ? inner : null });
    marker.lastIndex = i + 'var('.length; // rescan inside for nested theme var() references
  }
  return refs;
}

const errors = [];
const normalizeCss = (css) => css.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s+/g, ' ').trim();
for (const [entries, separate] of [[['', '/chat'], defaultCss], [['/themed', '/chat/themed'], themedCss]]) {
  const together = compilePackage(...entries);
  if (normalizeCss(together) !== normalizeCss(separate)) {
    errors.push(`${entries.join(' + ')} differs when compiled together`);
  }
}
for (const css of [coreCss, coreThemedCss]) {
  if (css.includes('.usx-chat')) errors.push('core styles must not include Chat');
}
for (const css of [chatCss, chatThemedCss]) {
  if (!css.includes('.usx-chat__panel') || !css.includes('.usx-chat-composer')) errors.push('Chat styles must include the window and composer');
  if (/^\.usx-popover[\s.{:]/m.test(css)) errors.push('Chat styles must not duplicate core Popover styles');
}
const byVar = new Map(themeManifest.map((t) => [t.cssVar, t]));
const byName = new Map(themeManifest.map((t) => [t.name, t]));

for (const [name, parent] of Object.entries({
  'card-bg': 'surface-3',
  'card-text': 'text-ink',
  'card-heading-text': 'card-text',
  'card-media-bg': 'surface-3',
  'card-border-color': 'color-border-subtle',
  'card-radius': 'radius-box',
  'card-border-width': 'border-width-md',
  'pagination-button-radius': 'radius-button',
})) {
  const token = byName.get(name);
  const parentToken = byName.get(parent);
  if (!token || !parentToken || token.defaultValue !== `var(${parentToken.cssVar})`) {
    errors.push(`${name} must follow ${parent} by default`);
  }
}

for (const selector of ['.usa-card.usx-card > .usa-card__container', '.usa-card.usx-card.usa-card--flag.usa-card--media-right', '.usa-card__media--inset .usa-card__img']) {
  if (!themedCss.includes(selector)) errors.push(`missing themed card selector: ${selector}`);
}

// Read emitted declarations without splitting commas inside :where/:not.
function cssRules(css) {
  const rules = [];
  const clean = css.replace(/\/\*[\s\S]*?\*\//g, '');
  for (const [, selectorText, body] of clean.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    const selectors = [];
    let depth = 0;
    let start = 0;
    for (let i = 0; i <= selectorText.length; i++) {
      if ('(['.includes(selectorText[i])) depth++;
      if (')]'.includes(selectorText[i])) depth--;
      if (i === selectorText.length || (selectorText[i] === ',' && depth === 0)) {
        selectors.push(selectorText.slice(start, i).replace(/\s+/g, ' ').trim());
        start = i + 1;
      }
    }
    const declarations = new Map();
    for (const declaration of body.split(';')) {
      const colon = declaration.indexOf(':');
      if (colon > 0) declarations.set(declaration.slice(0, colon).trim(), declaration.slice(colon + 1).trim());
    }
    for (const selector of selectors) rules.push({ selector, declarations });
  }
  return rules;
}

function expectDeclaration(rules, label, selector, property, expected) {
  const actual = rules.filter((rule) => rule.selector === selector && rule.declarations.has(property)).at(-1)?.declarations.get(property);
  if (actual !== expected) errors.push(`${label}: ${selector} ${property} is ${actual}, expected ${expected}`);
}

const defaultRules = cssRules(defaultCss);
const themedRules = cssRules(themedCss);
expectDeclaration(themedRules, 'themed card', '.usx-card .usa-card__container', 'font-family', 'var(--usx-font-family)');
expectDeclaration(themedRules, 'themed card heading', '.usx-card .usa-card__heading', 'font-family', 'var(--usx-font-family-heading)');
expectDeclaration(themedRules, 'themed card heading', '.usx-card .usa-card__heading', 'font-weight', 'var(--usx-font-weight-bold)');
for (const [name, value] of [['input-bg', 'var(--usx-surface-1)'], ['input-text', 'var(--usx-text-ink)'], ['input-placeholder', 'var(--usx-text-subtle)']]) {
  if (byName.get(name)?.defaultValue !== value) errors.push(`${name} must follow its surface or text role`);
}
for (const selector of [
  '.usa-input.usx-input:not(:disabled, [aria-disabled=true])::placeholder',
  '.usa-combo-box__input:not(:disabled, [aria-disabled=true])::placeholder',
  '.usa-textarea.usx-textarea:not(:disabled, [aria-disabled=true])::placeholder',
  '.usa-select.usx-select:has(> option:first-child:checked):not(:disabled, [aria-disabled=true])',
]) {
  expectDeclaration(defaultRules, 'unconfigured placeholder color', selector, 'color', undefined);
  expectDeclaration(themedRules, 'runtime placeholder color', selector, 'color', 'var(--usx-input-placeholder)');
}
const selectIconSource = fs.readFileSync(path.join(pkgDir, 'src/components/_select.scss'), 'utf8');
const uswdsSelectIcon = fs.readFileSync(path.resolve(pkgDir, '../../node_modules/@uswds/uswds/dist/img/usa-icons/unfold_more.svg'), 'utf8');
const uswdsSelectPath = uswdsSelectIcon.match(/<path d="([^"]+)"/)?.[1];
if (!uswdsSelectPath || !selectIconSource.includes(uswdsSelectPath)) {
  errors.push('Select icon must use the exact USWDS unfold_more path');
}
const selectIconSelector = '.usa-select.usx-select:not(:disabled, [aria-disabled=true], [multiple])';
expectDeclaration(defaultRules, 'unconfigured select icon', selectIconSelector, 'background-image', undefined);
expectDeclaration(themedRules, 'themed select icon blend', selectIconSelector, 'background-blend-mode', 'difference, normal');
for (const name of ['clear-input', 'toggle-list']) {
  const selector = `.usa-combo-box__${name}:not(:disabled, [aria-disabled=true])`;
  expectDeclaration(defaultRules, 'unconfigured combo icon', selector, 'background-image', undefined);
  expectDeclaration(themedRules, 'themed combo icon', selector, 'background-image', 'none');
  expectDeclaration(defaultRules, 'unconfigured combo icon color', `${selector}::before`, 'background-color', undefined);
  expectDeclaration(themedRules, 'runtime combo icon color', `${selector}::before`, 'background-color', 'var(--usx-input-text)');
  if (!themedRules.some((rule) => rule.selector === `${selector}::before` && rule.declarations.get('mask')?.includes('data:image/svg+xml'))) {
    errors.push(`${name} must use a themeable icon mask`);
  }
}
for (const selector of [
  '.usa-input.usx-input:not(:disabled, [aria-disabled=true])',
  '.usa-select.usx-select:not(:disabled, [aria-disabled=true])',
  '.usa-textarea.usx-textarea:not(:disabled, [aria-disabled=true])',
  '.usa-combo-box__input:not(:disabled, [aria-disabled=true])',
  '.usa-combo-box__list',
]) {
  for (const [property, token] of [['background-color', 'input-bg'], ['color', 'input-text']]) {
    expectDeclaration(defaultRules, 'unconfigured field color', selector, property,
      selector === '.usa-combo-box__list' && property === 'color' ? '#1b1b1b' : undefined);
    expectDeclaration(themedRules, 'runtime field color', selector, property, `var(--usx-${token})`);
  }
}
for (const selector of [
  '.usa-table.usx-table.usa-table--striped tbody tr:nth-child(odd) td',
  '.usa-table.usx-table.usa-table--striped tbody tr:nth-child(odd) th',
  '.usx-data-table.usx-data-table--striped tbody tr:nth-child(odd of .usx-data-table__row) > *',
]) {
  expectDeclaration(defaultRules, 'unthemed stripe text stays native', selector, 'color', undefined);
  expectDeclaration(themedRules, 'striped cells use the theme ink', selector, 'color', 'var(--usx-table-stripe-text)');
}
const sortedStates = [
  ['header', '.usa-table.usx-table thead th[aria-sort]', '.usx-data-table.usa-table thead th[aria-sort]', '#97d4ea'],
  ['column', '.usa-table.usx-table td[data-sort-active]', '.usx-data-table.usa-table tbody [data-sort-active]', '#e1f3f8'],
  ['stripe', '.usa-table.usx-table.usa-table--striped tbody tr:nth-child(odd) > [data-sort-active]', '.usx-data-table.usx-data-table--striped tbody tr:nth-child(odd of .usx-data-table__row) > [data-sort-active]', '#c3ebfa'],
];
for (const [state, tableSelector, dataTableSelector, defaultColor] of sortedStates) {
  const token = `table-sorted-${state}`;
  expectDeclaration(defaultRules, 'unthemed Table preserves USWDS sorted colors', tableSelector, 'background-color', undefined);
  expectDeclaration(themedRules, 'themed Table sorted color', tableSelector, 'background-color', `var(--usx-${token}-bg)`);
  expectDeclaration(defaultRules, 'unthemed DataTable matches USWDS sorted colors', dataTableSelector, 'background', defaultColor);
  expectDeclaration(themedRules, 'themed DataTable sorted color', dataTableSelector, 'background', `var(--usx-${token}-bg)`);
  expectDeclaration(defaultRules, 'unthemed Table preserves USWDS sorted text', tableSelector, 'color', undefined);
  expectDeclaration(themedRules, 'themed Table sorted text', tableSelector, 'color', `var(--usx-${token}-text)`);
  expectDeclaration(defaultRules, 'unthemed DataTable matches USWDS sorted text', dataTableSelector, 'color', '#1b1b1b');
  expectDeclaration(themedRules, 'themed DataTable sorted text', dataTableSelector, 'color', `var(--usx-${token}-text)`);
}
for (const [state, tableSelector, dataTableSelector, defaultColor] of [
  ['unsorted', '.usa-table.usx-table th[data-sortable]:not([aria-sort]) .usa-table__header__button .usa-icon > g.unsorted', '.usx-data-table th[data-usx-sortable]:not([aria-sort]) .usx-data-table__sort-icon > .unsorted', '#71767a'],
  ['sorted', '.usa-table.usx-table th[data-sortable][aria-sort=ascending] .usa-table__header__button .usa-icon > g.ascending', '.usx-data-table th[data-usx-sortable][aria-sort=ascending] .usx-data-table__sort-icon > .ascending', '#1b1b1b'],
]) {
  const token = `table-${state}-icon-color`;
  expectDeclaration(defaultRules, 'unthemed Table preserves USWDS sort icon', tableSelector, 'fill', undefined);
  expectDeclaration(themedRules, 'themed Table sort icon', tableSelector, 'fill', `var(--usx-${token})`);
  expectDeclaration(defaultRules, 'unthemed DataTable matches USWDS sort icon', dataTableSelector, 'fill', defaultColor);
  expectDeclaration(themedRules, 'themed DataTable sort icon', dataTableSelector, 'fill', `var(--usx-${token})`);
}
for (const [name, defaultValue] of [
  ['table-sorted-header-bg', 'var(--usx-color-accent-cool-light)'],
  ['table-sorted-column-bg', 'var(--usx-color-accent-cool-lighter)'],
  ['table-sorted-stripe-bg', '#c3ebfa'],
]) {
  if (byName.get(name)?.defaultValue !== defaultValue) errors.push(`${name} must default to the USWDS color ${defaultValue}`);
}
for (const property of ['background-color', 'color', 'border-color', 'border-width', 'border-radius']) {
  expectDeclaration(defaultRules, 'unconfigured card cosmetics preserve USWDS', '.usa-card.usx-card > .usa-card__container', property, undefined);
}
expectDeclaration(defaultRules, 'unconfigured card heading preserves USWDS', '.usa-card.usx-card .usa-card__heading', 'color', undefined);
const borderComponents = [
  ['.usa-card.usx-card > .usa-card__container', 'border-color', 'usx-card-border-color', 'subtle'],
  // Ink borders have no shared border role; leave their USWDS defaults alone
  // until a component override or runtime hook is explicitly enabled.
  ['.usa-table.usx-table td', 'border-color', 'usx-table-border', null],
  ['.usa-table.usx-table th', 'border-color', 'usx-table-border', null],
  ['.usx-data-table.usa-table :is(th, td)', 'border-color', 'usx-table-border', null],
  ['.usa-table.usx-table.usa-table--stacked tr', 'border-color', 'usx-table-border', null],
  ['.usa-table.usx-table.usa-table--stacked tr:first-child > :first-child', 'border-top-color', 'usx-table-border', null],
  ['.usa-table.usx-table.usa-table--stacked-header tr', 'border-color', 'usx-table-border', null],
  ['.usa-table.usx-table.usa-table--stacked-header tr:first-child > :first-child', 'border-top-color', 'usx-table-border', null],
  ['.usx-collection .usa-collection__item', 'border-top-color', 'usx-collection-border', null],
  ['.usa-file-input__target', 'border-color', 'usx-file-input-border', 'muted'],
  ['.usx-file-input__file-item', 'border-color', 'usx-file-input-item-border', 'muted'],
  ['.usx-pagination__nav .usa-pagination__button:not(.usa-current)', 'border-color', 'usx-pagination-button-border', 'muted'],
  ['.usa-in-page-nav__list', 'border-left-color', 'usx-in-page-nav-border', 'muted'],
  ['.usx-sidenav.usa-sidenav', 'border-bottom-color', 'usx-sidenav-border', 'subtle'],
  ['.usx-task-list', 'border-color', 'usx-task-list-border', 'subtle'],
  ['.usa-range::-webkit-slider-runnable-track', 'border-color', 'usx-range-slider-track-border', 'default'],
];
for (const [selector, property, token] of borderComponents) {
  expectDeclaration(defaultRules, 'unconfigured border leaves USWDS intact', selector, property, undefined);
  expectDeclaration(themedRules, 'runtime component border', selector, property, `var(--${token})`);
}

const customBorders = { default: '#135791', subtle: '#246802', muted: '#357913', inverse: '#468024' };
const borderConfig = `
  $usx-color-border: ${customBorders.default},
  $usx-color-border-subtle: ${customBorders.subtle},
  $usx-color-border-muted: ${customBorders.muted},
  $usx-color-border-inverse: ${customBorders.inverse},
  $usx-text-ink: #579135,
  $usx-color-error: #a10000,
  $usx-color-success: #006100,
  $usx-radius-button: 0.75rem,
`;
const compileBorders = (extra = '') => cssRules(sass.compileString(`
  @use 'pkg:@solexllc/usx-theme/variables' with (${borderConfig}${extra});
  @use '../src/index';
`, {
  url: new URL('file://' + path.join(pkgDir, 'test', 'inline.scss')),
  importers: [new sass.NodePackageImporter(pkgDir)],
  logger: { warn: (message) => sassWarnings.push(message) },
}).css);
const customRules = compileBorders();
const paginationButton = '.usx-pagination__nav .usa-pagination__button';
expectDeclaration(defaultRules, 'unconfigured pagination radius preserves USWDS', paginationButton, 'border-radius', undefined);
expectDeclaration(themedRules, 'runtime pagination radius hook', paginationButton, 'border-radius', 'var(--usx-pagination-button-radius)');
expectDeclaration(customRules, 'pagination inherits the shared button radius', paginationButton, 'border-radius', '0.75rem');
for (const [selector, property, , role] of borderComponents) {
  expectDeclaration(customRules, 'custom Sass border scale', selector, property, customBorders[role]);
}

const processCounter = '.usx-process-list .usa-process-list__item::before';
expectDeclaration(defaultRules, 'unconfigured process counter preserves USWDS', processCounter, 'border-color', undefined);
expectDeclaration(themedRules, 'runtime process counter border hook', processCounter, 'border-color', 'var(--usx-process-list-counter-border)');
expectDeclaration(customRules, 'process counter border follows ink instead of shared border colors', processCounter, 'border-color', '#579135');
expectDeclaration(customRules, 'process counter text follows ink', processCounter, 'color', '#579135');

function expectTooltip(rules, label, background, text) {
  expectDeclaration(rules, label, '.usx-tooltip .usa-tooltip__body', 'background-color', background);
  expectDeclaration(rules, label, '.usx-tooltip .usa-tooltip__body::after', 'border-right-color', background);
  expectDeclaration(rules, label, '.usx-tooltip .usa-tooltip__body', 'color', text);
}
expectTooltip(defaultRules, 'unconfigured tooltip leaves USWDS colors intact', undefined, undefined);
expectTooltip(themedRules, 'runtime tooltip hooks', 'var(--usx-tooltip-bg)', 'var(--usx-tooltip-text)');
expectTooltip(customRules, 'inverse surface defaults to configured ink', '#579135', undefined);
expectDeclaration(defaultRules, 'unconfigured inverse surface utility', '.bg-surface-inverse', 'background-color', undefined);
expectDeclaration(themedRules, 'runtime inverse surface utility', '.bg-surface-inverse', 'background-color', 'var(--usx-surface-inverse) !important');
expectDeclaration(customRules, 'inverse surface utility defaults to ink', '.bg-surface-inverse', 'background-color', '#579135 !important');

const tooltipRules = cssRules(sass.compileString(`
  @use 'pkg:@solexllc/usx-theme/variables' with (
    $usx-text-ink: #102030,
    $usx-surface-inverse: #bcd123,
    $usx-text-inverse: #234bcd,
  );
  @use '../src/components/tooltip';
  @use '../src/utilities';
`, {
  url: new URL('file://' + path.join(pkgDir, 'test', 'inline.scss')),
  importers: [new sass.NodePackageImporter(pkgDir)],
  logger: { warn: (message) => sassWarnings.push(message) },
}).css);
expectTooltip(tooltipRules, 'tooltip follows independent inverse roles', '#bcd123', '#234bcd');
for (const selector of ['.bg-surface-inverse', '.before-bg-surface-inverse::before', '.after-bg-surface-inverse::after']) {
  expectDeclaration(tooltipRules, 'inverse utility follows the same surface as tooltip', selector, 'background-color', '#bcd123 !important');
}

function expectCheckableOutline(rules, label, expected) {
  for (const [container, input, pseudo] of [
    ['.usx-checkbox', '.usa-checkbox__input', '.usa-checkbox__label::before'],
    ['.usa-radio.usx-radio', '.usa-radio__input', '.usa-radio__label::before'],
  ]) {
    const outlines = rules.filter((rule) => rule.selector.startsWith(`${container} ${input}:where(`) && rule.selector.endsWith(` + ${pseudo}`));
    const shadows = outlines.filter((rule) => rule.declarations.has('box-shadow')).map((rule) => rule.declarations.get('box-shadow'));
    if (expected === undefined ? shadows.length : !shadows.length || shadows.some((shadow) => shadow !== `0 0 0 2px ${expected}`)) {
      errors.push(`${label}: ${pseudo} outline is ${shadows.join(', ') || 'unset'}, expected ${expected ?? 'unset'}`);
    }
  }
}
expectCheckableOutline(defaultRules, 'unconfigured checkables preserve USWDS ink', undefined);
expectCheckableOutline(customRules, 'shared border scale does not change checkable ink', undefined);
expectCheckableOutline(themedRules, 'runtime checkable component hook', 'var(--usx-checkable-border)');
for (const selector of [
  '.usx-checkbox .usa-checkbox__label::before',
  '.usa-radio.usx-radio .usa-radio__label::before',
]) {
  expectDeclaration(defaultRules, 'unconfigured checkable background preserves USWDS', selector, 'background-color', undefined);
  expectDeclaration(themedRules, 'shared checkable background hook', selector, 'background-color', 'var(--usx-checkable-bg)');
}
const activeCheckbox = '.usx-checkbox .usa-checkbox__input:is(:checked, :indeterminate, [data-indeterminate]):not(:disabled, [aria-disabled=true])';
for (const [selector, property] of [
  [`${activeCheckbox} + .usa-checkbox__label::before`, 'background-color'],
  [`${activeCheckbox}.usa-checkbox__input--tile + .usa-checkbox__label`, 'border-color'],
]) {
  expectDeclaration(defaultRules, 'unconfigured active checkbox preserves USWDS color', selector, property, undefined);
  expectDeclaration(themedRules, 'checked and indeterminate checkboxes share the theme primary', selector, property, 'var(--usx-color-primary)');
}
for (const [role, value] of Object.entries(customBorders)) {
  const selector = `.border-${role}`;
  const token = `--usx-color-border${role === 'default' ? '' : `-${role}`}`;
  expectDeclaration(defaultRules, 'unconfigured utility', selector, 'border-color', undefined);
  expectDeclaration(themedRules, 'runtime border utility', selector, 'border-color', `var(${token}) !important`);
  expectDeclaration(customRules, 'custom Sass border utility', selector, 'border-color', `${value} !important`);
}

// A neutral border must never erase validation or disabled state styling.
for (const selector of ['.usa-input', '.usa-select', '.usa-input-group', '.usa-combo-box__input', '.usa-textarea']) {
  const neutral = customRules.filter((rule) => rule.selector.startsWith(`${selector}:where(`) && rule.declarations.has('border-color'));
  if (!neutral.length) errors.push(`${selector}: missing guarded neutral border`);
  for (const rule of neutral) {
    if (rule.declarations.get('border-color') !== customBorders.default) errors.push(`${selector}: neutral border does not use the default role`);
    for (const state of ['.usa-input--error', '.usa-input--success', ':disabled']) {
      if (!rule.selector.includes(':not(') || !rule.selector.includes(state)) errors.push(`${selector}: neutral border must exclude ${state}`);
    }
  }
  expectDeclaration(customRules, 'no unguarded form border', selector, 'border-color', undefined);
}
for (const selector of ['.usa-input.usx-input', '.usa-select.usx-select', '.usa-textarea.usx-textarea']) {
  expectDeclaration(customRules, 'error border preserved', `${selector}.usa-input--error`, 'border-color', '#a10000');
  expectDeclaration(customRules, 'success border preserved', `${selector}.usa-input--success:not(.usa-input--error)`, 'border-color', '#006100');
}

const componentOverrides = {
  'usx-card-border-color': '#abc123',
  'usx-table-border': '#def456',
  'usx-collection-border': '#789abc',
  'usx-checkable-border': '#ad17ce',
  'usx-process-list-counter-border': '#6a17bc',
  'usx-process-list-counter-text': '#7b28cd',
  'usx-file-input-border': '#612345',
  'usx-input-border': '#b15c2a',
  'usx-textarea-border': '#c26d3b',
  'usx-tooltip-bg': '#7d3f81',
  'usx-tooltip-text': '#f1e2d3',
  'usx-pagination-button-radius': '0',
};
const overrideRules = compileBorders(Object.entries(componentOverrides).map(([name, value]) => `$${name}: ${value},`).join('\n'));
expectDeclaration(overrideRules, 'pagination radius can independently be square', paginationButton, 'border-radius', '0');
expectDeclaration(overrideRules, 'pagination override preserves regular button radius', '.usa-button.usx-button:not(.usa-button--unstyled)', 'border-radius', '0.75rem');
for (const [selector, property, token, role] of borderComponents) {
  expectDeclaration(overrideRules, 'component override precedence', selector, property, componentOverrides[token] ?? customBorders[role]);
}
expectCheckableOutline(overrideRules, 'independent checkable border override', componentOverrides['usx-checkable-border']);
expectDeclaration(overrideRules, 'process counter border override wins independently', processCounter, 'border-color', componentOverrides['usx-process-list-counter-border']);
expectDeclaration(overrideRules, 'process counter text remains independently configurable', processCounter, 'color', componentOverrides['usx-process-list-counter-text']);
expectTooltip(overrideRules, 'explicit tooltip overrides win', componentOverrides['usx-tooltip-bg'], componentOverrides['usx-tooltip-text']);
expectDeclaration(overrideRules, 'tooltip override leaves inverse surface utility independent', '.bg-surface-inverse', 'background-color', '#579135 !important');
for (const selector of ['.usa-input', '.usa-select', '.usa-input-group', '.usa-combo-box__input', '.usa-textarea']) {
  const expected = componentOverrides[selector === '.usa-textarea' ? 'usx-textarea-border' : 'usx-input-border'];
  for (const rule of overrideRules.filter((rule) => rule.selector.startsWith(`${selector}:where(`) && rule.declarations.has('border-color'))) {
    if (rule.declarations.get('border-color') !== expected) errors.push(`${selector}: neutral border ignores its component override`);
  }
}

const inkBorderOptIns = {
  'usx-table-border': 'var(--usx-color-border-subtle)',
  'usx-collection-border': 'var(--usx-color-border)',
  'usx-checkable-border': 'var(--usx-color-border-muted)',
};
const optInRules = compileBorders(Object.entries(inkBorderOptIns).map(([name, value]) => `$${name}: ${value},`).join('\n'));
for (const [selector, property, token, role] of borderComponents) {
  if (role === null) expectDeclaration(optInRules, 'explicit border-role opt-in', selector, property, inkBorderOptIns[token]);
}
expectCheckableOutline(optInRules, 'explicit checkable border-role opt-in', inkBorderOptIns['usx-checkable-border']);

// Step segments communicate state through the same colors as their labels.
// Use distinct text/border palettes to catch accidental border-role fallbacks.
const stepPalette = { pending: '#5a6570', complete: '#193c66', current: '#2463a8', inverse: '#f5f6f7', surface: '#eef2f6' };
const compileStepIndicator = (extra = '') => cssRules(sass.compileString(`
  @use 'pkg:@solexllc/usx-theme/variables' with (
    ${borderConfig}
    $usx-text-muted: ${stepPalette.pending},
    $usx-text-inverse: ${stepPalette.inverse},
    $usx-surface-1: ${stepPalette.surface},
    $usx-color-primary-darker: ${stepPalette.complete},
    $usx-color-primary-dark: ${stepPalette.current},
    ${extra}
  );
  @use '../src/components/step-indicator';
`, {
  url: new URL('file://' + path.join(pkgDir, 'test', 'inline.scss')),
  importers: [new sass.NodePackageImporter(pkgDir)],
  logger: { warn: (message) => sassWarnings.push(message) },
}).css);

function expectStepPalette(rules, label, palette) {
  const base = '.usx-step-indicator';
  const segment = '.usa-step-indicator__segment';
  expectDeclaration(rules, label, `${base} ${segment}::after`, 'background-color', palette.pending);
  expectDeclaration(rules, label, `${base} ${segment}-label`, 'color', palette.pending);
  for (const state of ['complete', 'current']) {
    for (const pseudo of ['::before', '::after']) {
      expectDeclaration(rules, label, `${base} ${segment}--${state}${pseudo}`, 'background-color', palette[state]);
    }
    expectDeclaration(rules, label, `${base} ${segment}--${state} ${segment}-label`, 'color', palette[state]);
    // Base and state bar selectors have equal specificity, so state fills
    // must follow the pending fill to win on completed/current segments.
    const colorIndex = (selector) => rules.findLastIndex((rule) => rule.selector === selector && rule.declarations.has('background-color'));
    if (colorIndex(`${base} ${segment}::after`) >= colorIndex(`${base} ${segment}--${state}::after`)) {
      errors.push(`${label}: pending bar color would override the ${state} state`);
    }
  }
  for (const variant of ['counters', 'counters-sm']) {
    const counterBase = `${base}.usa-step-indicator--${variant}`;
    const pending = `${counterBase} ${segment}::before`;
    expectDeclaration(rules, label, pending, 'background-color', palette.surface);
    expectDeclaration(rules, label, pending, 'color', palette.pending);
    expectDeclaration(rules, label, pending, 'box-shadow', `inset 0 0 0 0.25rem ${palette.ring ?? palette.pending}, 0 0 0 0.25rem ${palette.surface}`);
    for (const state of ['complete', 'current']) {
      const filled = `${counterBase} ${segment}--${state}::before`;
      expectDeclaration(rules, label, filled, 'background-color', palette[state]);
      expectDeclaration(rules, label, filled, 'color', palette.inverse);
      expectDeclaration(rules, label, filled, 'box-shadow', `0 0 0 0.25rem ${palette.surface}`);
    }
  }
  expectDeclaration(rules, label, `${base} .usa-step-indicator__current-step`, 'color', palette.inverse);
}
expectStepPalette(compileStepIndicator(), 'step indicator uses text/state colors', stepPalette);
expectStepPalette(compileStepIndicator('$usx-step-indicator-segment-label-text: #4b5967,'), 'custom pending label also colors bar and ring', { ...stepPalette, pending: '#4b5967' });
expectStepPalette(themedRules, 'runtime step indicator colors', {
  pending: 'var(--usx-text-muted)',
  ring: 'var(--usx-step-indicator-segment-pending-border)',
  complete: 'var(--usx-color-primary-darker)',
  current: 'var(--usx-color-primary-dark)',
  inverse: 'var(--usx-text-inverse)',
  surface: 'var(--usx-step-indicator-bg)',
});

const compileGuard = (body) => sass.compileString(
  `@use 'pkg:@solexllc/usx-theme/variables' as *; .probe { ${body} }`,
  {
    importers: [new sass.NodePackageImporter(pkgDir)],
    logger: { warn: (message) => sassWarnings.push(message) },
  }
).css;

for (const value of ['null', 'false', '0', 'true', '#123456', 'var(--test-token)', '(1px 2px)', '(Arial, sans-serif)', '""']) {
  const guarded = compileGuard(`@if ${value} { color: ${value}; }`);
  const shorthand = compileGuard(`color: usx-when(${value});`);
  if (shorthand !== guarded) errors.push(`usx-when(${value}) differs from an explicit guard`);
}

for (const condition of ['null', 'false', '0', 'true']) {
  const guarded = compileGuard(`@if ${condition} { border: 1px solid red; }`);
  const composite = compileGuard(`border: usx-when(${condition}, 1px solid red);`);
  if (composite !== guarded) errors.push(`usx-when(${condition}, composite) differs from an explicit guard`);
}

for (const w of sassWarnings) errors.push(`sass warning: ${w}`);

// Component-scoped custom properties are per-instance values rather than
// global theme tokens. They need CSS fallbacks in both builds so hosts can
// override them without adding entries to the theme manifest.
const localInlineVars = new Set([
  '--usx-data-table-row-bg',
  '--usx-chat-width',
  '--usx-chat-height',
  '--usx-chat-menu-max-height',
]);
if (themeVarRefs(defaultCss).some((ref) => !localInlineVars.has(ref.name))) {
  errors.push('default build contains theme var() references — unconfigured tokens must be omitted, not var()-wrapped');
}
for (const [label, css] of [['default', defaultCss], ['themed', themedCss]]) {
  if (/:\s*[^;{}]*\bnull\b/.test(css)) errors.push(`${label} build contains a literal "null" value — a composite declaration needs an @if guard`);
}

const seen = new Set();
for (const ref of themeVarRefs(themedCss)) {
  if (localInlineVars.has(ref.name)) continue;
  if (ref.fallback) errors.push(`themed build uses a fallback: var(${ref.fallback}) — fallbacks are not allowed`);
  if (!byVar.has(ref.name)) errors.push(`no manifest entry for ${ref.name}`);
  seen.add(ref.name);
}
for (const t of themeManifest) {
  if (!seen.has(t.cssVar) && !UNCONSUMED.has(t.cssVar)) errors.push(`manifest entry ${t.cssVar} never appears in compiled CSS`);
  if (seen.has(t.cssVar) && UNCONSUMED.has(t.cssVar)) errors.push(`${t.cssVar} is listed in UNCONSUMED but is now consumed — remove it from the list`);
  if (t.derivedFrom && !byName.has(t.derivedFrom)) errors.push(`${t.name}: derivedFrom "${t.derivedFrom}" is not a manifest token`);
}

if (errors.length) {
  console.error(`FAIL: theme check (${errors.length} issue(s)):`);
  for (const e of [...new Set(errors)]) console.error(`  - ${e}`);
  process.exit(1);
}
console.log(
  `PASS: theme check — default build has no global theme refs; themed build has ${seen.size} bare global theme refs covering ${themeManifest.length} manifest entries; no global theme fallbacks or null leaks.`
);
