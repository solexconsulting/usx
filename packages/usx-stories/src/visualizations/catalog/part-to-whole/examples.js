import { channels, permits } from '../permitData.js';

const parts = {
  type: 'part-to-whole',
  title: 'How residents applied in April',
  summary: 'Most residents submitted their permit applications online.',
  categoryLabel: 'Channel',
  valueLabel: 'Applications',
  data: channels.map(({ id, label }) => ({ category: label, value: permits[3].values[id] })),
};

export const partToWholeExamples = {
  pie: { ...parts, variant: 'pie' },
  donut: { ...parts, variant: 'donut' },
  partStackedBar: { ...parts, variant: 'stacked' },
  partPercentBar: { ...parts, variant: 'percent' },
  waffle: { ...parts, variant: 'waffle' },
  detailedWaffle: {
    type: 'part-to-whole',
    variant: 'waffle',
    title: 'How residents heard about the application deadline',
    summary:
      'Email and the agency website accounted for about two-thirds of responses. Two people credited a community event, and none selected printed notices.',
    categoryLabel: 'First source of information',
    valueLabel: 'Survey responses',
    data: [
      { category: 'Email', value: 486 },
      { category: 'Agency website', value: 287 },
      { category: 'Community partner', value: 214 },
      { category: 'Text message', value: 168 },
      { category: 'Community event', value: 2 },
      { category: 'Printed notice', value: 0 },
    ],
  },
};
