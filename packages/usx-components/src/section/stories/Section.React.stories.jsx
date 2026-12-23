import { storyDefaultArgs } from '../../../../usx-stories/src/utils/storyHelpers.jsx';
import React from 'react';
import Section from '../Section.tsx';
import config from '../config.json';
import { buildArgTypes } from '../../../../usx-stories/src/utils/storyHelpers.jsx';

export const storyDefs = {
  Default: storyDefaultArgs(config.default),
  WithoutTitle: {
    ...(config.default || {}),
    title: '',
    children: (
      <p>A section can group related content without adding a heading.</p>
    ),
  },
  WithHeadingAs: {
    title: 'Nested program details',
    headingAs: 'h3',
    children: <p>Choose a heading level that fits the surrounding page structure.</p>,
  },
  WithActions: {
    title: 'Application requirements and supporting documents',
    buttonGroupProps: {
      buttonProps: [
        { children: 'Download checklist', href: '#checklist', variant: 'outline' },
        { children: 'Apply now', href: '#apply', variant: 'primary' },
      ],
    },
    children: <p>Review the documents needed to complete your application.</p>,
  },
  WithCenterAlignedActions: {
    title: 'Program details',
    actionsAlign: 'center',
    buttonGroupProps: { buttonProps: [{ children: 'Edit details', type: 'button', variant: 'secondary' }] },
    children: <p>Manage the details for this program.</p>,
  },
  ActionsWithoutTitle: {
    buttonGroupProps: { buttonProps: [{ children: 'Add document', type: 'button', variant: 'primary' }] },
    children: <p>You can add supporting documents here.</p>,
  },
  HeadingH1: {
    title: 'Heading level 1',
    headingAs: 'h1',
    children: <p>This section uses an h1 heading. Choose the level that fits the page hierarchy.</p>,
  },
  HeadingH2: {
    title: 'Heading level 2',
    headingAs: 'h2',
    children: <p>This section uses an h2 heading. Choose the level that fits the page hierarchy.</p>,
  },
  HeadingH3: {
    title: 'Heading level 3',
    headingAs: 'h3',
    children: <p>This section uses an h3 heading. Choose the level that fits the page hierarchy.</p>,
  },
  HeadingH4: {
    title: 'Heading level 4',
    headingAs: 'h4',
    children: <p>This section uses an h4 heading. Choose the level that fits the page hierarchy.</p>,
  },
  HeadingH5: {
    title: 'Heading level 5',
    headingAs: 'h5',
    children: <p>This section uses an h5 heading. Choose the level that fits the page hierarchy.</p>,
  },
  HeadingH6: {
    title: 'Heading level 6',
    headingAs: 'h6',
    children: <p>This section uses an h6 heading. Choose the level that fits the page hierarchy.</p>,
  },
  WithAdditionalClasses: {
    ...(config.default || {}),
    title: 'Highlighted section',
    className: 'bg-primary-darker text-inverse padding-3',
    children: (
      <p>This variant demonstrates adding utility classes directly on the section component.</p>
    ),
  },
};

export default {
  id: 'react-usx-section', title: 'Components/Layout & Page Structure/Section',
  component: Section,
  tags: ['USX', 'autodocs'],
  argTypes: buildArgTypes(config.props || {}),
  excludeStories: ['storyDefs'],
};

export const Default = { args: storyDefs.Default };
export const WithoutTitle = { args: storyDefs.WithoutTitle };
export const WithAdditionalClasses = { args: storyDefs.WithAdditionalClasses };

export const WithHeadingAs = { args: storyDefs.WithHeadingAs };
export const WithActions = { args: storyDefs.WithActions };
export const WithCenterAlignedActions = { args: storyDefs.WithCenterAlignedActions };
export const ActionsWithoutTitle = { args: storyDefs.ActionsWithoutTitle };

export const HeadingH1 = { name: 'Heading H1', args: storyDefs.HeadingH1 };
export const HeadingH2 = { name: 'Heading H2', args: storyDefs.HeadingH2 };
export const HeadingH3 = { name: 'Heading H3', args: storyDefs.HeadingH3 };
export const HeadingH4 = { name: 'Heading H4', args: storyDefs.HeadingH4 };
export const HeadingH5 = { name: 'Heading H5', args: storyDefs.HeadingH5 };
export const HeadingH6 = { name: 'Heading H6', args: storyDefs.HeadingH6 };
