import config from '../config.json';
import { buildArgTypes, createDjangoStory, uswdsInitNote, componentInit } from '../../../../usx-stories/src/utils/storyHelpers.jsx';
import { storyDefs } from './Combobox.React.stories.jsx';
import React from 'react';
import { consumerSetup } from '../../../../usx-stories/src/utils/consumerSetup.jsx';

export default {
  excludeStories: ['Unenhanced'],
  id: 'django-uswds-combobox', title: 'Components/Forms/Combobox',
  tags: ['USWDS', 'autodocs'],
  argTypes: buildArgTypes(config.props || {}),
  parameters: {
    docs: {
      description: {
        component: uswdsInitNote('`combobox.init()`')
      }
    }
  },
  decorators: [...componentInit('combobox')]
};

const createStory = createDjangoStory({ componentName: 'combobox' });

export const Default = createStory(storyDefs.Default);
export const Unenhanced = { ...createStory(storyDefs.Unenhanced), parameters: { docs: { description: { story: 'The native select still lists every fruit. Search, filtered suggestions, and combobox keyboard interactions require USWDS JavaScript.' } } } };
export const Disabled = createStory(storyDefs.Disabled);
export const Required = createStory(storyDefs.Required);
export const WithHint = createStory(storyDefs.WithHint);
export const WithPlaceholder = createStory(storyDefs.WithPlaceholder);
export const WithDefaultValue = createStory(storyDefs.WithDefaultValue);
export const WithError = createStory(storyDefs.WithError);
const withConsumerCallback = (story, eventName, message) => ({
  ...story,
  decorators: [
    consumerSetup((root) => {
      const listener = (event) => {
        if (!event.target.closest('.usa-combo-box[data-enhanced="true"]')) return;
        if (eventName === 'input' && !event.target.matches('.usa-combo-box__input')) return;
        if (eventName === 'change' && !event.target.matches('select')) return;
        window.alert(`${message}: ${event.target.value}`);
      };
      root.addEventListener(eventName, listener);
      return () => root.removeEventListener(eventName, listener);
    }),
  ],
});

export const WithOnSearch = withConsumerCallback(createStory({ ...storyDefs.WithOnSearch, onSearch: 'consumer' }), 'input', 'Your search');
export const WithOnSelect = withConsumerCallback(createStory({ ...storyDefs.WithOnSelect, onSelect: 'consumer' }), 'change', 'You selected');

export const WithValue = createStory(storyDefs.WithValue);
