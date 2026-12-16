# @solexllc/usx-viz

The catalog provides ten families of D3 visualizations for browser applications.
Charts share the USX figure layout, scoped themes, keyboard explorer, and
captioned data table.

## Install

Install Viz and the packages used by the stylesheet imports below.

```sh
pnpm add @solexllc/usx-viz @solexllc/usx-theme @uswds/uswds
```

## Package exports

| Import                         | What it provides                                                                                       |
| ------------------------------ | ------------------------------------------------------------------------------------------------------ |
| `@solexllc/usx-viz`            | `mountChart(host, options)`, `createChart(options)`, all component mounts, and their TypeScript types. |
| `@solexllc/usx-viz/parts`      | Named imports for individual components.                                                               |
| `@solexllc/usx-viz/styles.css` | Chart layout and data mark styles.                                                                     |
| `@solexllc/usx-viz/usx.css`    | Compiled shared USX component styles for apps that need a CSS entry point.                             |
| `pkg:@solexllc/usx-viz/scss`   | Sass entry point for configuring USX theme variables.                                                  |

See **Visualizations / Documentation / Getting Started** in Storybook for setup,
chart lifecycle, theming, and composition. Use each catalog story’s **Controls**
panel to edit its options and data. Its source panel shows the starting example.

## Mount a chart

Viz uses the shared USWDS and USX component styles and utilities for layout,
spacing, and visibility. In an existing USX app, add only `styles.css` for the
chart styles. For a new app, declare `@uswds/uswds` and `@solexllc/usx-theme` as
dependencies and load the styles below in this order. The same mount API works
from plain JavaScript and from a framework’s mount and cleanup callbacks.

```js
import '@uswds/uswds/css/uswds.min.css';
import '@solexllc/usx-viz/usx.css';
import '@solexllc/usx-theme/theme.css';
import '@solexllc/usx-viz/styles.css';
import { mountChart } from '@solexllc/usx-viz';

const options = {
  type: 'bar',
  title: 'Permit applications by channel',
  summary: 'Three in four applicants submitted their permit applications online.',
  categoryLabel: 'Application channel',
  valueLabel: 'Applications',
  locale: 'en-US',
  data: [
    { category: 'Online', value: 150 },
    { category: 'In person', value: 38 },
    { category: 'Mail', value: 12 },
  ],
};

const chart = mountChart(document.querySelector('#permits'), options);
```

The returned chart exposes `element` and `controller`. Call `chart.update(nextOptions)`
with the complete `ChartOptions` object and a summary that reflects the new data.
Updates retain the selected category and series when they are still present
and preserve the **View data** disclosure state. Set `headingLevel` from 2 through 6
to fit the chart into the surrounding page headings. Call `chart.destroy()`
before unmounting or reusing the host.

Bar charts use a common linear scale that includes zero. Categories must be
unique. Use `null` for a missing value.

### Embed a chart in page content

`mountChart` adds a figure directly to the host. You can place the host in page
content or inside a container such as an existing USX card. For containers that
use a different foreground or background, set `--usx-viz-ink` and
`--usx-viz-surface` on the host so plot colors match the surrounding surface.

This USX card example uses `mountChart(document.querySelector('#chart'), options)`.

```html
<div class="usa-card usx-card">
  <div class="usa-card__container">
    <div
      id="chart"
      class="padding-3"
      style="--usx-viz-ink: var(--usx-card-text, var(--usx-text-ink));
             --usx-viz-surface: var(--usx-card-bg, var(--usx-surface-1));"
    ></div>
  </div>
</div>
```

For a single metric whose summary gives the exact reading, unit, target, and
relevant context, pass `{ explorer: false, dataDisclosure: false }`.
Keep the data disclosure for a sparkline so readers can look up each historical
value. Turning off the explorer also turns off click selection and hover previews
by default. Enable click selection only when an equivalent keyboard control is
available elsewhere in the layout.

### Hover and select data marks

Hover a data mark to see a brief preview above the plot. Move the pointer into
the preview to keep reading it. Press Escape, leave the plot and preview, or
select a mark to clear it. For curves, hover a sampled observation to see its
value. **Explore chart** shows the full reading when a long preview is shortened.

Click or tap a mark to select the same observation in **Explore chart**. The
dropdowns, Previous and Next buttons, plot highlight, and live reading use the
same selection. Keyboard users can read the same values in the explorer and
data table. Hover previews leave the current selection in place.

Complete charts enable both behaviors by default. Pass `{ tooltip: false }` to hide the
preview or `{ selectOnClick: false }` to disable pointer selection. The preview
also appears on standalone plots. Enable standalone pointer selection with
`{ selectOnClick: true }` when you provide equivalent keyboard controls, such as
`mountChartExplorer`. When mounting only some plot layers, use `{ tooltip: true }`
to include the preview above them.

