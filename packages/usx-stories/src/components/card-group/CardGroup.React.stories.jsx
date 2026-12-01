
import CardGroup from '../../../../usx-react/src/components/card-group/CardGroup.tsx';
import config from '../../../../usx-react/src/components/card-group/config.json';
import { buildArgTypes, componentInit } from '../../utils/storyHelpers.jsx';

const generatedArgTypes = buildArgTypes(config.props || {});

const actions = [
  { children: 'Learn More', variant: 'primary', onClick: () => alert('Learn More clicked') },
  { children: 'View Details', variant: 'secondary', onClick: () => alert('View Details clicked') }
];

const baseCardArgs = {
  title: 'Card Title',
  description: 'This is the main content of the card. It can contain text, links, or other elements.',
  buttonProps: actions,
  className: 'tablet:grid-col-6 widescreen:grid-col-4',
};

const images = {
  imageProps: [
    {
      src: 'https://picsum.photos/800/300?random=2',
      alt: 'Placeholder image for card',
      caption: 'This is an image caption.',
      objectFit: 'cover',
    },
    {
      src: 'https://designsystem.digital.gov/img/introducing-uswds-2-0/built-to-grow--alt.jpg',
      alt: 'Placeholder image for card',
      caption: 'This is another image caption.',
      objectFit: 'cover',
    }
  ]
}

const tagsArgs = {
  tagProps: [
    { children: 'Primary', color: 'primary' },
    { children: 'Success', color: 'success' },
    { children: 'Warning', color: 'warning' }
  ],
};

export default {
  title: 'React/USWDS/CardGroup',
  component: CardGroup,
  tags: ['USWDS', 'autodocs'],
  argTypes: generatedArgTypes,
  excludeStories: ['storyDefs'],
  decorators: [...componentInit('carousel')],
};

export const storyDefs = {
  Default: config.default,
  HeadingLevel: {
    cardProps: [
      { title: 'First card', headingAs: 'h3', description: 'First card content.' },
      { title: 'Second card', headingAs: 'h3', description: 'Second card content.' },
    ],
  },
  FlagLayout: {
    cardProps: [
      { ...baseCardArgs, ...images, flag: true, title: 'Default flag', className: 'flex-1' },
      { ...baseCardArgs, ...images, flag: true, mediaRight: true, title: 'Flag media right', className: 'flex-1' },
    ],
  },
  WithTags: {
    cardProps: [
      { ...baseCardArgs, ...images, ...tagsArgs, className: 'tablet:grid-col-6 widescreen:grid-col-4' },
      { ...baseCardArgs, ...images, ...tagsArgs, className: 'tablet:grid-col-6 widescreen:grid-col-4' },
    ],
  },
};

export const Default = { args: storyDefs.Default };
export const HeadingLevel = { args: storyDefs.HeadingLevel };
export const FlagLayout = { args: storyDefs.FlagLayout };
export const WithTags = { args: storyDefs.WithTags };
