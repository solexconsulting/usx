import React from 'react';
import { expect, userEvent, waitFor } from 'storybook/test';
import reactSnapshot from '../tabs.react-snapshot.html?raw';
import djangoSnapshot from '../tabs.django-snapshot.html?raw';
import fallbackHtml from '../tabs.html?raw';
import { componentInit } from '../../../../usx-stories/src/utils/storyHelpers.jsx';
import { createAllVariantsPlay, sectionTitle } from '../../../../usx-stories/src/utils/playHelpers.js';
import { storyDefs } from './Tabs.React.stories.jsx';

export default {
  id: 'html-usx-tabs', title: 'Components/Navigation/Tabs/HTML',
  tags: ['USX', 'autodocs'],
};

const checkTabs = (def) => async (tabs) => {
  const list = tabs.querySelector('.usx-tabs__list');
  const links = [...list.querySelectorAll('.usx-tabs__tab')];
  const panels = [...tabs.querySelectorAll('.usx-tabs__panel')];
  if (def.extraAttributes?.['usx-data-enhanced'] === 'true') {
    await expect(tabs).toHaveAttribute('usx-data-enhanced', 'true');
    await expect(tabs).not.toHaveAttribute('data-enhanced');
    await expect(list).not.toHaveAttribute('role');
    await expect(links).toHaveLength(def.items.length);
    for (const [index, panel] of panels.entries()) {
      await expect(links[index]).toHaveAttribute('href', `#${panel.id}`);
      await expect(panel).toBeVisible();
    }
    return;
  }
  await waitFor(() => expect(tabs).toHaveAttribute('data-enhanced', 'true'));
  await expect(list).toHaveAttribute('role', 'tablist');
  await expect(list).toHaveAttribute('aria-label', def.ariaLabel);
  await expect(links).toHaveLength(def.items.length);
  if (def.overflow === 'scroll') {
    await expect(tabs).toHaveAttribute('data-overflow', 'scroll');
    await expect(list).toHaveAttribute('aria-orientation', 'horizontal');
    await expect(getComputedStyle(list).overflowX).toBe('auto');
  }

  for (const [index, item] of def.items.entries()) {
    const link = links[index];
    const panel = panels[index];
    await expect(link).toHaveAttribute('role', 'tab');
    await expect(link).toHaveAttribute('aria-controls', panel.id);
    await expect(link).toHaveAttribute('href', `#${panel.id}`);
    await expect(link).toHaveTextContent(item.label);
    await expect(panel).toHaveAttribute('role', 'tabpanel');
    await expect(panel).toHaveAttribute('aria-labelledby', link.id);
    await expect(panel.querySelector('.usx-tabs__panel-heading').tagName.toLowerCase()).toBe(def.headingAs ?? 'h3');
    await expect(panel.querySelector('.usx-tabs__panel-heading')).toHaveTextContent(item.label);
  }

  await expect(links[0]).toHaveAttribute('aria-selected', 'true');
  await expect(panels[0]).toBeVisible();
  await expect(panels[1]).not.toBeVisible();
  links[0].focus();
  await userEvent.keyboard(tabs.dataset.orientation === 'vertical' ? '{ArrowDown}' : '{ArrowRight}');
  await expect(links[1]).toHaveFocus();
  await expect(links[0]).toHaveAttribute('aria-selected', 'true');
  await userEvent.keyboard('{Enter}');
  await expect(links[1]).toHaveAttribute('aria-selected', 'true');
  await expect(panels[1]).toBeVisible();
  await expect(panels[0]).not.toBeVisible();
  await expect(window.location.hash).toBe(`#${panels[1].id}`);
};

const play = createAllVariantsPlay(
  Object.fromEntries(Object.entries(storyDefs).map(([key, def]) => [sectionTitle(key), checkTabs(def)]))
);

export const AllVariantsReact = {
  name: 'All Variants (React)',
  decorators: [...componentInit('tabs')],
  parameters: { docs: { source: { code: reactSnapshot } } },
  render: () => <div dangerouslySetInnerHTML={{ __html: reactSnapshot }} />,
  play,
};

export const AllVariantsDjango = {
  name: 'All Variants (Django)',
  decorators: [...componentInit('tabs')],
  parameters: { docs: { source: { code: djangoSnapshot } } },
  render: () => <div dangerouslySetInnerHTML={{ __html: djangoSnapshot }} />,
  play,
};

export const WithoutJavaScript = {
  name: 'Without JavaScript',
  parameters: { docs: { source: { code: fallbackHtml } } },
  // eslint-disable-next-line react/no-unknown-property -- USX checks this attribute before enhancing.
  render: () => <div usx-data-enhanced="true" dangerouslySetInnerHTML={{ __html: fallbackHtml }} />,
  play: async ({ canvasElement }) => {
    const tabs = canvasElement.querySelector('.usx-tabs');
    await expect(tabs).not.toHaveAttribute('data-enhanced');
    await expect(tabs.querySelector('.usx-tabs__list')).not.toHaveAttribute('role');
    for (const panel of tabs.querySelectorAll('.usx-tabs__panel')) await expect(panel).toBeVisible();
  },
};
