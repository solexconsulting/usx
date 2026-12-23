import React from 'react';
import Eyebrow from '../Eyebrow.tsx';
import config from '../config.json';
import { buildArgTypes } from '../../../../usx-stories/src/utils/storyHelpers.jsx';

export const storyDefs = {
  Default: config.default,
  InH2: {
    children: 'Section Heading',
  },
  InH3: {
    children: 'Subsection',
  },
};

export default {
  id: 'react-usx-eyebrow', title: 'Components/Data & Content/Eyebrow',
  component: Eyebrow,
  tags: ['USX', 'autodocs'],
  argTypes: buildArgTypes(config.props || {}),
  excludeStories: ['storyDefs'],
};

export const Default = {
  args: storyDefs.Default,
  render: (args) => (
    <h1>
      <Eyebrow {...args} />
      Full Page Title
    </h1>
  ),
};

export const InH2 = {
  render: () => (
    <h2>
      <Eyebrow {...storyDefs.InH2} />
      Full Section Heading
    </h2>
  ),
};

export const InH3 = {
  render: () => (
    <h3>
      <Eyebrow {...storyDefs.InH3} />
      Full Subsection
    </h3>
  ),
};
