const comparison = {
  series: [
    { id: 'before', label: 'Before' },
    { id: 'after', label: 'After' },
  ],
  categoryLabel: 'Service location',
  valueLabel: 'Average wait in minutes',
  title: 'Wait times before and after extended hours',
  summary: 'Waits fell at all three service locations.',
  data: [
    { category: 'Central Service Center', values: { before: 33, after: 21 } },
    { category: 'North Branch and Application Center', values: { before: 24, after: 17 } },
    { category: 'South Service Center', values: { before: 28, after: 20 } },
  ],
};

const singleDot = {
  ...comparison,
  type: 'dot',
  title: 'Current wait times by service location',
  summary: 'North had the shortest average wait.',
  series: comparison.series.slice(1),
  data: comparison.data.map(({ category, values }) => ({
    category,
    values: { after: values.after },
  })),
};

export const dotExamples = {
  dotPlot: singleDot,
  lollipop: { ...singleDot, variant: 'lollipop' },
  groupedDot: { ...comparison, type: 'dot' },
  connectedDot: {
    ...comparison,
    type: 'dot',
    variant: 'connected',
    series: [...comparison.series, { id: 'followup', label: 'Follow-up' }],
    data: comparison.data.map((row) => ({
      ...row,
      values: { ...row.values, followup: row.values.after - 3 },
    })),
  },
  dumbbell: { ...comparison, type: 'dot', variant: 'dumbbell' },
  rolloutFollowUp: {
    type: 'dot',
    variant: 'connected',
    title: 'Wait times across three stages of an extended-hours rollout',
    summary:
      'Seven locations reported shorter waits at follow-up than at baseline. River County had no follow-up measurement.',
    categoryLabel: 'Service center',
    valueLabel: 'Median wait in minutes',
    series: [
      { id: 'baseline', label: 'Before rollout' },
      { id: 'launch', label: 'Launch month' },
      { id: 'followup', label: 'Six-month follow-up' },
    ],
    data: [
      ['River County Benefits and Enrollment Center', 43, 32, null],
      ['Eastside Library Service Desk', 37, 30, 25],
      ['Central Multilingual Application Center', 35, 27, 17],
      ['Valley County Mobile Services', 34, 36, 28],
      ['Lakeside Permit and Licensing Office', 30, 23, 20],
      ['North County Satellite Office', 27, 21, 16],
      ['South Service and Referral Center', 25, 24, 19],
      ['West Municipal Building', 21, 22, 18],
    ].map(([category, baseline, launch, followup]) => ({
      category,
      values: { baseline, launch, followup },
    })),
  },
};
