import React from 'react';
import Code from '../../../usx-react/src/components/code/Code';
import Prose from '../../../usx-react/src/components/prose/Prose';

export default {
  title: 'Visualizations/Documentation/Getting Started',
  tags: ['autodocs'],
  parameters: { controls: { disable: true } },
};

function Snippet({ source }) {
  return <Code lines={source.split('\n').map((code) => ({ code }))} copyText={source} />;
}

const chartModule = `import { mountChart } from '@solexllc/usx-viz';

const options = {
  type: 'bar',
  title: 'Permit applications by channel',
  summary: 'Three in four applicants submitted their applications online.',
  categoryLabel: 'Application channel',
  valueLabel: 'Applications',
  data: [
    { category: 'Online', value: 150 },
    { category: 'In person', value: 38 },
    { category: 'Mail', value: 12 },
  ],
};

const chart = mountChart(document.querySelector('#permits'), options);`;

const composition = `import { createChart } from '@solexllc/usx-viz';
import {
  mountChartCaption,
  mountChartDataDisclosure,
  mountChartExplorer,
  mountChartPlot,
} from '@solexllc/usx-viz/parts';

const controller = createChart(options);
const data = mountChartDataDisclosure(document.querySelector('#permit-data'), controller);
const focusFallback = () => data.summary;

const caption = mountChartCaption(document.querySelector('#permit-caption'), controller);
const plot = mountChartPlot(document.querySelector('#permit-plot'), controller, {
  decorative: true,
  focusFallback,
});
const explorer = mountChartExplorer(document.querySelector('#permit-explorer'), controller, {
  focusFallback,
});

function destroyChart() {
  for (const part of [explorer, plot, caption, data]) part.destroy();
}`;

export const GettingStarted = {
  render: () => (
    <Prose as="article" className="maxw-tablet-lg">
      <h1>Getting started with USX Viz</h1>
      <p>
        <code>@solexllc/usx-viz</code> renders D3 charts with USWDS styles and USX Theme tokens. It
        mounts into an HTML element in the browser, so you can use it from plain JavaScript or your
        framework’s client-side lifecycle. D3 installs with Viz.
      </p>

      <h2>Add Viz to your application</h2>
      <p>
        Install <code>@solexllc/usx-viz</code> from npm. Add USX Theme and USWDS as direct
        dependencies if your application imports their styles.
      </p>
      <Snippet source="pnpm add @solexllc/usx-viz @solexllc/usx-theme @uswds/uswds" />

      <h2>Load the styles</h2>
      <p>
        For a new application, load these styles once in your browser entry point, in this order.
      </p>
      <Snippet
        source={`import '@uswds/uswds/css/uswds.min.css';
import '@solexllc/usx-viz/usx.css';
import '@solexllc/usx-theme/theme.css';
import '@solexllc/usx-viz/styles.css';`}
      />
      <p>
        In an application that already loads USWDS, USX, and USX Theme, add the Viz stylesheet after
        those styles. Sass builds can load <code>pkg:@solexllc/usx-viz/scss</code> after configuring
        the USX theme variables.
      </p>

      <h2>Mount your first chart</h2>
      <p>Add a host element to your page, then run the JavaScript after the host is in the DOM.</p>
      <Snippet source={'<div id="permits"></div>'} />
      <Snippet source={chartModule} />
      <p>
        Give the chart a title, a plain-language takeaway in <code>summary</code>, and labels with
        units where applicable. Use <code>null</code> for missing readings and <code>0</code> for a
        recorded zero. Set <code>headingLevel</code> to fit the chart into your page’s headings.
      </p>
      <p>
        <strong>Explore chart</strong> provides keyboard controls and a live reading for the
        selected value. <strong>View data</strong> opens the captioned table. A click or tap in the
        plot updates the same selection as the explorer. Hover gives a brief preview that Escape
        dismisses.
      </p>
      <p>
        The chart mounts as a figure inside your host. You can place that host directly in the page
        or inside an existing card. For a single metric with the exact reading in its summary, set{' '}
        <code>explorer</code> and <code>dataDisclosure</code> to <code>false</code>. Keep the data
        disclosure for historical series so readers can look up individual values.
      </p>

      <h2>Update and clean up</h2>
      <p>
        On data refresh, pass the complete options and an updated summary to{' '}
        <code>chart.update()</code>. Viz keeps the selected row and series when their keys still
        exist. Call <code>chart.destroy()</code> from your framework’s cleanup callback or before
        removing or reusing the host.
      </p>
      <Snippet
        source={`function refreshChart(data, summary) {
  chart.update({ ...options, data, summary });
}

function unmountChart() {
  chart.destroy();
}`}
      />

      <h2>Apply a theme</h2>
      <p>
        Viz inherits USX tokens from the surrounding theme scope. To apply a preset to this chart,
        load its stylesheet and set <code>data-usx-theme</code> on the host or an ancestor.
      </p>
      <Snippet source="import '@solexllc/usx-theme/themes/forest.css';" />
      <Snippet source={'<div id="permits" data-usx-theme="forest"></div>'} />

      <h2>Compose your own layout</h2>
      <p>
        Use <code>createChart(options)</code> when the plot, explorer, and data belong in separate
        containers. Pass the same controller to every part so they share a selection. Reuse the bar
        chart’s options and use these hosts and mounts in place of the complete chart.
      </p>
      <Snippet
        source={`<div id="permit-caption"></div>
<div id="permit-plot"></div>
<div id="permit-explorer"></div>
<div id="permit-data"></div>`}
      />
      <Snippet source={composition} />
      <p>
        Use <code>decorative: true</code> when your layout supplies the summary, keyboard explorer,
        and data table. The focus fallback takes users to <strong>View data</strong> when an update
        removes the control they were using. Call <code>destroyChart()</code> during cleanup. For a
        table on its own, use <code>mountChartDataTable(host, controller)</code>.
      </p>
      <p>
        For application-owned controls, use <code>controller.getSnapshot()</code> to read the
        available rows and series. Pass their keys to{' '}
        <code>controller.select(&#123; rowKey, seriesId &#125;)</code> to update the mounted parts.
      </p>

      <h2>Use a catalog example</h2>
      <p>
        Open{' '}
        <a href="./?path=/docs/visualizations-catalog-bars--docs" target="_top">
          Visualizations → Catalog → Bars
        </a>{' '}
        or another family in the sidebar. Use <strong>Show code</strong> in the Docs tab to copy the
        example’s options and mount code into your own host.
      </p>
      <p>
        Map examples with <code>panZoom: true</code> use the USWDS sprite. Serve{' '}
        <code>@uswds/uswds/img/sprite.svg</code> at <code>/img/sprite.svg</code> or under your
        application’s <code>window.usxBaseUrl</code>.
      </p>
      <p>
        See <code>packages/usx-viz/README.md</code> in the repository for supported options and the
        full component reference, and <code>packages/usx-viz/ACCESSIBILITY.md</code> for the
        accessibility audit and checks to run on your application.
      </p>
    </Prose>
  ),
};
