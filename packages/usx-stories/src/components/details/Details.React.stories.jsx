import React from 'react';
import Details from '../../../../usx-react/src/components/details/Details.tsx';
import Link from '../../../../usx-react/src/components/link/Link.tsx';
import config from '../../../../usx-react/src/components/details/config.json';
import { buildArgTypes } from '../../utils/storyHelpers.jsx';

export const storyDefs = {
  Default: config.default,
  Open: {
    summaryProps: { children: 'How we use your contact details' },
    children: 'We use your email address to send updates about your request.\nWe will contact you if we need more information.',
    open: true,
  },
  RichContent: {
    summaryProps: { children: 'Other ways to find your reference number' },
    textAs: 'div',
    children: (
      <>
        <p>You can find your reference number in:</p>
        <ul>
          <li>The subject line of your confirmation email</li>
          <li>The letter we sent after receiving your request</li>
        </ul>
        <p>
          If you still need help,{' '}
          <Link href="mailto:help@example.gov">contact the support team</Link>.
        </p>
      </>
    ),
  },
  PlainText: {
    summaryProps: { children: 'Example reference format' },
    children: <>{'Enter the reference exactly as shown:\n  <reference> & <year>\n\nMarkup is displayed as text.'}</>,
    open: true,
  },
  Typography: {
    summaryProps: { children: 'Typography example' },
    children: 'This content demonstrates the default typography styles applied to the details component.',
    open: true,
    className: 'font-serif-lg text-italic',
    contentClassName: 'font-mono-sm text-muted text-no-italic',
  },
  Colors: {
    summaryProps: {
      children: 'Supporting information',
      markerColor: 'error',
      underlineColor: 'secondary',
    },
    children: 'The marker, summary underline, and content border can each use a different color utility.',
    contentBorderColor: 'accent-cool',
    open: true,
  },
  MonoColor: {
    summaryProps: { children: 'Mono color example', markerColor: 'ink', underlineColor: 'ink' },
    children: 'This example demonstrates using a single color for all decorative elements.',
    contentBorderColor: 'ink',
    open: true,
  },
  Borderless: {
    summaryProps: { children: 'Help within a compact layout' },
    children: 'The content border is removed while the summary underline remains visible.',
    noContentBorder: true,
    contentBorderColor: 'secondary',
    open: true,
  },
  NoMarker: {
    summaryProps: { children: 'No marker example', noMarker: true },
    children: 'The native marker is removed while the summary underline and content border remain visible.',
    open: true,
  },
  NoSummaryUnderline: {
    summaryProps: { children: 'Supporting documents', noUnderline: true },
    children: 'The summary has no underline. The native marker and content border remain visible.',
    open: true,
  },
  MinimalDecoration: {
    summaryProps: {
      children: 'Additional information',
      noUnderline: true,
      markerColor: 'ink',
    },
    children: 'The underline and content border are removed. The native marker still indicates the disclosure state.',
    noContentBorder: true,
    open: true,
  },
  CustomStyles: {
    summaryProps: { children: 'Request information' },
    children: 'Reference: REQUEST-10482\nStatus: Waiting for review',
    open: true,
    className: 'font-family-mono font-mono-sm margin-top-3',
  },
  CustomContentStyles: {
    summaryProps: { children: 'Request information' },
    children: 'Reference: REQUEST-10482\nStatus: Waiting for review',
    open: true,
    contentClassName:
      'font-family-mono font-mono-sm bg-surface-inverse text-inverse padding-2 usx-rounded-lg',
  },
  ButtonClasses: {
    summaryProps: {
      children: 'Click Me!',
      noUnderline: true,
      className: 'usa-button usx-button usa-button--primary',
    },
    children: <>{'This <summary> element looks like a button.'}</>,
    open: true,
  },
  GroupedSummaryProps: {
    summaryProps: {
      children: 'Summary configured through summaryProps',
      markerColor: 'error',
      underlineColor: 'secondary',
      className: 'font-family-mono',
      textClassName: 'text-bold',
    },
    children: 'The Summary props are passed through to the shared Summary component.',
    open: true,
  },
  ToughOnTheEyes: {
    summaryProps: {
      children: 'Tough on the eyes example',
      markerColor: 'warning',
      underlineColor: 'secondary',
    },
    children: 'This example demonstrates all color utilities applied together for testing visual contrast and readability.',
    open: true,
    contentBorderColor: 'accent-cool',
    className: 'bg-violet text-yellow',
    contentClassName: 'bg-green text-info',
  },
  NestedDetails: {
    summaryProps: { children: 'Nested details example', noUnderline: true },
    noContentBorder: true,
    textAs: 'div',
    open: true,
    children: (
      <Details
        summaryProps={{ children: 'Nested summary', noUnderline: true }}
        noContentBorder={true}
        textAs="div"
        open={true}
      >
        <Details
          summaryProps={{ children: 'Nested nested summary', noUnderline: true }}
          noContentBorder={true}
          textAs="div"
          open={true}
        >
          <Details
            summaryProps={{ children: 'Nested nested nested summary', noUnderline: true }}
            contentBorderColor="secondary"
            open={true}
          >
            Deeply nested content
          </Details>
        </Details>
      </Details>
    ),
  },
};

