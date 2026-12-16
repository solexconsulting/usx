import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createChart, mountChart } from '../../../usx-viz/src/index';
import '../../../usx-viz/src/styles.scss';

function sameChartOptions(previous, next) {
  const keys = Object.keys(next);
  return (
    keys.length === Object.keys(previous).length &&
    keys.every((key) => Object.hasOwn(previous, key) && Object.is(previous[key], next[key]))
  );
}

function updatePreview(host, mounted, options, layout) {
  const previous = mounted.current;
  const controller = previous?.chart.controller ?? createChart(options);
  let chart = previous?.chart;
  let dataOpen = previous?.dataOpen ?? false;

  if (previous && !sameChartOptions(previous.options, options)) {
    controller.update(options);
  }

  if (previous?.layout !== layout) {
    dataOpen = chart?.element.querySelector('details')?.open ?? dataOpen;
    chart?.destroy();
    mounted.current = null;
    chart = mountChart(host, controller, layout);
    const disclosure = chart.element.querySelector('details');
    if (disclosure) disclosure.open = dataOpen;
  }

  mounted.current = { chart, options, layout, dataOpen };
}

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
      updatePreview(host.current, mounted, options, layout);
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
