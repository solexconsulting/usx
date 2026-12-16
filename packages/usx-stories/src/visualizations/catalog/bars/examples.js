import { categories, channels, permits } from '../permitData.js';

const single = {
  type: 'bar',
  title: 'Online permit applications by month',
  summary: categories.summary,
  categoryLabel: categories.categoryLabel,
  valueLabel: categories.valueLabel,
  data: permits.map(({ category, tickLabel, values }) => ({
    category,
    tickLabel,
    value: values.online,
  })),
};

const groups = { ...categories, type: 'grouped-bar' };

const months = [
  ['January', 158, 108, 82],
  ['February', 171, 119, 88],
  ['March', 187, 137, 103],
  ['April', 204, 155, 119],
  ['May', 210, 161, 123],
  ['June', 219, 169, 131],
  ['July', 224, 176, 142],
  ['August', 234, 183, 149],
  ['September', 242, 198, 158],
  ['October', 251, 205, 169],
  ['November', 217, 171, 142],
  ['December', 204, 153, 128],
];

export const barExamples = {
  horizontalBar: {
    type: 'bar',
    title: 'Permit applications by channel',
    summary: 'Three in four applicants submitted their permit applications online.',
    categoryLabel: 'Application channel',
    valueLabel: 'Applications',
    data: [
      { category: 'Online', value: 150 },
      { category: 'In person', value: 38 },
      { category: 'Mail', value: 12 },
    ],
  },
  verticalBar: { ...single, orientation: 'vertical' },
  horizontalGroupedBar: { ...groups, orientation: 'horizontal' },
  groupedVerticalBar: {
    type: 'grouped-bar',
    title: 'Monthly permit applications by district',
    summary:
      'Central led each month. All three districts received their most applications in October.',
    categoryLabel: 'Month',
    valueLabel: 'Permit applications',
    series: [
      { id: 'central', label: 'Central' },
      { id: 'north', label: 'North' },
      { id: 'south', label: 'South' },
    ],
    data: months.map(([month, central, north, south]) => ({
      category: month + ' 2026',
      tickLabel: month.slice(0, 3),
      values: { central, north, south },
    })),
  },
  stackedBar: { ...groups, mode: 'stacked' },
  percentStackedBar: { ...groups, mode: 'percent' },
  divergingBar: {
    ...groups,
    title: 'Changes in applications from the prior month',
    summary: 'Online submissions rose, while the other channels had declines.',
    valueLabel: 'Change in applications',
    mode: 'diverging',
    data: permits.slice(1).map((row, index) => ({
      ...row,
      values: Object.fromEntries(
        channels.map(({ id }) => [id, row.values[id] - permits[index].values[id]])
      ),
    })),
  },
  annualVariance: {
    type: 'grouped-bar',
    mode: 'diverging',
    title: 'Monthly spending above and below budget',
    summary:
      'Facilities ran over budget in summer. Grant spending fell below budget in the last quarter. December travel was unreported.',
    categoryLabel: 'Month',
    valueLabel: 'Variance in thousands of dollars',
    series: [
      { id: 'facilities', label: 'Facilities' },
      { id: 'grants', label: 'Grants' },
      { id: 'staff', label: 'Staff' },
      { id: 'technology', label: 'Technology' },
      { id: 'travel', label: 'Travel' },
    ],
    data: months.map(([category], index) => ({
      category,
      tickLabel: category.slice(0, 3),
      values: {
        facilities: [-4, -2, 0, 4, 8, 12, 21, 18, 9, 3, -4, -7][index],
        grants: 9 - 2 * index,
        staff: index % 3 === 0 ? 0 : 5,
        technology: index % 4 === 0 ? 12 : -2,
        travel: index === 11 ? null : (index % 5) * 2 - 5,
      },
    })),
  },
};
