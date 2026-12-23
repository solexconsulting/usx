import React from 'react';
import Component from '../ChatContext';
import config from '../config.json';
import { buildArgTypes } from '../../../../usx-stories/src/utils/storyHelpers.jsx';
export const storyDefs = {
  Default: { label: 'Listing', title: 'Bicycle', description: 'Available for pickup' },
  Linked: { label: 'Request', title: 'Access request', href: '#example-access-request' },
};
export default {
  id: 'react-usx-chat-context', title: 'Components/Actions & Interaction/Chat/Context',
  tags: ['USX'],
  component: Component,
  excludeStories: ['storyDefs'],
  argTypes: buildArgTypes(config.props),
};
export const Default = { args: storyDefs.Default, render: (args) => <Component {...args} /> };
export const Linked = {
  args: storyDefs.Linked,
  render: (args) => (
    <div>
      <Component {...args} />
      <section id="example-access-request" tabIndex={-1}>
        <h3>Access request</h3>
        <p>
          Your request is awaiting approval from the project owner. No additional documents are
          required.
        </p>
      </section>
    </div>
  ),
};
