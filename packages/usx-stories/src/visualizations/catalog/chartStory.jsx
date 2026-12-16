import React from 'react';
import ChartPreview from '../ChartPreview';
import { chartControls } from './chartControls.js';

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
    ...chartControls(options, mountOptions),
    parameters: {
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
    render: ({ explorer, dataDisclosure, tooltip, selectOnClick, ...settings }) => {
      for (const name of ['locale', 'sizeLabel', 'status']) {
        if (settings[name] === '') delete settings[name];
      }

      return (
        <ChartPreview
          options={{ type: options.type, ...settings }}
          mountOptions={{
            explorer,
            dataDisclosure,
            tooltip,
            selectOnClick: explorer && selectOnClick,
          }}
        />
      );
    },
  };
}
