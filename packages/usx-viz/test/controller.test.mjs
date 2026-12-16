import assert from 'node:assert/strict';
import test from 'node:test';
import { createChart } from '../dist/index.js';

const options = {
  type: 'grouped-bar',
  title: 'Permits by month',
  summary: 'Online remained the most common channel.',
  valueLabel: 'Applications',
  categoryLabel: 'Month',
  locale: 'en-US',
  series: [
    { id: 'online', label: 'Online' },
    { id: 'mail', label: 'Mail' },
  ],
  data: [
    { category: 'January', values: { online: 24, mail: 5 } },
    { category: 'February', values: { online: 32, mail: null } },
  ],
};

test('the controller exposes stable read-only data and shares selection by key', () => {
  const chart = createChart(options);
  const original = chart.getSnapshot();
  assert.equal(chart.getSnapshot(), original);
  assert.deepEqual(original.headers, ['Month', 'Online', 'Mail']);
  assert.ok(Object.isFrozen(original.rows[0].cells));
  assert.deepEqual(original.selection, { rowKey: 'January', seriesId: 'online' });
  const events = [];
  const unsubscribe = chart.subscribe((snapshot) => events.push(snapshot));
  chart.select({ rowKey: 'February', seriesId: 'mail' });
  assert.equal(chart.getSnapshot().rows, original.rows);
  assert.deepEqual(chart.getSnapshot().reading, {
    label: 'February. Mail. Applications ',
    value: 'Not available',
  });
  chart.select({ rowKey: 'February', seriesId: 'mail' });
  assert.equal(events.length, 1);
  assert.throws(() => chart.update({ ...options, title: '' }), /title/);
  assert.throws(() => chart.select({ rowKey: 'March', seriesId: 'mail' }), /existing/);
  assert.equal(chart.getSnapshot(), events[0]);

  chart.update({
    ...options,
    series: [...options.series].reverse(),
    data: [...options.data].reverse(),
  });
  assert.deepEqual(chart.getSnapshot().selection, { rowKey: 'February', seriesId: 'mail' });
  assert.deepEqual(chart.getSnapshot().rows[0].cells, ['Not available', '32']);
  unsubscribe();
  chart.update({ ...options, data: [] });
  assert.equal(events.length, 2);
  assert.equal(chart.getSnapshot().selection, null);
  assert.equal(chart.getSnapshot().reading, null);
});
