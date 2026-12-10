export default [{
  component: 'page',
  cases: [
    {
      label: 'summary strings are escaped and keep paragraph markup',
      props: {
        title: 'Program guidance',
        subtitle: 'Support & services',
        description: 'Open <code>guides/overview.md</code> for details.',
      },
    },
    {
      label: 'summary slots accept inline formatting and block content',
      props: {
        title: 'Program guidance',
        subtitleAs: 'div',
        subtitle: '<em>Guidance for readers</em>',
        descriptionAs: 'div',
        description: '<p>Belongs to <a href="/site/deep-1">Site / Deep 1</a>.</p><p>Open <code>guides/overview.md</code> for details.</p>',
      },
      safeProps: ['subtitle', 'description'],
      reactProps: {
        title: 'Program guidance',
        subtitleAs: 'div',
        subtitle: <em>Guidance for readers</em>,
        descriptionAs: 'div',
        description: <>
          <p>Belongs to <a href="/site/deep-1">Site / Deep 1</a>.</p>
          <p>Open <code>guides/overview.md</code> for details.</p>
        </>,
      },
    },
    {
      label: 'inline markup uses the default paragraph while text can use a div',
      props: {
        title: 'Program guidance',
        subtitle: '<em>Guidance for readers</em>',
        description: 'Read the documentation.',
        descriptionAs: 'div',
      },
      safeProps: ['subtitle'],
      reactProps: {
        title: 'Program guidance',
        subtitle: <em>Guidance for readers</em>,
        description: 'Read the documentation.',
        descriptionAs: 'div',
      },
    },
  ],
}];
