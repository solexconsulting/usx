import React, { useEffect, useRef } from 'react';
import { mountChart } from '../../../usx-viz/src/index';
import '../../../usx-viz/src/styles.scss';

export default function ChartPreview({ options, mountOptions }) {
  const host = useRef(null);
  useEffect(() => {
    const chart = mountChart(host.current, options, mountOptions);
    return () => chart.destroy();
  }, [options, mountOptions]);
  return <div ref={host} style={{ maxWidth: '60rem' }} />;
}
