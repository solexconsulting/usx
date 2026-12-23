import React, { useEffect } from 'react';
import { addons, types, useStorybookApi, useStorybookState, useGlobals } from 'storybook/manager-api';
import { counterpart, renderer, sidebarFilter } from './navigation';

const ADDON_ID = 'usx/technology';

function Tool() {
  const api = useStorybookApi();
  const { storyId, internal_index: index } = useStorybookState();
  const [globals, updateGlobals] = useGlobals();
  const entries = index?.entries;
  const current = entries?.[storyId];
  // Deep links and browser history take precedence over a previous preference.
  const active = renderer(current) || (globals.technology === 'django' ? 'django' : 'react');

  useEffect(() => {
    if (!entries) return;
    api.experimental_setFilter(ADDON_ID, sidebarFilter(active, entries));
  }, [api, active, entries]);

  if (!renderer(current)) return null;
  return (
    <div role="group" aria-label="Render as" style={{ display: 'flex', gap: 2, marginLeft: 6 }}>
      {['React', 'Django'].map((label) => {
        const technology = label.toLowerCase();
        const selected = active === technology;
        const target = counterpart(entries, current, technology);
        return (
          <button
            key={technology}
            type="button"
            aria-pressed={selected}
            disabled={!target}
            title={target ? `Render as ${label}` : `No ${label} version of this example`}
            onClick={() => {
              if (selected || !target) return;
              updateGlobals({ technology });
              api.selectStory(target.id);
            }}
            style={{
              border: 0, borderRadius: 4, padding: '5px 9px', fontWeight: 600,
              cursor: target ? 'pointer' : 'default', opacity: target ? 1 : 0.5,
              color: selected ? 'white' : 'inherit', background: selected ? '#005ea2' : 'transparent',
            }}
          >{label}</button>
        );
      })}
    </div>
  );
}

addons.register(ADDON_ID, () => {
  addons.add(`${ADDON_ID}/tool`, {
    type: types.TOOL,
    title: 'Render as',
    match: ({ viewMode }) => viewMode === 'story' || viewMode === 'docs',
    render: () => <Tool />,
  });
});
