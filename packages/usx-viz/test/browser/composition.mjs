import assert from 'node:assert/strict';
import { mapScale } from './fixture.mjs';

function mountComposedParts() {
  const { createChart, parts } = window.fixture;
  const options = {
    ...window.fixture.catalogOptions('markedLine'),
    referenceLines: [{ label: 'Target', value: 100 }],
  };
  const chart = createChart(options);
  const panel = document.createElement('section');
  panel.id = 'composition';
  document.querySelector('main').append(panel);
  const slot = (id) => {
    const host = document.createElement('div');
    host.id = 'part-' + id;
    panel.append(host);
    return host;
  };
  const makePlot = (layer) =>
    parts.mountChartPlot(slot(layer), chart, {
      layers: [layer],
      width: 480,
      decorative: true,
    });

  const figure = parts.mountChartFigure(slot('figure'), chart);
  const caption = parts.mountChartCaption(figure.element, chart);
  const body = parts.mountChartBody(figure.element);
  const summary = parts.mountChartSummary(slot('summary'), chart);
  const notes = parts.mountChartNotes(slot('notes'), chart);
  const legend = parts.mountChartLegend(slot('legend'), chart);
  const axisLabel = parts.mountChartAxisLabel(slot('axis-label'), chart, {
    axis: 'category',
  });
  const plot = parts.mountChartPlot(slot('plot'), chart, { width: 480 });
  const layers = ['axes', 'gridlines', 'marks', 'annotations', 'selection'].map(makePlot);

  const reading = parts.mountChartReading(slot('reading'), chart);
  const series = parts.mountChartSelect(slot('series'), chart, { dimension: 'series' });
  const step = parts.mountChartStepButton(slot('next'), chart, { direction: 'next' });

  const table = document.createElement('table');
  slot('table').append(table);
  const tableBody = parts.mountChartTableBody(table, chart);
  const tableHead = parts.mountChartTableHead(table, chart);
  const tableCaption = parts.mountChartTableCaption(table, chart);
  const disclosure = parts.mountChartDisclosure(slot('disclosure'), chart, { open: true });
  const custom = document.createElement('p');
  custom.textContent = 'Host content';
  disclosure.element.append(custom);
  const empty = parts.mountChartEmptyState(slot('empty'), chart);

  const mapChart = createChart({
    ...window.fixture.catalogOptions('choropleth'),
    panZoom: true,
  });
  const map = parts.mountChartPlot(slot('map'), mapChart, {
    width: 480,
    mapControls: false,
  });
  const mapControls = parts.mountChartMapControls(slot('map-controls'), map.mapNavigation);

  const chartParts = [
    figure,
    caption,
    body,
    summary,
    notes,
    legend,
    axisLabel,
    plot,
    ...layers,
    reading,
    series,
    step,
    tableBody,
    tableHead,
    tableCaption,
    disclosure,
    empty,
    map,
    mapControls,
  ];
  window.fixture.composition = {
    chart,
    options,
    chartParts,
    step,
    plot,
    svg: plot.viewport.firstElementChild,
  };
}