export default {
  title: 'React/USX/Details',
  component: Details,
  tags: ['USX', 'autodocs'],
  argTypes: buildArgTypes(config.props || {}),
  excludeStories: ['storyDefs'],
  parameters: {
    docs: {
      description: {
        component:
          'A native disclosure for optional supporting content. Configure the summary through `summaryProps`; supply `children` and use `textAs="div"` for block content. Works without JavaScript.',
      },
    },
  },
};

/** A descriptive summary reveals optional help using the browser's native keyboard controls. */
export const Default = {
  args: storyDefs.Default,
};

/** The disclosure can start open, and users can close it with the same summary control. */
export const Open = { args: storyDefs.Open };

/** Children can compose paragraphs, lists, links, and other USX components. */
export const RichContent = {
  args: storyDefs.RichContent,
};

/** Plain text preserves line breaks and indentation, and displays markup literally. */
export const PlainText = { args: storyDefs.PlainText };

/** Typography example demonstrating custom font and text styles for the summary and content. */
export const Typography = { args: storyDefs.Typography };

/** Color utility names independently style the marker, dotted underline, and content border. */
export const Colors = { args: storyDefs.Colors };

/** Mono color example uses a single color for all decorative elements. */
export const MonoColor = { args: storyDefs.MonoColor };

/** noContentBorder removes the left border and suppresses the contentBorderColor utility. */
export const Borderless = { args: storyDefs.Borderless };

/** No marker example removes the native marker while keeping the summary underline and content border. */
export const NoMarker = { args: storyDefs.NoMarker };

/** summaryProps.noUnderline removes the dotted underline while retaining the content border. */
export const NoSummaryUnderline = { args: storyDefs.NoSummaryUnderline };

/** Remove the underline and content border while retaining the native marker. */
export const MinimalDecoration = { args: storyDefs.MinimalDecoration };

/** className applies font and spacing utilities to the whole disclosure, including its summary. */
export const CustomStyles = { args: storyDefs.CustomStyles };

/** contentClassName styles only the revealed content, leaving the summary's typography unchanged. */
export const CustomContentStyles = { args: storyDefs.CustomContentStyles };

/** summaryProps.className applies button styles to the summary element. */
export const ButtonClasses = { args: storyDefs.ButtonClasses };
export const GroupedSummaryProps = {
  args: storyDefs.GroupedSummaryProps,
};

/** Tough on the eyes example demonstrating all color utilities applied together for testing visual contrast and readability. */
export const ToughOnTheEyes = { args: storyDefs.ToughOnTheEyes };

/** A nested disclosure retains its content border when its ancestors are borderless. */
export const NestedDetails = {
  args: storyDefs.NestedDetails,
};
