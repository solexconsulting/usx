export default [
  {
    component: 'input',
    cases: [{ label: 'custom hidden label', props: { id: 'name', label: 'Name', labelClassName: 'text-bold', screenReaderOnlyLabel: true } }],
  },
  {
    component: 'select',
    cases: [{ label: 'custom hidden label', props: { id: 'choice', label: 'Choice', options: [{ value: 'a', label: 'A' }], labelClassName: 'text-bold', screenReaderOnlyLabel: true } }],
  },
  {
    component: 'switch',
    cases: [{ label: 'custom hidden label with color', props: { id: 'alerts', label: 'Alerts', value: 'on', color: 'primary', labelClassName: 'text-bold', screenReaderOnlyLabel: true } }],
  },
  {
    component: 'date-range-picker',
    cases: [{ label: 'both labels styled and hidden', props: { startId: 'start', endId: 'end', startLabel: 'Start', endLabel: 'End', labelClassName: 'text-bold', screenReaderOnlyLabel: true } }],
  },
];