async function checkMountedParts(inSlot) {
  assert.equal(
    await inSlot('figure').getByRole('figure', { name: 'Permit submissions over time' }).count(),
    1
  );
  assert.equal(await inSlot('notes').getByText('Target 100.').count(), 1);
  assert.equal(await inSlot('legend').getByText('Mail').count(), 1);
  assert.equal(await inSlot('axis-label').getByText('Month').count(), 1);
  const standalonePlot = inSlot('plot').getByRole('img', {
    name: 'Permit submissions over time',
  });
  assert.equal(await standalonePlot.count(), 1);
  assert.ok(await inSlot('plot').locator('.usx-viz__summary').isVisible());
  assert.equal(
    await standalonePlot.getAttribute('aria-describedby'),
    await inSlot('plot').locator('.usx-viz__summary').getAttribute('id')
  );
  assert.equal(await inSlot('plot').locator('.usx-viz__plot--selectable').count(), 0);
  assert.equal(await inSlot('plot').getByRole('table').count(), 0);
  await inSlot('plot').locator('summary').press('Enter');
  assert.equal(await inSlot('plot').getByRole('table').count(), 1);
  assert.equal(await inSlot('plot').locator('.usx-viz__preview').count(), 1);
  assert.equal(await inSlot('axes').locator('.usx-viz__axis').count(), 2);
  assert.equal(await inSlot('axes').locator('[data-viz-row]').count(), 0);
  assert.equal(await inSlot('gridlines').locator('.usx-viz__gridlines').count(), 1);
  assert.equal(await inSlot('marks').locator('.usx-viz__axis').count(), 0);
  assert.equal(await inSlot('marks').locator('.usx-viz__preview').count(), 0);
  assert.ok(await inSlot('marks').locator('[data-viz-row]').count());
  assert.equal(await inSlot('annotations').locator('.usx-viz__reference').count(), 1);
  assert.equal(await inSlot('selection').locator('.usx-viz__line-guide').count(), 1);
  assert.deepEqual(
    await inSlot('table')
      .locator('table')
      .evaluate((table) => Array.from(table.children, (node) => node.localName)),
    ['caption', 'thead', 'tbody']
  );
  assert.equal(await inSlot('disclosure').getByText('Host content').isVisible(), true);
  assert.equal(await inSlot('map').getByRole('group', { name: 'Map navigation' }).count(), 0);
  await inSlot('map-controls').getByRole('button', { name: 'Zoom in' }).press('Enter');
  assert.equal(await mapScale(inSlot('map').locator('.usx-viz__map-geometry')), 2);
}

async function checkSynchronizedParts(page, inSlot) {
  await inSlot('series').getByRole('combobox', { name: 'Series' }).press('End');
  await inSlot('next').getByRole('button', { name: 'Next month' }).press('Enter');
  assert.equal(
    await inSlot('reading').getByRole('status').textContent(),
    'Feb. Mail. Applications 13'
  );
  assert.equal(
    await inSlot('plot').locator('[data-viz-selected]').getAttribute('data-viz-series'),
    '2'
  );
  assert.equal(await inSlot('marks').locator('[data-viz-selected]').count(), 0);
  assert.ok(
    await page.evaluate(() => {
      const { plot, svg } = window.fixture.composition;
      return plot.viewport.firstElementChild === svg;
    })
  );
  await page.evaluate(() => {
    const { chart, options } = window.fixture.composition;
    chart.update({ ...options, title: 'Revised permit submissions', headingLevel: 3 });
  });
  assert.equal(
    await inSlot('figure')
      .getByRole('heading', { level: 3, name: 'Revised permit submissions' })
      .count(),
    1
  );
  assert.equal(
    await inSlot('table')
      .getByRole('table', { name: 'Revised permit submissions data (Applications)' })
      .count(),
    1
  );
  await page.evaluate(() => {
    const { chart, options } = window.fixture.composition;
    chart.update({ ...options, data: [] });
  });
  assert.equal(
    await inSlot('empty').getByText('No values are available to chart.').isVisible(),
    true
  );
  assert.equal(await inSlot('table').getByText('No data to display.').isVisible(), true);
  await page.evaluate(() => {
    const { chart, options, chartParts, step } = window.fixture.composition;
    chartParts.reverse().forEach((part) => part.destroy());
    chart.update(options);
    step.element.click();
    if (chart.getSnapshot().selection.rowKey !== '2026-01-01')
      throw new Error('Detached button changed selection.');
    document.querySelector('#composition').remove();
  });
}

export async function testComposition(browserTest) {
  await browserTest('public parts mount independently and stay synchronized', async ({ page }) => {
    await page.evaluate(mountComposedParts);

    const inSlot = (name) => page.locator('#part-' + name);
    await checkMountedParts(inSlot);
    await checkSynchronizedParts(page, inSlot);
  });
}
