import React from 'react';
import ExampleFrame from './ExampleFrame.jsx';
import Layout from '../../../usx-components/src/layout/Layout.tsx';
import Page from '../../../usx-components/src/page/Page.tsx';
import { DataTablePattern } from '../patterns/DataTable.jsx';

export default {
  id: 'examples-applications', title: 'Pages/Applications',
  parameters: { layout: 'fullscreen' },
  render: (args) => (
    <ExampleFrame>
      <Layout>
        <Page id="example-content" title="Applications">
          <DataTablePattern key={args.state} {...args} />
        </Page>
      </Layout>
    </ExampleFrame>
  ),
};
export const Normal = { args: { state: 'normal' } };
