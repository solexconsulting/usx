import React from 'react';
import Skipnav from '../Skipnav.tsx';
import config from '../config.json';
import { buildArgTypes } from '../../../../usx-stories/src/utils/storyHelpers.jsx';

const generatedArgTypes = buildArgTypes(config.props || {});

export default {
  id: 'react-uswds-skipnav', title: 'Components/Navigation/Skipnav',
  component: Skipnav,
  tags: ['USWDS', 'autodocs'],
  argTypes: generatedArgTypes,
  excludeStories: ['storyDefs', 'renderWithTarget'],
};

export const storyDefs = {
  Default: config.default,
  CustomChildren: {
    target: 'custom-target-2',
    children: <span className="text-accent-cool-dark">Skip to <strong>main content</strong></span>,
  },
};

// Shared with the Django stories, which pass in the Django-rendered link.
export const renderWithTarget = (skipnav, targetId) => (
  <>
    {skipnav}
    Click <button className="usa-button usa-button--unstyled">
      here
    </button> and type &quot;shift + tab&quot; to focus the Skipnav link, then press &quot;enter&quot; to jump to the target content below.

    <div style={{ height: '1200px' }} />

    <div id={targetId} style={{ padding: '24px', background: '#f6f7f8' }}>
      <h2>Storybook Target</h2>
      <p>This is the simulated main content target for the Skipnav link.</p>
    </div>
  </>
);

export const Default = {
  args: storyDefs.Default,
  render: (args) =>
    renderWithTarget(<Skipnav {...args}>{args.children}</Skipnav>, 'custom-target-1'),
};

export const CustomChildren = {
  args: storyDefs.CustomChildren,
  render: (args) =>
    renderWithTarget(<Skipnav {...args}>{args.children}</Skipnav>, 'custom-target-2'),
};
