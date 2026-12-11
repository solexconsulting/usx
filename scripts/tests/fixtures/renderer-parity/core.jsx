import React from 'react';

// Focused regressions supplement every component's contract example.
export default [
  {
    component: 'swap',
    cases: [
      {
        label: 'label checkbox initially checked',
        props: { inputDefaultChecked: true },
      },
      {
        label: 'explicit false overrides the default checkbox state',
        props: { inputChecked: false, inputDefaultChecked: true },
        reactProps: { inputProps: { onChange: () => {} } },
      },
    ],
  },
  {
    component: 'summary',
    cases: [
      ...[null, false, true, 0, ''].map((children) => ({
        label: `children ${JSON.stringify(children)}`,
        props: { children },
      })),
      {
        label: 'composed markup',
        props: { children: '<em>Help</em>' },
        reactProps: { children: <em>Help</em> },
      },
    ],
  },
  {
    component: 'alert',
    cases: [
      { label: 'paragraph content', props: { variant: 'info', heading: 'Status', children: 'Ready' } },
      ...[null, false, true, 0, ''].map((children) => ({
        label: `children ${JSON.stringify(children)}`,
        props: { variant: 'info', children },
      })),
      {
        label: 'block content',
        props: { variant: 'warning', textAs: 'div', children: '<ul><li>Check status</li></ul>' },
        reactProps: { variant: 'warning', textAs: 'div', children: <ul><li>Check status</li></ul> },
      },
    ],
  },
  {
    component: 'details',
    cases: [
      { label: 'paragraph content', props: { summaryProps: { children: 'Help' }, children: 'Ready' } },
      {
        label: 'block content',
        props: { summaryProps: { children: 'Help' }, textAs: 'div', children: '<ul><li>Check status</li></ul>' },
        reactProps: { summaryProps: { children: 'Help' }, textAs: 'div', children: <ul><li>Check status</li></ul> },
      },
    ],
  },
  {
    component: 'site-alert',
    cases: [
      { label: 'no authored content', props: {} },
      { label: 'sticky', props: { variant: 'info', alertHeading: 'Status', children: 'Updated', sticky: true } },
      ...[null, false, true, 0, ''].map((children) => ({
        label: `children ${JSON.stringify(children)}`,
        props: { variant: 'info', alertHeading: 'Status', children },
      })),
      {
        label: 'block content forwarded to Alert',
        props: { variant: 'emergency', alertHeading: 'Status', alertTextAs: 'div', children: '<ul><li>Check status</li></ul>' },
        reactProps: { variant: 'emergency', alertHeading: 'Status', alertTextAs: 'div', children: <ul><li>Check status</li></ul> },
      },
    ],
  },
  {
    component: 'button-group',
    cases: [
      {
        label: 'segmented group with popover trigger',
        props: {
          segmented: true,
          buttonProps: [
            { children: 'Map', variant: 'primary' },
            {
              popoverProps: {
                id: 'map-options',
                summaryProps: {
                  children: 'Hybrid',
                  className: 'usa-button usx-button usa-button--primary',
                },
                menuItems: [{ text: 'View details', href: '#details' }],
              },
            },
            { children: 'Satellite', variant: 'primary' },
          ],
        },
      },
    ],
  },
  {
    component: 'pagination',
    cases: [
      {
        label: 'one page keeps summary and hides page size',
        props: { currentPage: 1, pageSize: 10, totalItems: 8, stepOptionsId: 'one-page-size' },
      },
      {
        label: 'zero results keeps summary and hides page size',
        props: { currentPage: 1, pageSize: 10, totalItems: 0, stepOptionsId: 'empty-page-size' },
      },
      {
        label: 'force page size options and use the singular label',
        props: { currentPage: 1, pageSize: 10, totalItems: 1, stepOptionsId: 'forced-page-size',
          showStepOptions: true, itemLabel: { singular: 'card', plural: 'cards' } },
      },
      {
        label: 'generate links from host inputs without a supplied page list',
        props: { currentPage: 6, pageSize: 10, totalItems: 100, stepOptionsId: 'host-page-size' },
      },
    ],
  },
  {
    component: 'accordion-item',
    cases: [
      {
        label: 'custom heading and expanded panel',
        props: {
          id: 'item', title: 'Details', children: 'Item content', defaultExpanded: true,
          headingAs: 'h2', headingClassName: 'custom-heading', contentClassName: 'custom-content',
        },
      },
      ...[null, false, true, 0, ''].map((value) => ({
        label: `scalar slots ${JSON.stringify(value)}`,
        props: { id: 'item', title: value, children: value },
      })),
      ...[null, false, true, 0, '', 'Child'].map((children) => ({
        label: `children ${JSON.stringify(children)}`,
        props: { id: 'item', title: 'Title', children },
      })),
      {
        label: 'rich children',
        props: { id: 'item', title: 'Title', children: '<p>Child &amp; text</p>' },
        safeProps: ['children'],
        reactProps: { id: 'item', title: 'Title', children: <p>Child &amp; text</p> },
      },
      {
        label: 'rich children and escaped title',
        props: { id: 'rich', title: '<title> & text', children: '<p>Content &amp; details</p>' },
        safeProps: ['children'],
        reactProps: { id: 'rich', title: '<title> & text', children: <p>Content &amp; details</p> },
      },
    ],
  },
  {
    component: 'accordion',
    cases: [
      {
        label: 'parent overrides and fallback id',
        props: {
          id: 'group', headingAs: 'h4', headingClassName: 'group-heading',
          contentClassName: 'group-content',
          items: [
            { title: 'First', children: 'First body' },
            { id: 'second', title: 'Second', children: 'Second body', defaultExpanded: true },
          ],
        },
      },
      ...[null, false, true, 0, '', 'Child'].map((children) => ({
        label: `nested children ${JSON.stringify(children)}`,
        props: {
          id: 'group',
          items: [{ title: 'Title', children }],
        },
      })),
    ],
  },
  {
    component: 'modal',
    cases: [
      { label: 'omitted actions', props: { id: 'empty-modal', heading: 'Review' } },
      {
        label: 'paragraph description',
        props: { id: 'modal', heading: 'Review', children: 'Details', actionProps: [] },
      },
      {
        label: 'block description',
        props: {
          id: 'modal', heading: 'Review', descriptionAs: 'div', actionProps: [],
          children: '<p>Details</p><ul><li>Item</li></ul>',
        },
        reactProps: {
          id: 'modal', heading: 'Review', descriptionAs: 'div', actionProps: [],
          children: <><p>Details</p><ul><li>Item</li></ul></>,
        },
      },
      ...[null, '', false, true, 0].map((children) => ({
        label: `children ${JSON.stringify(children)}`,
        props: { id: 'modal', heading: 'Review', actionProps: [], children },
      })),
    ],
  },
  {
    component: 'date-picker',
    cases: [{ label: 'omitted hint', props: { id: 'date' } }],
  },
  {
    component: 'time-picker',
    cases: [{ label: 'omitted hint', props: { id: 'time' } }],
  },
  {
    component: 'file-input',
    cases: [{ label: 'host supplied id', props: { id: 'attachment' } }],
  },
  {
    component: 'misc-banner',
    cases: [{ label: 'omitted message and link flags', props: { casualLinkText: 'Learn more', casualLinkHref: '/learn' } }],
  },
  {
    component: 'identifier',
    cases: [
      { label: 'default English required links', props: { domain: 'agency.gov' } },
      { label: 'default Spanish required links', props: { domain: 'agency.gov', language: 'es' } },
      { label: 'text-only required link', props: { domain: 'agency.gov', requiredLinks: ['Accessibility statement'] } },
      { label: 'explicitly empty required links', props: { domain: 'agency.gov', requiredLinks: [] } },
    ],
  },
  {
    component: 'page',
    cases: [
      {
        label: 'title, actions, and summary',
        props: {
          title: 'Applications',
          subtitle: 'Current programs',
          actionsAlign: 'end',
          buttonGroupProps: {
            segmented: true,
            buttonProps: [
              { children: 'Guidance', href: '#guidance', variant: 'outline' },
              { children: 'Apply', href: '#apply', variant: 'primary' },
            ],
          },
        },
      },
      { label: 'missing title with eyebrow', props: { titleId: 'missing', eyebrow: 'Orphan' } },
      ...[null, '', false, true, 0].map((title) => ({
        label: `title ${JSON.stringify(title)}`,
        props: { title, titleId: 'title', eyebrow: 'Category' },
      })),
      ...[null, '', false, true, 0].map((eyebrow) => ({
        label: `eyebrow ${JSON.stringify(eyebrow)}`,
        props: { title: 'Services', eyebrow },
      })),
      {
        label: 'plain text containing markup',
        props: { title: '<em>Services</em> & more', eyebrow: '<b>Category</b> & more' },
      },
      {
        label: 'rich title and eyebrow',
        props: {
          title: '<em>Services &amp; support</em>',
          eyebrow: '<strong>Category &lt;one&gt;</strong>',
          titleId: 'title',
        },
        safeProps: ['title', 'eyebrow'],
        reactProps: {
          title: <em>Services &amp; support</em>,
          eyebrow: <strong>Category &lt;one&gt;</strong>,
          titleId: 'title',
        },
      },
    ],
  },
  {
    component: 'section',
    cases: [
      {
        label: 'heading and actions',
        props: { title: 'Documents', headingAs: 'h3', actionsAlign: 'center', buttonGroupProps: { className: 'custom-actions', buttonProps: [{ children: 'Add document', type: 'button' }] } },
      },
      {
        label: 'actions without heading',
        props: { buttonGroupProps: { buttonProps: [{ children: 'Add document', type: 'button' }] } },
      },
    ],
  },
  ...['input', 'search'].map((component) => ({
    component,
    cases: [
      ['omitted value', {}],
      ['empty value', { value: '' }],
      ['default value', { defaultValue: 'Initial value' }],
      ['null value uses default', { value: null, defaultValue: 'Initial value' }],
      ['empty value overrides default', { value: '', defaultValue: 'Ignored' }],
      ['value overrides default', { value: 'Current', defaultValue: 'Ignored' }],
    ].map(([label, props]) => ({ label, props: { id: 'parity-field', label: 'Field', ...props } })),
  })),
  {
    component: 'input',
    cases: [
      {
        label: 'unwrapped input without value',
        props: { id: 'bare', label: 'Field', formGroup: false },
      },
    ],
  },
  ...Object.entries({
    input: { id: 'field', label: 'Field' },
    select: { id: 'field', label: 'Field', options: [{ value: 'one', label: 'One' }] },
    checkbox: { id: 'field', label: 'Field', value: 'one' },
    switch: { id: 'field', label: 'Field', value: 'one' },
    'range-slider': { id: 'field', label: 'Field', defaultValue: 0 },
    'text-area': { id: 'field', label: 'Field' },
    'time-picker': { id: 'field', label: 'Field' },
    combobox: { id: 'field', name: 'field', label: 'Field', options: [{ value: 'one', label: 'One' }] },
    'file-input': { id: 'field', label: 'Field' },
    'radio-buttons': { name: 'field', options: [{ value: 'one', label: 'One' }] },
    'date-picker': { id: 'field', label: 'Field' },
  }).map(([component, props]) => ({
    component,
    cases: [{ label: 'custom form group class', props: { ...props, formGroupClassName: 'parity-form-group' } }],
  })),
  {
    component: 'radio-buttons',
    cases: [{
      label: 'custom form group class without fieldset',
      props: { name: 'field', options: [{ value: 'one', label: 'One' }], fieldset: false, formGroupClassName: 'parity-form-group' },
    }],
  },
  {
    component: 'memorable-date',
    cases: [
      { label: 'initial date', props: { id: 'initial-date', legend: 'Date', defaultDay: '12', defaultYear: '2000' } },
      {
        label: 'empty date overrides defaults',
        props: { id: 'empty-date', legend: 'Date', day: '', year: '', defaultDay: '12', defaultYear: '2000' },
      },
    ],
  },
  {
    component: 'character-count',
    cases: [
      { label: 'empty default', props: { id: 'count', label: 'Count', max: 20 } },
      {
        label: 'initial value',
        props: { id: 'count', label: 'Count', max: 20, defaultValue: 'Initial' },
      },
    ],
  },
  {
    component: 'back-to-top',
    cases: [
      { label: 'default anchor', props: {} },
      { label: 'icon-only anchor', props: { label: null } },
      { label: 'empty label', props: { label: '', ariaLabel: 'Return to top' } },
      { label: 'native link', props: { href: '#top', iconPosition: 'left' } },
      { label: 'custom href', props: { href: '#section-start' } },
      { label: 'shared inverse Button variant', props: { inverse: true } },
      { label: 'filled Button', props: { ghost: false } },
      { label: 'alternate ghost color', props: { variant: 'secondary' } },
      { label: 'unstyled Button', props: { variant: 'unstyled', ghost: false } },
      { label: 'filled host-controlled Button', props: { onClick: true, ghost: false } },
      { label: 'null href uses default', props: { href: null } },
      { label: 'empty href', props: { href: '' } },
      { label: 'host-bound button', props: { onClick: true } },
      { label: 'button takes precedence over href', props: { onClick: true, href: '#ignored' } },
      { label: 'false callback retains anchor', props: { onClick: false } },
      { label: 'null callback retains anchor', props: { onClick: null } },
      {
        label: 'React callback matches host-bound Django button',
        props: { onClick: true, href: '#ignored', label: null },
        reactProps: { onClick: () => {}, href: '#ignored', label: null },
      },
    ],
  },
  {
    component: 'copy-to-clipboard',
    cases: [
      {
        label: 'icon-only button without tooltip',
        props: { copyText: '<p>"Quoted" & literal</p>' },
      },
      {
        label: 'visible label and custom assets',
        props: { copyText: 'Copy me', label: 'Copy', staticBaseUrl: '/assets/' },
      },
      {
        label: 'custom tooltip',
        props: { copyText: 'Copy me', tooltipProps: { label: 'Copy code', copiedTooltip: 'Done' } },
      },
    ],
  },
  {
    component: 'hero',
    cases: [
      {
        label: 'combined style declarations',
        props: {
          title: 'Hero',
          backgroundImage: '/hero.jpg',
          backgroundPosition: '70% 40%',
          overlayOpacity: 0.5,
          calloutMaxWidth: '28rem',
        },
      },
      {
        label: 'search without initial value',
        props: { title: 'Search', searchProps: { id: 'hero-search' } },
      },
    ],
  },
];