## Compose a chart

Create a controller and pass it to each part. The elements can live in different
containers. For example, put a plot beside its table and place the explorer
reading in a dashboard header.

```html
<div id="caption"></div>
<div id="plot"></div>
<div id="controls"></div>
<div id="reading"></div>
<div id="data"></div>
```

```js
import '@uswds/uswds/css/uswds.min.css';
import '@solexllc/usx-viz/usx.css';
import '@solexllc/usx-theme/theme.css';
import '@solexllc/usx-viz/styles.css';
import { createChart } from '@solexllc/usx-viz';
import {
  mountChartCaption,
  mountChartControls,
  mountChartDataTable,
  mountChartPlot,
  mountChartReading,
} from '@solexllc/usx-viz/parts';

// Use the same options as mountChart above.
const controller = createChart(options);
const parts = [
  mountChartCaption(document.querySelector('#caption'), controller),
  mountChartPlot(document.querySelector('#plot'), controller, { decorative: true }),
  mountChartControls(document.querySelector('#controls'), controller),
  mountChartReading(document.querySelector('#reading'), controller),
  mountChartDataTable(document.querySelector('#data'), controller),
];

const { rows, series } = controller.getSnapshot();
controller.select({ rowKey: rows[1].key, seriesId: series[0].id });

// In your cleanup callback
parts.forEach((part) => part.destroy());
```

### Controller and lifecycle

- `controller.getSnapshot()` returns a read-only snapshot with chart metadata, series, table headers,
  and rows. Each row has a stable `key`, a `label`, raw numeric `values`,
  and formatted `cells`. The snapshot also contains `selection` and `reading`.
- `controller.select({ rowKey, seriesId })` selects an existing row and series. When `controller.update(nextOptions)` replaces the
  dataset, the controller keeps matching keys and chooses the first available
  row or series when a key is removed. An empty dataset has a null selection.
- `controller.subscribe(listener)` invokes the listener after changes and returns an unsubscribe
  function. Use `controller.getSnapshot()` for the initial snapshot. This supports app-owned
  controls and custom data presentations.
- Each component returns `ChartPart` with its current `element` and an idempotent
  `destroy()`. Destroying one part removes its DOM and subscriptions. The
  controller can continue to drive other parts or a full chart mounted via
  `mountChart(host, controller)`.

The plot handle also exposes `viewport`. Selects expose `input`, the scrollable
data table exposes `table`, and disclosures expose their `summary` element.
`mountChartDataDisclosure()` exposes both `summary` and `table`.

### Component reference

Every mount takes `(host, controller)` unless it creates a frame body. Functions with an
options argument are shown below.

| Area                | Mount functions                                                                                                                                                                                                                                                                       |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Layout              | `mountChartFigure` creates a named figure. `mountChartBody(host)` creates the chart body. `mountChartCaption` assembles the title, summary, and notes.                                                                                                                                |
| Text                | `mountChartTitle`, `mountChartSummary`, `mountChartNotes`, and `mountChartEmptyState`.                                                                                                                                                                                                |
| Visual              | `mountChartPlot` accepts `{ width?, layers?, decorative?, tooltip?, selectOnClick? }`. `mountChartLegend` accepts `{ showSingleSeries? }`. `mountChartAxisLabel` takes `{ axis: 'value' \| 'category' }`. `mountChartMetricValue` displays the current and target values of a metric. |
| Explorer            | `mountChartExplorer` assembles the controls and live reading. Pass `{ reading: false }` for controls alone, or mount `mountChartControls` separately. Both accept `{ focusFallback: () => element }` to restore focus if an update removes the available rows.                        |
| Individual controls | `mountChartSelect` takes `{ dimension: 'row' \| 'series' }`, and `mountChartStepButton` takes `{ direction: 'previous' \| 'next' }`. `mountChartReading` renders the selected observation as a live region.                                                                           |
| Data                | `mountChartDataTable` supplies a keyboard-scrollable region and a captioned table. `mountChartTable` mounts the table itself. `mountChartTableCaption`, `mountChartTableHead`, and `mountChartTableBody` mount into an existing `<table>`.                                            |
| Disclosure          | `mountChartDataDisclosure` provides the disclosure and default data table. `mountChartDisclosure` provides the disclosure shell for custom content. Both accept `{ open?, label? }`.                                                                                                  |

### Plot layers

Pass `layers: ['axes', 'gridlines']` to mount only those layers. The available
layers are `axes`, `gridlines`, `marks`, `annotations`, and `selection`.
Each chart type draws the layers that apply to it. For example, reference lines,
confidence bands, and numeric heatmap labels are annotations. Use the same
`width` for separately mounted layers that need to align.

```js
const axes = mountChartPlot(document.querySelector('#axes'), controller, {
  width: 640,
  layers: ['axes', 'gridlines'],
  decorative: true,
});
```

