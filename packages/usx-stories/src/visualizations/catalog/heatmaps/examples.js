import { categories } from '../permitData.js';

const heatmap = {
  ...categories,
  type: 'heatmap',
  title: 'Monthly application volume',
};

const calendar = {
  type: 'heatmap',
  variant: 'calendar',
  title: 'Daily applications over eight weeks',
  summary: 'Application volume was higher on weekdays.',
  valueLabel: 'Applications',
  data: Array.from({ length: 56 }, (_, index) => {
    const day = new Date(Date.UTC(2026, 0, 5 + index));
    const weekend = [0, 6].includes(day.getUTCDay());
    return { date: day.toISOString().slice(0, 10), value: weekend ? index % 6 : 10 + (index % 21) };
  }),
};

export const heatmapExamples = {
  matrix: heatmap,
  grid: { ...heatmap, variant: 'grid' },
  annotatedHeatmap: { ...heatmap, variant: 'annotated' },
  calendar,
  annualCalendar: {
    type: 'heatmap',
    variant: 'calendar',
    title: 'Daily service requests across a full year',
    summary:
      'Requests peaked on weekdays in summer. July 20 through 26 went unreported, and the year-end closure recorded zero requests.',
    valueLabel: 'Service requests',
    data: Array.from({ length: 365 }, (_, index) => {
      const day = new Date(Date.UTC(2026, 0, 1 + index));
      const date = day.toISOString().slice(0, 10);
      const summer = [5, 6, 7].includes(day.getUTCMonth());
      const weekend = [0, 6].includes(day.getUTCDay());
      let value = weekend ? index % 8 : 14 + (index % 19) + (summer ? 24 : 0);
      if (date >= '2026-07-20' && date <= '2026-07-26') value = null;
      if (date >= '2026-12-24') value = 0;
      return { date, value };
    }),
  },
};
