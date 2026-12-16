export const channels = [
  { id: 'online', label: 'Online' },
  { id: 'office', label: 'In person' },
  { id: 'mail', label: 'Mail' },
];

export const permits = [
  { category: 'January', tickLabel: 'Jan', values: { online: 75, office: 32, mail: 14 } },
  { category: 'February', tickLabel: 'Feb', values: { online: 90, office: 29, mail: 13 } },
  { category: 'March', tickLabel: 'Mar', values: { online: 106, office: 24, mail: 11 } },
  { category: 'April', tickLabel: 'Apr', values: { online: 114, office: 21, mail: 8 } },
];

const permitContent = {
  summary: 'Online submissions increased each month from January through April.',
  valueLabel: 'Applications',
};

export const categories = {
  ...permitContent,
  title: 'Permit applications by month and channel',
  categoryLabel: 'Month',
  series: channels,
  data: permits,
};

export const months = permits.map((_, index) => '2026-0' + (index + 1) + '-01');

export const time = {
  ...permitContent,
  title: 'Permit submissions over time',
  dateLabel: 'Month',
  dateFormat: 'month',
  series: channels,
  data: permits.map(({ values }, index) => ({ date: months[index], values })),
};

export const timeSingle = {
  ...time,
  title: 'Online submissions over time',
  series: channels.slice(0, 1),
  data: time.data.map(({ date, values }) => ({ date, values: { online: values.online } })),
};