By default, a standalone plot has an accessible name, a visible summary and
**View data** control, and the notes needed to interpret the data. In a composed
chart with an accessible summary, explorer, and table, use `decorative: true`.
Wide plots become named keyboard-scrollable regions. The full chart handles
that wiring automatically.

### Grouped vertical bars

Use `type: 'grouped-bar'` with one to six named series and one row per category.
Each row becomes a group of bars in a shared vertical scale. Categories appear
in the supplied order. An optional `tickLabel` abbreviates the axis label, while
the explorer and table use the full category name. Use an omitted or `null`
series value for a gap. The plot scrolls within the figure at narrow widths so a
full year of groups stays legible.

```js
const groupedOptions = {
  type: 'grouped-bar',
  title: 'Monthly permit applications by district',
  summary: 'Central received the most applications in both months shown.',
  categoryLabel: 'Month',
  valueLabel: 'Permit applications',
  series: [
    { id: 'central', label: 'Central' },
    { id: 'north', label: 'North' },
    { id: 'south', label: 'South' },
  ],
  data: [
    { category: 'January 2026', tickLabel: 'Jan', values: { central: 158, north: 108, south: 82 } },
    {
      category: 'February 2026',
      tickLabel: 'Feb',
      values: { central: 171, north: 119, south: 88 },
    },
  ],
};
```

Storybook’s **Catalog / Bars / Twelve Months By District** example compares
three districts across all 12 months.

### Line charts

Line charts accept one to six series with unique IDs and labels. Pass
`dateLabel`, `valueLabel`, `series`, and one row per calendar date. Dates must
use `YYYY-MM-DD` and are plotted in UTC. To show a gap, include a date row
with a `null` or omitted value for that series.

```js
const lineOptions = {
  type: 'line',
  title: 'Average wait time by service center',
  summary: 'North cut its average wait by 12 minutes. South had no February reading.',
  dateLabel: 'Month',
  valueLabel: 'Average wait in minutes',
  locale: 'en-US',
  series: [
    { id: 'north', label: 'North' },
    { id: 'south', label: 'South' },
  ],
  data: [
    { date: '2026-01-01', values: { north: 24, south: 19 } },
    { date: '2026-02-01', values: { north: 17, south: null } },
    { date: '2026-03-01', values: { north: 12, south: 17 } },
  ],
};
```

## Catalog

Open **Visualizations / Catalog** in Storybook and choose a family folder. Each
folder starts with a simple example and builds to examples with more series,
longer datasets, missing readings, or additional annotations. Use **Show code**
in the Docs tab to copy an example’s JavaScript into a page with a chart host
such as `<div id="chart"></div>`.

The **Maps** folder starts with four sample regions and includes **U.S. States**
and **World Countries**, using local GeoJSON and illustrative counts. Their Docs
pages link to the boundary files used by the examples.

| Family             | Chart options                                                                                                                                                                                                                          |
| ------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Bar                | `bar` accepts `orientation: 'horizontal' \| 'vertical'`. For multiple series, `grouped-bar` accepts the same orientations and `mode: 'grouped' \| 'stacked' \| 'percent' \| 'diverging'`.                                              |
| Line               | `line` accepts one or more series, optional `markers`, per-series `dashed`, `referenceLines`, and per-row `bands`. Align previous and current periods on the same dates and use `dateFormat: 'month'` for month labels.                |
| Area               | `area` takes time-series data and `mode: 'overlap' \| 'stacked' \| 'percent'`. Use one series for a standard area.                                                                                                                     |
| Dot and lollipop   | `dot` takes categorical series and `variant: 'dot' \| 'lollipop' \| 'connected' \| 'dumbbell'`. Use multiple series for grouped dots and two for dumbbells.                                                                            |
| Part-to-whole      | `part-to-whole` takes `data: [{ category, value }]` and `variant: 'pie' \| 'donut' \| 'stacked' \| 'percent' \| 'waffle'`.                                                                                                             |
| Distribution       | `histogram` takes `series: [{ id, label, samples }]` and `variant: 'histogram' \| 'frequency' \| 'density'`.                                                                                                                           |
| Scatter and bubble | `scatter` takes `xLabel` and `data: [{ id, label, x, y }]`. Supply `series` and each point’s series ID to categorize points. Use `variant: 'bubble'` with `size` and `sizeLabel`, or `trendLine: true` for a least-squares fit.        |
| Heatmap            | `heatmap` accepts the categorical series input for `matrix`, `grid`, and `annotated`. A `calendar` takes `data: [{ date, value }]`.                                                                                                    |
| Map                | `map` accepts `variant: 'choropleth' \| 'proportional' \| 'point' \| 'bubble' \| 'regional'` with supplied polygons and/or points.                                                                                                     |
| Metric             | `metric` takes `value`, optional `target`, and `variant: 'kpi' \| 'progress' \| 'bullet' \| 'gauge' \| 'sparkline'`. Use `ranges` for a bullet, `min` and `max` for explicit bounds, and `history: [{ date, value }]` for a sparkline. |

