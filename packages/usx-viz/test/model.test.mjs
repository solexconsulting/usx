import assert from 'node:assert/strict';
import { test } from 'node:test';
import { catalogExamples } from '../../usx-stories/src/visualizations/catalogExamples.js';
import { waffleCounts } from '../dist/charts/part-to-whole/plot.js';
import { createChart } from '../dist/index.js';
import { buildModel } from '../dist/model.js';

const bar = {
  type: 'bar',
  title: 'Applications by channel',
  summary: 'Online accounted for the most applications.',
  categoryLabel: 'Channel',
  valueLabel: 'Applications',
  locale: 'en-US',
  data: [{ category: 'Online', value: 12 }],
};

const line = {
  ...bar,
  type: 'line',
  dateLabel: 'Month',
  series: [
    { id: 'north', label: 'North' },
    { id: 'south', label: 'South' },
  ],
  data: [
    { date: '2026-03-01', values: { north: -1, south: 0 } },
    { date: '2026-01-01', values: { north: 1 } },
    { date: '2026-02-01', values: { north: 0, south: null } },
  ],
};

test('the shared model validates inputs and distinguishes missing values from zero', () => {
  assert.throws(() => buildModel({ ...bar, summary: ' ' }), /summary/);
  assert.throws(() => buildModel({ ...bar, data: [...bar.data, ...bar.data] }), /unique/);
  assert.throws(
    () => buildModel({ ...bar, data: [{ category: 'Online', value: Infinity }] }),
    /finite/
  );
  assert.throws(
    () => buildModel({ ...line, data: [{ date: '2026-02-30', values: {} }] }),
    /calendar/
  );
  assert.throws(
    () => buildModel({ ...line, data: [{ date: '2026-02-28', values: { east: 1 } }] }),
    /Unknown series/
  );
  const model = buildModel(line);
  assert.deepEqual(
    model.rows.map(({ label, values }) => [label, values]),
    [
      ['Jan 1, 2026', [1, null]],
      ['Feb 1, 2026', [0, null]],
      ['Mar 1, 2026', [-1, 0]],
    ]
  );
  assert.deepEqual(model.extent, [-1, 1]);

  const grouped = buildModel({
    ...bar,
    type: 'grouped-bar',
    categoryLabel: 'Month',
    series: line.series,
    data: [
      { category: 'April 2026', tickLabel: 'Apr', values: { north: 3, south: 0 } },
      { category: 'May 2026', values: { south: -2 } },
    ],
  });
  assert.deepEqual(grouped.headers, ['Month', 'North', 'South']);
  assert.deepEqual(
    grouped.rows.map(({ label, tickLabel, values }) => [label, tickLabel, values]),
    [
      ['April 2026', 'Apr', [3, 0]],
      ['May 2026', 'May 2026', [null, -2]],
    ]
  );
});

test('month ticks stay compact while repeated months have distinct data labels', () => {
  const model = buildModel({
    ...line,
    dateFormat: 'month',
    data: [
      { date: '2025-01-01', values: { north: 4, south: 3 } },
      { date: '2026-01-01', values: { north: 2, south: 1 } },
    ],
  });
  assert.deepEqual(
    model.rows.map(({ label }) => label),
    ['Jan 1, 2025', 'Jan 1, 2026']
  );
  assert.deepEqual(
    model.rows.map(({ date }) => model.tickDate.format(date)),
    ['Jan', 'Jan']
  );
});

test('map geometry is owned by the model and invalid updates preserve the chart', () => {
  const options = structuredClone(catalogExamples.choropleth);
  const chart = createChart(options);
  const snapshot = chart.getSnapshot();
  const model = buildModel(options);
  const firstRing = options.regions[0].geometry.coordinates[0];
  firstRing[0][0] = Infinity;
  assert.throws(() => chart.update(options), /longitude and latitude/);
  assert.equal(chart.getSnapshot(), snapshot);
  assert.ok(
    model.regions[0].geometry.coordinates[0].every(([longitude]) => Number.isFinite(longitude))
  );
  firstRing[0][0] = firstRing.at(-1)[0] + 1;
  assert.throws(() => chart.update(options), /rings must be closed/);
  assert.equal(chart.getSnapshot(), snapshot);
  assert.equal(
    createChart({ ...catalogExamples.pointMap, points: [] }).getSnapshot().hasData,
    false
  );
});

test('stacked, part-to-whole, and distribution models retain their source quantities', () => {
  const percent = buildModel(catalogExamples.percentStackedBar);
  assert.deepEqual(percent.extent, [0, 100]);
  assert.ok(Math.abs(percent.segments[0].at(-1)[1] - 100) < 1e-8);
  assert.match(percent.rows[0].cells[0], /^75 .* of total/);
  const gap = buildModel({
    ...catalogExamples.percentArea,
    data: [{ date: '2026-01-01', values: { online: 12, office: null, mail: 4 } }],
  });
  assert.deepEqual(gap.segments, [[null, null, null]]);
  assert.match(gap.rows[0].cells[0], /share unavailable/);
  const diverging = buildModel(catalogExamples.divergingBar);
  assert.equal(diverging.segments[0][0][0], 0);
  assert.equal(diverging.segments[0][1][1], 0);
  assert.ok(diverging.segments[0][2][1] < 0);

  const parts = buildModel(catalogExamples.waffle);
  assert.equal(
    waffleCounts(parts.shares).reduce((sum, cells) => sum + cells),
    100
  );
  assert.deepEqual(waffleCounts([1 / 3, 1 / 3, 1 / 3]), [34, 33, 33]);
  const distribution = buildModel(catalogExamples.groupedHistogram);
  for (const [index, { samples }] of catalogExamples.groupedHistogram.series.entries()) {
    assert.equal(
      distribution.rows.reduce((sum, row) => sum + row.values[index], 0),
      samples.length
    );
  }
  const boundary = buildModel({
    ...catalogExamples.histogram,
    series: [{ id: 'a', label: 'A', samples: [0, 1, 2, 2] }],
    bins: 2,
  });
  assert.equal(
    boundary.rows.reduce((sum, row) => sum + row.values[0], 0),
    4
  );
  const interval = buildModel(catalogExamples.confidenceBand);
  assert.deepEqual(interval.rows[0].bands[0], [63, 87]);
  assert.match(interval.rows[0].cells[0], /interval 63 to 87/);
});
