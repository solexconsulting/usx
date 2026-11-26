import React from 'react';
import Callout from '../../../../usx-react/src/components/callout/Callout.tsx';
import config from '../../../../usx-react/src/components/callout/config.json';
import { buildArgTypes } from '../../utils/storyHelpers.jsx';

export const storyDefs = {
  Default: config.default,
  ThinHorizontal: {
    big: false,
    strokeColor: 'info',
    children: 'A horizontal callout with a thinner left border.',
  },
  Vertical: { orientation: 'vertical', children: 'A vertical callout with its default top border.' },
  BigVertical: {
    orientation: 'vertical',
    big: true,
    strokeColor: 'info',
    children: 'A vertical callout with a thicker top border.',
  },
  Colors: {
    strokeColor: 'primary',
    backgroundColor: 'base-lightest',
    textColor: 'primary',
    className: 'padding-y-2 padding-right-2',
    children: 'Independent border, background, text, and spacing styles.',
  },
  IndentSM: { indent: 'sm', children: 'Indent: sm.' },
  IndentMD: { indent: 'md', children: 'Indent: md.' },
  IndentLG: { indent: 'lg', children: 'Indent: lg.' },
  IndentXL: { indent: 'xl', children: 'Indent: xl.' },
  Dedent: { dedent: true, children: 'Pulled left beyond the normal content edge.' },
  Section: {
    as: 'section',
    children: (
      <>
        <h3>Program details</h3>
        <p>Related information in a semantic section.</p>
      </>
    ),
  },
  Aside: { as: 'aside', children: 'Supplementary information in an aside.' },
  RichContent: {
    children: (
      <p>
        <strong>Rich content</strong> can include{' '}
        <a className="usa-link usx-link usa-link--external" href="#details">
          links
        </a>{' '}
        and emphasis.
      </p>
    ),
  },
};

export default {
  title: 'React/USX/Callout',
  component: Callout,
  tags: ['USX', 'autodocs'],
  argTypes: buildArgTypes(config.props || {}),
  excludeStories: ['storyDefs'],
  decorators: [
    (Story) => (
      <div className="padding-3">
        <Story />
      </div>
    ),
  ],
};

export const Default = { args: storyDefs.Default };
export const ThinHorizontal = { args: storyDefs.ThinHorizontal };
export const Vertical = { args: storyDefs.Vertical };
export const BigVertical = { args: storyDefs.BigVertical };
export const Colors = { args: storyDefs.Colors };
export const IndentSM = { args: storyDefs.IndentSM };
export const IndentMD = { args: storyDefs.IndentMD };
export const IndentLG = { args: storyDefs.IndentLG };
export const IndentXL = { args: storyDefs.IndentXL };
export const Dedent = { args: storyDefs.Dedent };
export const Section = { args: storyDefs.Section };
export const Aside = { args: storyDefs.Aside };
export const RichContent = { args: storyDefs.RichContent };
