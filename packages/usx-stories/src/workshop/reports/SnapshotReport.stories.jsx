import React from 'react';
import SnapshotReport from './SnapshotReport.jsx';

export default {
  id: 'reports-snapshot-tests', title: 'Workshop/Snapshot Tests',
  parameters: {
    options: { showPanel: false },
    controls: { disable: true },
    actions: { disable: true },
    interactions: { disable: true },
    layout: 'fullscreen'
  },
};

export const SnapshotTests = {
    render: () => <SnapshotReport />
};
