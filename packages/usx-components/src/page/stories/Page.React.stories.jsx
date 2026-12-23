import { storyDefaultArgs } from '../../../../usx-stories/src/utils/storyHelpers.jsx';
import React from 'react';
import Page from '../Page.tsx';
import config from '../config.json';
import { buildArgTypes } from '../../../../usx-stories/src/utils/storyHelpers.jsx';

const defaultArgs = { ...storyDefaultArgs(config.default), title: 'Page title' };

export const storyDefs = {
  Default: defaultArgs,
  WithLongContent: {
    ...(config.default || {}),
    title: 'Program overview',
    children: (
      <>
        <p>This section demonstrates how the page component handles longer content while preserving top and bottom spacing.</p>
        <p>Teams can compose this with Header and Footer components to keep page layout and heading semantics consistent.</p>
        <p>Provide a descriptive title to give the page a clear top-level heading.</p>
      </>
    ),
  },
  WithEyebrow: {
    ...(config.default || {}),
    title: 'Page Title',
    eyebrow: 'Eyebrow Title',
    children: (
      <>
        <p>This page wrapper provides consistent spacing between a site header and footer.</p>
        <p>Use this region for page-specific content.</p>
      </>
    ),
  },
  WithSubtitle: {
    ...defaultArgs,
    title: 'Benefits and services',
    subtitle: 'Find support for every stage of life',
  },
  WithDescription: {
    ...defaultArgs,
    title: 'Program overview',
    description: 'Explore available services, eligibility, and the steps to apply.',
  },
  WithRichSummary: {
    ...defaultArgs,
    title: 'Program guidance',
    subtitleAs: 'div',
    subtitle: <em>Guidance for readers</em>,
    descriptionAs: 'div',
    description: (
      <>
        <p>Belongs to <a href="/site/deep-1">Site / Deep 1</a></p>
        <p>Open <code>guides/overview.md</code> for more detail.</p>
      </>
    ),
  },
  WithTags: {
    ...defaultArgs,
    title: 'Program updates',
    tagProps: [{ children: 'New', color: 'accent-cool' }, { children: 'Public notice', color: 'accent-warm' }],
  },
  WithSummary: {
    ...defaultArgs,
    title: 'Community grants',
    eyebrow: 'Funding opportunities',
    subtitle: 'Support for local projects',
    tagProps: [{ children: 'Open', color: 'success' }, { children: 'Applications close June 30', color: 'cyan' }],
    description: 'Find grants that help communities plan, build, and grow.',
  },
  WithActions: {
    ...defaultArgs,
    title: 'Community grant applications and supporting documents',
    subtitle: 'Manage your application',
    buttonGroupProps: {
      buttonProps: [
        { children: 'View guidance', href: '#guidance', variant: 'outline' },
        { children: 'Start application', href: '#apply', variant: 'primary' },
      ],
    },
  },
  WithEndAlignedActions: {
    ...defaultArgs,
    title: 'Community grants',
    actionsAlign: 'end',
    buttonGroupProps: { buttonProps: [{ children: 'Apply now', href: '#apply', variant: 'primary' }] },
  },
  WithClasses: {
    ...(config.default || {}),
    title: 'Page with extra classes',
    className: 'bg-violet text-white padding-2',
    children: (
      <>
        <p>This page has additional classes applied to the root element for testing purposes.</p>
      </>
    ),
  }
};

export default {
  id: 'react-usx-page', title: 'Components/Layout & Page Structure/Page',
  component: Page,
  tags: ['USX', 'autodocs'],
  argTypes: buildArgTypes(config.props || {}),
  excludeStories: ['storyDefs'],
};

export const Default = { args: storyDefs.Default };
export const WithLongContent = { args: storyDefs.WithLongContent };
export const WithEyebrow = { args: storyDefs.WithEyebrow };
export const WithSubtitle = { args: storyDefs.WithSubtitle };
export const WithDescription = { args: storyDefs.WithDescription };
export const WithRichSummary = { args: storyDefs.WithRichSummary };
export const WithTags = { args: storyDefs.WithTags };
export const WithSummary = { args: storyDefs.WithSummary };
export const WithActions = { args: storyDefs.WithActions };
export const WithEndAlignedActions = { args: storyDefs.WithEndAlignedActions };
export const WithClasses = { args: storyDefs.WithClasses };
