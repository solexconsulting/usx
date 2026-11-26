import React from 'react';
import reactSnapshot from '../../../../usx-react/src/components/prose/prose.react-snapshot.html?raw';
import djangoSnapshot from '../../../../usx-react/src/components/prose/prose.django-snapshot.html?raw';
import { expect } from 'storybook/test';
import * as stories from './Prose.React.stories.jsx';
import { storyDefs } from './Prose.React.stories.jsx';
import { createAllVariantsPlay, titleFor } from '../../utils/playHelpers.js';

export default {
  title: 'HTML/USWDS/Prose',
  tags: ['USWDS', 'autodocs'],
};

const checkProse = (def) => async (prose) => {
  await expect(prose.tagName).toBe(def.as.toUpperCase());
  await expect(prose).toHaveClass('usa-prose', 'usx-prose');
  await expect(prose.querySelector('h1')).toHaveTextContent('Page Heading');
  await expect(prose.querySelectorAll('ul, ol')).toHaveLength(3);
  await expect(prose.querySelectorAll('li')).toHaveLength(3);
  await expect(prose.querySelectorAll('tbody tr')).toHaveLength(2);
};

const play = createAllVariantsPlay(
  Object.fromEntries(
    Object.entries(storyDefs).map(([key, def]) => [titleFor(stories, key), checkProse(def)])
  )
);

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
