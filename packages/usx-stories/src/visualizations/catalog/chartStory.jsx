import React from 'react';
import ChartPreview from '../ChartPreview';

export function chartStory(
  options,
  description,
  {
    imports = [],
    setup = 'const options = ' + JSON.stringify(options, null, 2) + ';',
    mountOptions,
  } = {}
) {
  const host = "document.querySelector('#chart')";
  const layout = mountOptions ? ', ' + JSON.stringify(mountOptions, null, 2) : '';

  return {
    parameters: {
      controls: { disable: true },
      docs: {
        description: { story: description },
        source: {
          language: 'javascript',
          code: [
            "import '@uswds/uswds/css/uswds.min.css';",
            "import '@solexllc/usx-viz/usx.css';",
            "import '@solexllc/usx-theme/theme.css';",
            "import '@solexllc/usx-viz/styles.css';",
            "import { mountChart } from '@solexllc/usx-viz';",
            ...imports,
            '',
            setup,
            '',
            `const chart = mountChart(${host}, options${layout});`,
          ].join('\n'),
        },
      },
    },
    render: () => <ChartPreview options={options} mountOptions={mountOptions} />,
  };
}
