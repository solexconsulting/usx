import React from 'react';
import reactSnapshot from '../../../../usx-react/src/components/avatar-group/avatar-group.react-snapshot.html?raw';
import djangoSnapshot from '../../../../usx-react/src/components/avatar-group/avatar-group.django-snapshot.html?raw';
import { expect } from 'storybook/test';
import { storyDefs } from './AvatarGroup.React.stories.jsx';
import { createAllVariantsPlay, sectionFor, sectionTitle } from '../../utils/playHelpers.js';

export default {
  title: 'HTML/USX/AvatarGroup',
  tags: ['USX', 'autodocs'],
};

const checkGroup = (def) => async (group) => {
  await expect(group).toHaveClass('usx-avatar-group');
  await (def.overlap ? expect(group) : expect(group).not).toHaveClass('usx-avatar-group--overlap');
  await (def.stacked ? expect(group) : expect(group).not).toHaveClass('usx-avatar-group--stacked');

  const links = [...group.querySelectorAll('a.usx-avatar')];
  await expect(links).toHaveLength(def.avatarProps.length);
  for (const [index, avatar] of def.avatarProps.entries()) {
    const content = links[index].querySelector('.usx-avatar__content');
    await expect(links[index]).toHaveAttribute('href', avatar.href);
    await expect(content).toHaveTextContent(avatar.value);
    await expect(links[index]).toHaveAccessibleName(avatar.alt);
    if (avatar.shape) await expect(content).toHaveClass(`usx-${avatar.shape}`);
    if (avatar.size) await expect(links[index]).toHaveClass(`usx-avatar--size-${avatar.size}`);
    const tooltip = links[index].parentElement.querySelector('[role="tooltip"]');
    if (avatar.tooltipProps) await expect(tooltip).toHaveTextContent(avatar.tooltipProps.label);
    else await expect(tooltip).toBeNull();
  }

  // Overlap pulls neighbours over each other; otherwise they sit side by side. Stacked changes only the layering.
  if (!def.stacked) {
    for (let i = 1; i < links.length; i++) {
      const gap =
        links[i].getBoundingClientRect().left - links[i - 1].getBoundingClientRect().right;
      if (def.overlap) await expect(gap).toBeLessThan(0);
      else await expect(gap).toBeGreaterThanOrEqual(0);
    }
  }
};

const play = async (context) => {
  await createAllVariantsPlay(
    Object.fromEntries(
      Object.entries(storyDefs).map(([key, def]) => [sectionTitle(key), checkGroup(def)])
    )
  )(context);
  await context.step('Mixed sizes scale within a group', async () => {
    const group = sectionFor(context.canvasElement, 'Mixed Sizes');
    const [small, medium, extraLarge] = [...group.querySelectorAll('.usx-avatar')]
      .map((avatar) => avatar.getBoundingClientRect().width);
    await expect(small).toBeLessThan(medium);
    await expect(medium).toBeLessThan(extraLarge);
  });
  await context.step('Mixed avatars', async () => {
    const group = sectionFor(context.canvasElement, 'Mixed avatars');
    await expect(group).toHaveClass('usx-avatar-group', 'usx-avatar-group--overlap');
    const avatars = group.querySelectorAll('.usx-avatar');
    await expect(avatars).toHaveLength(3);
    await expect(avatars[0].tagName).toBe('SPAN');
    await expect(avatars[0]).toHaveAccessibleName('Morgan');
    await expect(avatars[1].querySelector('img')).toHaveAttribute('src', '/chat-avatar-avery.webp');
    await expect(avatars[2]).toHaveAccessibleName('Support bot, Automated assistant');
    await expect(avatars[2].querySelector('use')).toHaveAttribute(
      'href',
      expect.stringMatching(/#support_agent$/)
    );
  });
};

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
