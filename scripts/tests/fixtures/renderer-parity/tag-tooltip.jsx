const tooltipProps = { label: 'Awaiting review', position: 'top', className: 'margin-right-1', bodyClassName: 'text-no-wrap' };

export default [
  {
    component: 'tag',
    cases: [
      { label: 'tag with tooltip', props: { children: 'Pending', tooltipProps } },
      { label: 'linked tag with tooltip', props: { children: 'Details', href: '/details', tooltipProps } },
    ],
  },
  {
    component: 'tag-group',
    cases: [{ label: 'composed tag with tooltip', props: { tagProps: [{ children: 'Pending', tooltipProps }] } }],
  },
];
