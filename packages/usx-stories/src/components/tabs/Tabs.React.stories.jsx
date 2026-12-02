import React from 'react';
import Tabs from '../../../../usx-react/src/components/tabs/Tabs.tsx';
import config from '../../../../usx-react/src/components/tabs/config.json';
import { buildArgTypes, componentInit, storyDefaultArgs } from '../../utils/storyHelpers.jsx';

const twelveTabs = {
  ariaLabel: 'Program topics',
  className: 'maxw-desktop',
  items: [
    'Overview', 'Eligibility', 'Benefits', 'Services', 'Resources', 'Documents',
    'Costs', 'Coverage', 'Support', 'Updates', 'Contacts', 'Appeals',
  ].map((label) => ({
    id: `tabs-twelve-${label.toLowerCase()}`,
    label,
    children: `${label} information for this program.`,
  })),
};

export const storyDefs = {
  Default: config.default,
  Unenhanced: {
    ...config.default,
    items: config.default.items.map((item) => ({ ...item, id: `${item.id}-unenhanced` })),
    extraAttributes: { 'usx-data-enhanced': 'true' },
  },
  HeadingLevel: {
    ariaLabel: 'Account information',
    headingAs: 'h2',
    items: [
      { id: 'tabs-account-profile', label: 'Profile', children: 'Review your profile.' },
      { id: 'tabs-account-security', label: 'Security', children: 'Manage sign-in settings.' },
    ],
  },
  RichContent: {
    ariaLabel: 'Application guidance',
    items: [
      { id: 'tabs-guide-documents', label: 'Documents', children: '<p>Gather proof of identity and address.</p><ul><li>Photo ID</li><li>Proof of residence</li></ul>' },
      { id: 'tabs-guide-next-steps', label: 'Next steps', children: '<p>Review the checklist before applying.</p>' },
    ],
  },
  LongLabels: {
    ariaLabel: 'Application process',
    items: [
      { id: 'tabs-long-eligibility', label: 'Eligibility and required documents', children: 'Review who can apply and what to prepare.' },
      { id: 'tabs-long-review', label: 'Application review and decisions', children: 'Learn how applications are reviewed.' },
      { id: 'tabs-long-after', label: 'After you receive a decision', children: 'Find the next steps for your application.' },
    ],
  },
  VeryLongLabels: {
    ariaLabel: 'Additional application guidance',
    items: [
      { id: 'tabs-very-long-documents', label: 'How to submit additional documents after your application has been reviewed', children: 'Submit any requested documents through your account.' },
      { id: 'tabs-very-long-incomplete', label: 'What happens if your application is incomplete', children: 'You will be notified about missing information.' },
    ],
  },
  TwelveTabs: twelveTabs,
  TwelveTabsScrolling: {
    ...twelveTabs,
    items: twelveTabs.items.map((item) => ({ ...item, id: `${item.id}-scroll` })),
    overflow: 'scroll',
  },
};

export default {
  title: 'React/USX/Tabs',
  component: Tabs,
  tags: ['USX', 'autodocs'],
  argTypes: buildArgTypes(config.props || {}),
  excludeStories: ['storyDefs'],
  decorators: [...componentInit('tabs')],
  render: (args) => <Tabs {...storyDefaultArgs(args)} />,
};

export const Default = { args: storyDefs.Default };
export const Unenhanced = {
  args: storyDefs.Unenhanced,
  parameters: { docs: { description: { story: 'Without enhancement, the panels are shown as visible sections and the tabs are hidden.' } } },
};
export const HeadingLevel = { args: storyDefs.HeadingLevel };
export const LongLabels = { args: storyDefs.LongLabels };
export const VeryLongLabels = { args: storyDefs.VeryLongLabels };
export const TwelveTabs = { args: storyDefs.TwelveTabs };
export const TwelveTabsScrolling = { args: storyDefs.TwelveTabsScrolling };
// Storybook's dynamic source formatter loops on React nodes nested in items.
export const RichContent = {
  args: storyDefs.RichContent,
  parameters: {
    docs: {
      source: {
        code: `<Tabs ariaLabel="Application guidance" items={[
  {
    id: 'tabs-guide-documents',
    label: 'Documents',
    children: <><p>Gather proof of identity and address.</p><ul><li>Photo ID</li><li>Proof of residence</li></ul></>,
  },
  {
    id: 'tabs-guide-next-steps',
    label: 'Next steps',
    children: <p>Review the checklist before applying.</p>,
  },
]} />`,
      },
    },
  },
};
