import { monthStarts } from '../monthStarts.js';
import { time, timeSingle } from '../permitData.js';

export const areaExamples = {
  area: { ...timeSingle, type: 'area' },
  multiArea: { ...time, type: 'area' },
  stackedArea: { ...time, type: 'area', mode: 'stacked' },
  percentArea: { ...time, type: 'area', mode: 'percent' },
  twoYearServiceMix: {
    type: 'area',
    mode: 'percent',
    title: 'How residents contacted support over two years',
    summary:
      'Web contact gained share over the two years. September 2025 has no complete share because phone counts were missing.',
    dateLabel: 'Month',
    dateFormat: 'month',
    valueLabel: 'Support requests',
    series: [
      { id: 'web', label: 'Web' },
      { id: 'phone', label: 'Phone' },
      { id: 'office', label: 'Service desk' },
      { id: 'partner', label: 'Partner referral' },
      { id: 'mail', label: 'Mail' },
    ],
    data: monthStarts(2025, 24).map((date, index) => ({
      date,
      values: {
        web: 60 + 5 * index,
        phone: index === 8 ? null : 72 - 2 * index,
        office: 15 + (index % 6) * 2,
        partner: 8 + index,
        mail: index === 23 ? 0 : 9 - Math.floor(index / 3),
      },
    })),
  },
};
