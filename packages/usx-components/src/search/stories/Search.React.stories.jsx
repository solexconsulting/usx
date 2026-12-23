import { withSearchLinks } from './SearchLinks.jsx';
import { consumerSetup } from '../../../../usx-stories/src/utils/consumerSetup.jsx';
import { controlledStory } from '../../../../usx-stories/src/utils/storyHelpers.jsx';
import React from 'react';
import Search from '../Search.tsx';
import config from '../config.json';
import { buildArgTypes } from '../../../../usx-stories/src/utils/storyHelpers.jsx';

const generatedArgTypes = buildArgTypes(config.props || {});

export default {
  decorators: [withSearchLinks],
  id: 'react-uswds-search', title: 'Components/Navigation/Search',
  component: Search,
  tags: ['USWDS', 'autodocs'],
  argTypes: generatedArgTypes,
  excludeStories: ['storyDefs', 'submissionDemo'],
};

export const storyDefs = {
  Default: config.default,
  WithValue: { id: 'search-value', value: 'Current search', defaultValue: 'Ignored default' },
  CustomPlaceholder: {
    id: 'search-custom-placeholder',
    placeholder: 'Custom placeholder...',
  },
  WithDefaultValue: {
    id: 'search-default-value',
    defaultValue: 'Default search value',
  },
  Big: {
    id: 'search-big',
    big: true,
  },
  IconOnly: {
    id: 'search-icon-only',
    iconOnly: true,
  },
  BigIconOnly: {
    id: 'search-big-icon-only',
    big: true,
    iconOnly: true,
  },
  NonStandardIcon: {
    id: 'search-non-standard-icon',
    icon: 'star',
    iconOnly: true,
  },
  WithCustomButtonVariant: {
    id: 'search-custom-variant',
    buttonVariant: 'accent-cool',
  },
  GoogleAction: {
    id: 'search-google-action',
    action: 'https://www.google.com/search',
    placeholder: 'Search Google...',
  },
  PathAction: {
    id: 'search-path-action',
    action: '/searching-with-an-action/',
    placeholder: 'Search the site...',
  },
  CustomLabel: {
    id: 'search-custom-label',
    label: 'Find a program',
  },
  IconOnlyCustomLabel: {
    id: 'search-icon-only-custom-label',
    label: 'Find a program',
    iconOnly: true,
  },
  CustomAriaLabel: {
    id: 'search-custom-aria-label',
    ariaLabel: 'Site search',
  },
  CustomSearchKey: {
    id: 'search-custom-key',
    searchKey: 'query',
  },
  WithOnSubmit: {
    id: 'search-with-onsubmit',
    placeholder: 'Type something and submit...',
  },
};

// The same host listener works with either renderer's native form.
export const submissionDemo = consumerSetup((root) => {
  const output = document.createElement('p');
  output.setAttribute('role', 'status');
  root.append(output);
  const submit = (event) => {
    if (!event.target.matches('form[role="search"]')) return;
    event.preventDefault();
    output.textContent = `Search submitted: ${new FormData(event.target).get('q')}`;
  };
  root.addEventListener('submit', submit);
  return () => { root.removeEventListener('submit', submit); output.remove(); };
});

export const Default = { args: storyDefs.Default };
export const CustomPlaceholder = { args: storyDefs.CustomPlaceholder };
export const WithDefaultValue = { args: storyDefs.WithDefaultValue };
export const Big = { args: storyDefs.Big };
export const IconOnly = { args: storyDefs.IconOnly };
export const BigIconOnly = { args: storyDefs.BigIconOnly };
export const NonStandardIcon = { args: storyDefs.NonStandardIcon };
export const WithCustomButtonVariant = { args: storyDefs.WithCustomButtonVariant };
export const CustomLabel = { args: storyDefs.CustomLabel };
export const IconOnlyCustomLabel = { args: storyDefs.IconOnlyCustomLabel };
export const CustomAriaLabel = { args: storyDefs.CustomAriaLabel };
export const CustomSearchKey = { args: storyDefs.CustomSearchKey };
export const GoogleAction = { args: storyDefs.GoogleAction };
export const PathAction = { args: storyDefs.PathAction };
export const WithOnSubmit = {
  args: storyDefs.WithOnSubmit,
  decorators: [submissionDemo],
};

export const WithValue = controlledStory(Search, storyDefs.WithValue);
