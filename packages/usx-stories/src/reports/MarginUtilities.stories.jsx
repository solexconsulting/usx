import React, { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { waitFor } from 'storybook/test';
import { loadMarginFixtures, margins, measureMargins, mountMarginFixture } from './marginFixtures';

function ComponentPreview({ fixture, fixtures, sectionRef, selectRef, onSelect }) {
  const id = useId();
  const preview = useRef(null);

  useEffect(() => mountMarginFixture(preview.current, fixture), [fixture]);

  return (
    <section className="margin-bottom-3" ref={sectionRef}>
      <label className="usa-label usx-label" htmlFor={id}>
        Component preview
      </label>
      <select
        className="usa-select usx-select"
        id={id}
        ref={selectRef}
        value={fixture.id}
        onChange={(event) => onSelect(event.target.value)}
      >
        {fixtures.map(({ id, label }) => (
          <option key={id} value={id}>
            {label}
          </option>
        ))}
      </select>
      <p>{fixture.issue ?? `Example from ${fixture.story}.`}</p>
      <div className="border-1px border-base-light padding-2 overflow-x-auto" ref={preview} />
    </section>
  );
}

function MarginReport({ fixtures, theme }) {
  const testHost = useRef(null);
  const previewSection = useRef(null);
  const previewSelect = useRef(null);
  const [selection, setSelection] = useState({ id: 'button', jumpToPreview: false });
  const [results, setResults] = useState([]);
  const fixture = fixtures.find(({ id }) => id === selection.id) ?? fixtures[0];

  useLayoutEffect(() => {
    if (!selection.jumpToPreview) return;

    previewSelect.current.focus({ preventScroll: true });
    previewSection.current.scrollIntoView({ block: 'start' });
  }, [selection]);

  useEffect(() => {
    const host = testHost.current;
    const view = host.ownerDocument.defaultView;
    let frame;
    function scheduleCheck() {
      view.cancelAnimationFrame(frame);
      frame = view.requestAnimationFrame(() => setResults(measureMargins(host, fixtures)));
    }

    scheduleCheck();
    view.addEventListener('resize', scheduleCheck);
    return () => {
      view.removeEventListener('resize', scheduleCheck);
      view.cancelAnimationFrame(frame);
    };
  }, [fixtures, theme]);

  const passed = results.filter(({ failures }) => failures.length === 0).length;

  return (
    <main className="grid-container">
      <div className="usa-prose">
        <h1>Margin utilities</h1>
        <p>
          The test applies margin utilities to the component element in each distinct wrapper
          structure. It checks two sizes on each side to catch defaults that match one value.
        </p>
        <ul>
          {margins.map(({ side, utility, rem }) => (
            <li key={side}>
              <code>{utility}</code> sets the {side} margin to {rem} rem.
            </li>
          ))}
        </ul>
      </div>
      <ComponentPreview
        fixture={fixture}
        fixtures={fixtures}
        sectionRef={previewSection}
        selectRef={previewSelect}
        onSelect={(id) => setSelection({ id, jumpToPreview: false })}
      />
      <div ref={testHost} hidden />

      <p role="status" data-margin-checked={results.length}>
        {results.length ? `${passed} of ${results.length} examples passed.` : 'Checking margins…'}
      </p>
      <div
        className="usa-table-container--scrollable"
        role="region"
        aria-label="Computed margin results"
        tabIndex={0}
      >
        <table className="usa-table usx-table width-full">
          <caption>Computed component margins</caption>
          <thead>
            <tr>
              <th scope="col">Component</th>
              {margins.map(({ side }) => (
                <th className="text-capitalize" key={side} scope="col">
                  {side}
                </th>
              ))}
              <th scope="col">Result</th>
            </tr>
          </thead>
          <tbody>
            {results.map(({ id, label, values, failures }) => (
              <tr key={id}>
                <th scope="row">
                  <button
                    type="button"
                    className="usa-button usa-button--unstyled usx-button"
                    aria-label={`Preview ${label}`}
                    onClick={() => setSelection({ id, jumpToPreview: true })}
                  >
                    {label}
                  </button>
                </th>
                {margins.map(({ side }, index) => (
                  <td key={side}>{values?.[index] ?? '—'}</td>
                ))}
                <td>
                  {failures.length ? (
                    <span data-margin-failure={label}>{failures.join('. ')}</span>
                  ) : (
                    'Pass'
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}

export default {
  title: 'Reports/Margin Utilities',
  parameters: { controls: { disable: true } },
  loaders: [async ({ args: { source } }) => ({ fixtures: await loadMarginFixtures(source) })],
  render: (_args, { loaded, globals }) => (
    <MarginReport fixtures={loaded.fixtures} theme={globals.theme} />
  ),
  play: async ({ canvasElement, loaded }) => {
    await waitFor(() => {
      if (!canvasElement.querySelector(`[data-margin-checked="${loaded.fixtures.length}"]`)) {
        throw new Error('Margin measurements are pending.');
      }
    });

    const failures = Array.from(
      canvasElement.querySelectorAll('[data-margin-failure]'),
      (cell) => `${cell.dataset.marginFailure} — ${cell.textContent}`
    );
    if (failures.length) throw new Error(failures.join('\n'));
  },
};

export const ReactComponents = { args: { source: 'react' } };
export const DjangoComponents = { args: { source: 'django' } };
