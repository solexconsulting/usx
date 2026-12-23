import config from '../config.json';
import { buildArgTypes, componentInit, createDjangoStory } from '../../../../usx-stories/src/utils/storyHelpers.jsx';
import {
  storyDefs,
  borderRoleVars,
  BorderRoles as BorderRolesReact,
} from './Header.React.stories.jsx';
import { storyDefs as themePickerStoryDefs } from '../../theme-picker/stories/ThemePicker.React.stories.jsx';
import { useDjangoRenderedHtml } from '../../../../usx-stories/src/utils/djangoComponent.js';
import React from 'react';

export default {
  excludeStories: ['Unenhanced'],
  id: 'django-uswds-header', title: 'Components/Layout & Page Structure/Header',
  tags: ['USWDS', 'autodocs'],
  argTypes: buildArgTypes(config.props || {}),
  decorators: [...componentInit('navigation', 'themePicker')],
};

const createStory = createDjangoStory({ componentName: 'header' });

export const Default = createStory(storyDefs.Default);
export const Unenhanced = {
  ...createStory(storyDefs.Unenhanced),
  parameters: {
    docs: {
      description: {
        story:
          'The desktop links remain in the markup; the mobile menu and expandable navigation need USWDS JavaScript.',
      },
    },
  },
};
export const Basic = createStory(storyDefs.Basic);
export const BasicWithMegamenu = createStory(storyDefs.BasicWithMegamenu);
export const Extended = createStory(storyDefs.Extended);
export const ExtendedWithMegamenu = createStory(storyDefs.ExtendedWithMegamenu);
export const WithMenuIcon = createStory(storyDefs.WithMenuIcon);
export const BrandOnly = createStory(storyDefs.BrandOnly);
export const BrandOnlyExtended = createStory(storyDefs.BrandOnlyExtended);
export const Minimal = createStory(storyDefs.Minimal);
export const Maximal = createStory(storyDefs.Maximal);
export const TextOnly = createStory(storyDefs.TextOnly);
export const SymbolAndText = createStory(storyDefs.SymbolAndText);
export const SingleLogo = createStory(storyDefs.SingleLogo);
export const ResponsiveLogo = createStory(storyDefs.ResponsiveLogo);
export const ResponsiveLogoExtended = createStory(storyDefs.ResponsiveLogoExtended);
export const ThemeResponsiveLogo = createStory(storyDefs.ThemeResponsiveLogo);
export const ExternalLinks = createStory(storyDefs.ExternalLinks);

const borderRoles = createStory(BorderRolesReact.args);
export const BorderRoles = {
  ...borderRoles,
  render: (args) => <div style={borderRoleVars}>{borderRoles.render(args)}</div>,
};

// Both requests are visible to the snapshot renderer. The live story also
// receives Django's rendered ThemePicker HTML for its interactive end slot.
const ExtensibilitySlotsStory = (args) => {
  const { html: navEndContent } = useDjangoRenderedHtml('theme-picker', {
    ...themePickerStoryDefs.LightDark,
    id: 'theme-picker',
  });
  const { html, error } = useDjangoRenderedHtml('header', { ...args, navEndContent });
  if (error) {
    return (
      <div className="usa-error-message usx-error-message">Error rendering component: {error}</div>
    );
  }

  return <div dangerouslySetInnerHTML={{ __html: html }} />;
};

export const ExtensibilitySlots = {
  args: storyDefs.ExtensibilitySlots,
  parameters: {
    docs: {
      description: {
        story:
          "`navEndContent` embeds Django's own `theme-picker` component (fetched and rendered server-side), so it changes the preview theme without rerendering the story.",
      },
    },
  },
  render: (args) => <ExtensibilitySlotsStory {...args} />,
};