### How derived values work

- **Composition.** Stacked and percentage charts take non-negative values.
  Diverging bars put negative and positive stacks on opposite sides of zero.
  A percentage group needs a complete, positive total. Its table and explorer
  give both the original values and their shares. Waffles round shares to
  100 squares.
- **Dates and intervals.** When abbreviated month labels repeat, the explorer
  and table show full dates. A time-series row can include `bands: { seriesId: [low, high] }`.
  Both endpoints appear with the observation in the explorer and data table.
  Reference lines have a numeric `value` and a textual `label`.
- **Distributions.** Series share the same bin boundaries. Frequency polygons
  connect bin midpoint counts. Density curves use a Gaussian kernel and an
  optional `bandwidth`. Their table contains the plotted density samples.
- **Maps.** Regions use `{ id, label, geometry, value, center? }` with GeoJSON
  Polygon or MultiPolygon geometry and closed rings. Points use
  `{ id, label, coordinates: [longitude, latitude], value }`. Use
  `projection: 'albers-usa'` for regions and points within that projection’s
  coverage. The default is Equal Earth. Regional comparisons show the same
  values on the map and in a horizontal bar chart.

### Map pan and zoom

Set `panZoom: true` on `MapChartOptions` to show the **Map navigation** controls.
The zoom and pan buttons use the USWDS sprite. Serve
`@uswds/uswds/img/sprite.svg` at `/img/sprite.svg`. For deployments that already
set `window.usxBaseUrl` for USX assets, serve `img/sprite.svg` under that base.
For example, given an existing map configuration and host element:

```js
const map = mountChart(host, { ...mapOptions, panZoom: true });
```

Use **Zoom in** and **Zoom out** with the mouse or keyboard, or pinch on a touch
screen. Once zoomed in, drag the map or use the four directional buttons in the
**Pan** group. Zoom ranges from 1× to 8×. Zoom out to 1× to return to the full
map. The mouse wheel scrolls the page. The map and **Explore chart** share a
region selection at every zoom level.
Use more detailed GeoJSON if the map needs to show smaller boundary features.

On narrow screens, the controls stick to the top of the map area as you scroll.
Both segmented groups are visible. If your page has a fixed header, set
`--usx-viz-map-sticky-offset` on the chart to position the controls below it.

Composable layouts can mount a map plot with `{ mapControls: false }`, then call
`mountChartMapControls(controlsHost, plot.mapNavigation)` to place the controls
elsewhere. `plot.mapNavigation` also provides `zoomIn()`, `zoomOut()`,
`pan(direction)`, `reset()`, `getView()`, and `subscribe(listener)`.

## Theming and accessibility

The chart inherits `--usx-*` tokens from the nearest theme scope. For a prebuilt
theme, load `@solexllc/usx-theme/themes/all.css` or its individual theme stylesheet
and set `data-usx-theme` on a chart ancestor. Paint that section with
`var(--usx-surface-1)` if it has its own theme. In a Sass pipeline, load the
shared USX Sass entry point used by your application and
`@use 'pkg:@solexllc/usx-viz/scss'` after configuring the USX theme variables.

Provide a plain-language takeaway in `summary`. The default layout renders it
alongside **Explore chart** and **View data**. Tab to the explorer and use the
native selects or Previous and Next buttons to move through observations. The
chart highlights the selection and its live status reads the category, series,
unit, and value, including missing values. **View data** opens a captioned table
with row and column headers for exploring the whole dataset.

Grouped bars distinguish series with patterns and color. Line charts use
dashes, markers, and color. A page that needs content before JavaScript loads
can include its own summary and table in the initial HTML.

See the [accessibility audit](ACCESSIBILITY.md) for the standards used, test
coverage, and checks that need to take place with assistive technology and users.

## Development

Each chart family lives under `src/charts/` with its data validation and derived
values in `model.ts` and its drawing code in `plot.ts`. `src/options.ts` defines
the public inputs. `src/model.ts` and `src/charts/render.ts` route those inputs to
the corresponding chart family.

The modules under `src/components/` mount the public parts, including the plot,
legend, explorer, and data table. Shared SVG drawing code lives in
`src/rendering/`. Browser scenarios are grouped by behavior in `test/browser/`.

Run `pnpm --filter @solexllc/usx-viz test` from the repository root. Browser tests
use an installed Playwright Chromium or `PLAYWRIGHT_CHROMIUM_PATH`. Storybook
examples are under **Visualizations / Catalog**.
