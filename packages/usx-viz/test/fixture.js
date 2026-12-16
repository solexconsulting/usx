import { createChart, mountChart } from '@solexllc/usx-viz';
import * as parts from '@solexllc/usx-viz/parts';
import '@uswds/uswds/css/uswds.min.css';
import '@solexllc/usx-viz/usx.css';
import '@solexllc/usx-theme/theme.css';
import '@solexllc/usx-theme/themes/all.css';
import '@solexllc/usx-viz/styles.css';
import { catalogExamples } from '../../usx-stories/src/visualizations/catalogExamples.js';

window.usxBaseUrl = '/assets/';

const barOptions = {
  type: 'bar',
  title: 'Applications by channel',
  summary: 'Online accounted for the most applications.',
  categoryLabel: 'Application channel',
  valueLabel: 'Applications',
  locale: 'en-US',
  data: [
    { category: 'Online', value: 16 },
    { category: 'A community office with a long descriptive label', value: -3 },
    { category: 'Phone', value: 0 },
    { category: 'Mail', value: null },
  ],
};
const series = ['North', 'South', 'East', 'West', 'Central', 'Remote'].map((label, id) => ({
  id: String(id),
  label,
}));
const lineOptions = {
  type: 'line',
  title: 'Wait times by office',
  summary: 'North had the longest wait in March. South did not report in February.',
  dateLabel: 'Month',
  valueLabel: 'Minutes',
  locale: 'en-US',
  series,
  data: [
    { date: '2026-03-01', values: { 0: 12, 1: 9, 2: 7, 3: 8, 4: 5, 5: 4 } },
    { date: '2026-01-01', values: { 0: 8, 1: 6, 2: 5, 3: 4, 4: 3, 5: 2 } },
    { date: '2026-02-01', values: { 0: 7, 2: 6, 3: 7, 4: 4, 5: 3 } },
  ],
};
const groupedOptions = {
  type: 'grouped-bar',
  title: 'Monthly permit applications by district',
  summary: 'North led all reporting months. No East figure was reported in February.',
  valueLabel: 'Applications',
  categoryLabel: 'Month',
  locale: 'en-US',
  series: [
    { id: 'north', label: 'North' },
    { id: 'south', label: 'South' },
    { id: 'east', label: 'East' },
  ],
  data: Array.from({ length: 12 }, (_, month) => {
    const date = new Date(Date.UTC(2026, month, 1));
    return {
      category: date.toLocaleDateString('en-US', {
        month: 'long',
        year: 'numeric',
        timeZone: 'UTC',
      }),
      tickLabel: date.toLocaleDateString('en-US', { month: 'short', timeZone: 'UTC' }),
      values: { north: 22 + month, south: month, east: month === 1 ? null : 4 + month },
    };
  }),
};

const barHost = document.querySelector('#bar');
const lineHost = document.querySelector('#line');
const groupedHost = document.querySelector('#grouped');
const catalogHost = document.querySelector('#catalog');
let catalogChart;
lineHost.setAttribute('data-usx-theme', 'midnight');
window.fixture = {
  createChart,
  mountChart,
  parts,
  barHost,
  lineHost,
  groupedHost,
  barOptions,
  lineOptions,
  groupedOptions,
  bar: mountChart(barHost, barOptions),
  line: mountChart(lineHost, lineOptions),
  grouped: mountChart(groupedHost, groupedOptions),
  catalogOptions: (name) => catalogExamples[name],
  showCatalogExample(name, interactions) {
    catalogChart?.destroy();
    catalogChart = mountChart(catalogHost, catalogExamples[name], interactions);
    return catalogChart;
  },
};
