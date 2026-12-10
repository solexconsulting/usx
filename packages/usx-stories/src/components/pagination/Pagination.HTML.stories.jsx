import React from 'react';
import reactSnapshot from '../../../../usx-react/src/components/pagination/pagination.react-snapshot.html?raw';
import djangoSnapshot from '../../../../usx-react/src/components/pagination/pagination.django-snapshot.html?raw';
import markup from '../../../../usx-react/src/components/pagination/pagination.html?raw';
import { expect, userEvent, waitFor } from 'storybook/test';
import { AsyncResults as ReactResults, storyDefs } from './Pagination.React.stories.jsx';
import { AsyncResults as DjangoResults } from './Pagination.Django.stories.jsx';
import { componentInit } from '../../utils/storyHelpers.jsx';
import { createAllVariantsPlay, sectionTitle, snapshotId } from '../../utils/playHelpers.js';

export default {
  title: 'HTML/USWDS/Pagination',
  tags: ['USWDS', 'autodocs'],
  decorators: componentInit('pagination'),
};

export const Default = {
  parameters: { docs: { source: { code: markup } } },
  render: () => <div dangerouslySetInnerHTML={{ __html: markup }} />,
};

const checkBackend = async ({ canvasElement }) => {
  const current = () => [...canvasElement.querySelectorAll('[aria-current="page"]')].map((link) => link.textContent);
  const heading = () => canvasElement.querySelector('.usa-card__heading');
  const summary = () => canvasElement.querySelector('.usx-pagination__summary');
  await waitFor(() => expect(current()).toEqual(['1']));
  await userEvent.click(canvasElement.querySelector('[aria-label="Page 2"]'));
  await waitFor(() => expect(current()).toEqual(['2']));
  await expect(heading()).toHaveTextContent('Record 3');
  await expect(summary()).toHaveTextContent('Showing 3–4 of 8 cards');
  await userEvent.click(canvasElement.querySelector('.usa-pagination__next-page'));
  await waitFor(() => expect(current()).toEqual(['3']));
  await expect(heading()).toHaveTextContent('Record 5');
  await userEvent.selectOptions(canvasElement.querySelector('.usx-pagination__step-options select'), '4');
  await waitFor(() => expect(current()).toEqual(['1']));
  await expect(summary()).toHaveTextContent('Showing 1–4 of 8 cards');
  await expect(canvasElement.querySelectorAll('.usa-card')).toHaveLength(4);
};

export const BackendReact = { ...ReactResults, play: checkBackend };
export const BackendDjango = { ...DjangoResults, play: checkBackend };

const ellipsis = '…';
const pageSequences = {
  Default: [1, ellipsis, 9, 10, 11, ellipsis, 24],
  EventLinks: [1, 2, 3, 4, 5, ellipsis, 10],
  HashLinks: [1, 2, 3],
  AsyncResults: [1, 2, 3, 4],
  Unbounded: [1, ellipsis, 4, 5, 6, ellipsis],
  NoStepOptions: [1, 2, 3, 4, 5, ellipsis, 10],
  NavigationOnly: [1, ellipsis, 4, 5, 6, ellipsis, 10],
  SpanishLocale: [1, ellipsis, 9, 10, 11, ellipsis, 24],
  FewPages: [1, 2, 3],
  SinglePage: [],
  NoResults: [],
  FirstPage: [1, 2, 3, 4, 5, ellipsis, 24],
  LastPage: [1, ellipsis, 6, 7, 8, 9, 10],
  ArrowsOnly: [],
  ArrowsOnlyNoExtras: [],
  IconOnlyArrows: [1, ellipsis, 9, 10, 11, ellipsis, 24],
  WithSummaryAndStepOptions: [1, ellipsis, 9, 10, 11, ellipsis, 24],
};

