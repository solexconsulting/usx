
import Attribution from '../Attribution.tsx';
import config from '../config.json';
import { buildArgTypes } from '../../../../usx-stories/src/utils/storyHelpers.jsx';

export const storyDefs = {
  Default: config.default,
  WithAvatar: {
    avatarProps: {
      href: '#',
      src: './george_washington.png',
      alt: 'George Washington',
      shape: 'circle',
    },
    primary: 'George Washington',
    secondary: 'First President of the United States',
  },
  WithInitials: {
    avatarProps: {
      href: '#',
      variant: 'initials',
      value: 'AB',
      alt: 'Alex Brown',
      contentClassName: 'bg-primary-lighter text-primary-darker',
    },
    primary: 'Alex Brown',
    secondary: 'Case manager',
  },
  WithPersonIcon: {
    avatarProps: {
      href: '#',
      variant: 'icon',
      value: 'person',
      alt: 'Person',
      contentClassName: 'bg-primary-lighter text-base-darkest',
    },
    primary: 'Support Team',
    secondary: 'Customer Success',
  },
};

export default {
  id: 'react-usx-attribution', title: 'Components/Data & Content/Attribution',
  component: Attribution,
  tags: ['USX', 'autodocs'],
  argTypes: buildArgTypes(config.props || {}),
  excludeStories: ['storyDefs'],
};

export const Default = { args: storyDefs.Default };
export const WithAvatar = { args: storyDefs.WithAvatar };
export const WithInitials = { args: storyDefs.WithInitials };
export const WithPersonIcon = { args: storyDefs.WithPersonIcon };
