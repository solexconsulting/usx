import React from 'react';

export default {
  id: 'documentation-overview', title: 'Start here/Overview',
};

export const Overview = {
  render: () => (
    <div className="usa-prose usx-prose" style={{ maxWidth: '840px' }}>
      <h1>USX</h1>
      <p>
        USX is a token-driven layer on top of the{' '}
        <a href="https://designsystem.digital.gov/" target="_blank" rel="noopener noreferrer">
          U.S. Web Design System (USWDS)
        </a>. It does not replace or fork USWDS — every component keeps its
        original <code>usa-*</code> classes and markup. USX adds passive{' '}
        <code>usx-*</code> hooks alongside them for agency-level branding and
        runtime theming, and fills in a handful of components USWDS doesn't
        ship (Attribution, Avatar, Callout, Quote, Swap, Switch, and more).
      </p>

      <h2>Explore components</h2>
      <p>
        Open <a href="./?path=/story/react-uswds-button--default" target="_top">Button</a>
        {' '}or <a href="./?path=/story/react-uswds-search--icon-only" target="_top">Search → Icon Only</a>
        {' '}to try a story. Switch between React and Django in the toolbar.
        Expand a component in the sidebar to find its other stories and HTML examples.
      </p>

      <h2>Packages</h2>
      <p>The USX repository includes the following packages.</p>
      <table className="usa-table usx-table usa-table--borderless" style={{ width: '100%' }}>
        <thead>
          <tr>
            <th>Package</th>
            <th>What it is</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><code>@solexllc/usx</code></td>
            <td>
              The component Sass layer — <code>.usx-*</code> classes compiled on top of
              USWDS, plus utility classes. Framework-agnostic; works with plain HTML,
              Django templates, or any JS framework. See <a href="./?path=/story/documentation-usx-overview--overview" target="_top">USX overview</a>.
            </td>
          </tr>
          <tr>
            <td><code>@solexllc/usx-theme</code></td>
            <td>
              Design tokens and the runtime theming system: Sass variables, generated
              CSS custom properties, and the theme manifest. See <strong>Foundations</strong>
              {' '}for setup and <strong>Workshop → Theme Playground</strong> for live previews.
            </td>
          </tr>
          <tr>
            <td><code>@solexllc/usx-react</code></td>
            <td>
              React component wrappers around the same markup/classes as{' '}
              <code>@solexllc/usx</code>. Optional — you can use USX's CSS without it.
              See <a href="./?path=/story/documentation-usx-react-overview--overview" target="_top">USX React overview</a>.
            </td>
          </tr>
          <tr>
            <td><code>@solexllc/usx-uswds-fixes</code></td>
            <td>
              Small, unbranded corrections to upstream USWDS component CSS (no USX
              theming involved). Loaded automatically by <code>@solexllc/usx-react</code>'s
              styles; can be loaded standalone by non-React consumers.
            </td>
          </tr>
          <tr>
            <td><code>solex-usx-django</code></td>
            <td>Django template tags for USX components. See <a href="./?path=/story/documentation-usx-django-overview--overview" target="_top">USX Django overview</a>.</td>
          </tr>
          <tr>
            <td><code>@solexllc/usx-viz</code></td>
            <td>
              Browser-based D3 charts with USX theming, keyboard exploration, and data tables.
              See{' '}
              <a
                href="./?path=/story/visualizations-documentation-getting-started--getting-started"
                target="_top"
              >
                Charts → Getting Started
              </a>.
            </td>
          </tr>
        </tbody>
      </table>

      <h2>Minimal setup</h2>
      <ol>
        <li>Load USWDS's own CSS/JS in your application (USX does not bundle it).</li>
        <li>Add <code>@solexllc/usx-theme</code> and <code>@solexllc/usx</code>, and compile <code>@solexllc/usx</code>'s Sass entry point into your build.</li>
        <li>
          Optionally add <code>@solexllc/usx-react</code> if you're building in React;
          otherwise use plain HTML/Django markup with the same <code>usx-*</code> classes.
        </li>
        <li>Configure branding by listing prebuilt themes from <code>@solexllc/usx-theme/themes</code> (switched with <code>data-usx-theme</code>), setting <code>--usx-*</code> CSS custom properties yourself, or leaving everything at its USWDS-matching default.</li>
      </ol>

      <h2>Where to go next</h2>
      <ul>
        <li><a href="./?path=/story/documentation-page-anatomy--page-anatomy" target="_top">Page Anatomy</a> shows how to lay out a page.</li>
        <li><a href="./?path=/story/documentation-usx-theme-getting-started--getting-started" target="_top">Getting Started</a> explains how to install and configure a theme.</li>
        <li><a href="./?path=/story/documentation-usx-theme-playground--playground" target="_top">Theme Playground</a> lets you try theme changes and export your settings.</li>
        <li><a href="./?path=/story/documentation-usx-react-javascript-enhancement--uswds-js-init" target="_top">JavaScript Enhancement</a> explains how to enable interactive behavior.</li>
      </ul>
    </div>
  )
};