const checkNavigation = (section, def, key) => async () => {
  const nav = section.matches('nav') ? section : section.querySelector('nav.usa-pagination');
  const size = def.pageSize ?? def.initialPageSize ?? 10;
  const last = def.totalItems === undefined || def.unbounded ? undefined : Math.max(1, Math.ceil(def.totalItems / size));
  if (last === 1) {
    await expect(nav).toBeNull();
    return;
  }
  await expect(nav).toHaveAccessibleName(def.ariaLabel ?? 'Pagination');
  await expect(nav).toHaveClass('usa-pagination', 'usx-pagination__nav');
  await expect(Boolean(nav.classList.contains('usx-pagination__arrows-only'))).toBe(Boolean(def.arrowsOnly));
  const page = def.currentPage ?? def.initialPage;
  await expect(nav).toHaveAttribute('data-usx-pagination-current-page', String(page));
  await expect(nav).toHaveAttribute('data-usx-pagination-page-size', String(size));
  await expect(nav).toHaveAttribute('data-usx-pagination-total-items', String(def.totalItems ?? ''));
  const prefix = def.pageUrlPrefix;
  const hrefFor = (number) => prefix?.startsWith('#')
    ? new RegExp(`^#(?:react-|django-)?${prefix.slice(1)}${number}$`)
    : prefix ? `${prefix}${number}` : '#';
  const checkHref = (link, href) => href instanceof RegExp
    ? expect(link.getAttribute('href')).toMatch(href)
    : expect(link).toHaveAttribute('href', href);
  const previous = nav.querySelector('.usa-pagination__previous-page');
  const next = nav.querySelector('.usa-pagination__next-page');
  await checkHref(previous, page === 1 ? '#' : hrefFor(page - 1));
  await checkHref(next, last === page ? '#' : hrefFor(page + 1));
  await expect(previous).toHaveAttribute('data-usx-pagination-page', String(page - 1));
  await expect(next).toHaveAttribute('data-usx-pagination-page', String(page + 1));
  await expect(previous).toHaveAttribute('aria-label', `${def.prevLabel ?? 'Previous'} page`);
  await expect(next).toHaveAttribute('aria-label', `${def.nextLabel ?? 'Next'} page`);
  await expect(Boolean(previous.hasAttribute('aria-disabled'))).toBe(page === 1);
  await expect(Boolean(next.hasAttribute('aria-disabled'))).toBe(last === page);
  if (page === 1) await expect(previous).toHaveAttribute('tabindex', '-1');
  if (last === page) await expect(next).toHaveAttribute('tabindex', '-1');
  const hiddenText = Boolean(def.hideLinkText);
  for (const arrow of [previous, next]) {
    await expect(Boolean(arrow.querySelector('.usa-pagination__link-text').classList.contains('usa-sr-only'))).toBe(hiddenText);
    await expect(arrow.querySelector('use').getAttribute('href')).toMatch(/#navigate_(before|next)$/);
  }
  const items = [...nav.querySelectorAll('.usa-pagination__list > .usa-pagination__item')].slice(1, -1);
  await expect(items.map((item) => item.classList.contains('usa-pagination__overflow') ? ellipsis : Number(item.textContent))).toEqual(pageSequences[key]);
  for (const item of items.filter((node) => node.classList.contains('usa-pagination__page-no'))) {
    const link = item.querySelector('a');
    const number = Number(link.textContent);
    await checkHref(link, hrefFor(number));
    await expect(link).toHaveAttribute('data-usx-pagination-page', String(number));
    await expect(link).toHaveAccessibleName(`Page ${number}`);
    await expect(Boolean(link.hasAttribute('aria-current'))).toBe(number === page);
  }
};

const checkStepOptions = async (section, def) => {
  const block = section.matches('.usx-pagination__step-options') ? section : section.querySelector('.usx-pagination__step-options');
  const select = block.querySelector('select');
  await expect(select.id).toMatch(snapshotId(def.stepOptionsId));
  await expect(select).toHaveAccessibleName('Items per page');
  await expect([...select.options].map((option) => option.value)).toEqual(['', ...(def.pageSizeOptions ?? [10, 25, 50, 100]).map(String)]);
  await expect(select.value).toBe(String(def.pageSize ?? def.initialPageSize ?? 10));
};

const checkSummary = async (section, def) => {
  const summary = section.matches('.usx-pagination__summary') ? section : section.querySelector('.usx-pagination__summary');
  const page = def.currentPage ?? def.initialPage;
  const size = def.pageSize ?? def.initialPageSize ?? 10;
  await expect(summary).toHaveAttribute('aria-live', 'polite');
  await expect(summary).toHaveAttribute('aria-atomic', 'true');
  const label = def.totalItems === 1 ? def.itemLabel?.singular ?? 'item' : def.itemLabel?.plural ?? 'items';
  await expect(summary).toHaveTextContent(`Showing ${def.totalItems === 0 ? 0 : ((page - 1) * size) + 1}–${Math.min(page * size, def.totalItems)} of ${def.totalItems} ${label}`);
};

const checks = Object.fromEntries(Object.entries(storyDefs).map(([key, def]) => [
  key === 'ArrowsOnlyNoExtras' ? 'Arrows Only (no summary or step options)' : sectionTitle(key),
  async (section) => {
    if (key === 'HashLinks') {
      await expect(section).toHaveClass('pagination-hash-example');
      for (const page of [1, 2, 3]) {
        await expect(section.querySelector(`[id$="pagination-hash-page-${page}"]`)).toHaveTextContent(`Page ${page} content`);
      }
      section = section.querySelector('.usx-pagination');
    }
    if (key === 'AsyncResults') {
      await expect(section).toHaveClass('pagination-async-example');
      await expect([...section.querySelectorAll('.usa-card__heading')].map((item) => item.textContent)).toEqual(['Record 1', 'Record 2']);
      section = section.querySelector('.usx-pagination');
    }
    await expect(section).toHaveClass('usx-pagination');
    await expect(section.querySelector('.usx-pagination__container')).not.toBeNull();
    await checkNavigation(section, { ...def, hideLinkText: def.hideLinkText ?? true }, key)();
    const hasSummary = def.showSummary !== false && typeof def.totalItems === 'number';
    const hasSteps = def.showStepOptions ??
      (def.totalItems === undefined || def.totalItems > Math.min(...(def.pageSizeOptions ?? [10, 25, 50, 100])));
    await expect(Boolean(section.querySelector('.usx-pagination__summary'))).toBe(hasSummary);
    await expect(Boolean(section.querySelector('.usx-pagination__step-options'))).toBe(hasSteps);
    if (hasSummary) await checkSummary(section, def);
    if (hasSteps) await checkStepOptions(section, def);
  },
]));

const play = createAllVariantsPlay(checks);

export const AllVariantsReact = {
  name: 'All Variants (React)',
  parameters: {
    docs: {
      source: {
        code: reactSnapshot,
      },
    },
  },
  render: () => {
    return <div dangerouslySetInnerHTML={{ __html: reactSnapshot }} />;
  },
  play,
};

export const AllVariantsDjango = {
  name: 'All Variants (Django)',
  parameters: {
    docs: {
      source: {
        code: djangoSnapshot,
      },
    },
  },
  render: () => {
    return <div dangerouslySetInnerHTML={{ __html: djangoSnapshot }} />;
  },
  play,
};
