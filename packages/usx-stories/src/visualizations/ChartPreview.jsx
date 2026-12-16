import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createChart, mountChart } from '../../../usx-viz/src/index';
import '../../../usx-viz/src/styles.scss';

export default function ChartPreview({
  options,
  mountOptions: { explorer, dataDisclosure, tooltip, selectOnClick } = {},
}) {
  const host = useRef(null);
  const mounted = useRef(null);
  const [error, setError] = useState(null);
  const layout = useMemo(
    () => ({ explorer, dataDisclosure, tooltip, selectOnClick }),
    [explorer, dataDisclosure, tooltip, selectOnClick]
  );

  useEffect(
    () => () => {
      mounted.current?.chart.destroy();
      mounted.current = null;
    },
    []
  );

  useEffect(() => {
    try {
      const previous = mounted.current;
      if (previous?.layout === layout) {
        previous.chart.update(options);
      } else {
        const controller = createChart(options);
        previous?.chart.destroy();
        mounted.current = null;
        mounted.current = { chart: mountChart(host.current, controller, layout), layout };
      }
      setError(null);
    } catch (error) {
      setError(error instanceof Error ? error.message : String(error));
    }
  }, [options, layout]);

  return (
    <div style={{ maxWidth: '60rem' }}>
      {error && (
        <div className="usa-alert usa-alert--error usx-alert margin-bottom-2" role="alert">
          <div className="usa-alert__body">
            <p className="usa-alert__text">Chart options could not be applied. {error}</p>
          </div>
        </div>
      )}
      <div ref={host} />
    </div>
  );
}
