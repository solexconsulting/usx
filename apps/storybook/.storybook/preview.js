import React from 'react';
import '@solexllc/usx/js/start';
import "@uswds/uswds/css/uswds.min.css";
// Runtime theme values (:root custom properties) — required because the
// themed usx build emits bare var(--usx-*) with no fallback.
import "@solexllc/usx-theme/theme.css";
import '@solexllc/usx-theme/themes/all.css';
import './styles.scss';
import './controls-responsive.css';
import solexTheme from "./solexTheme";
import { resolveTheme, themeToCss } from '@solexllc/usx-theme/derive';
import { PRESETS } from '@solexllc/usx-theme/presets';

// Apply the toolbar preset until a ThemePicker selects data-usx-theme.
//
// The Playground has its own preset picker and emits only changed tokens.
// Skip the toolbar override there so its remaining tokens inherit the base
// theme, independent of the toolbar selection.
function ThemePreset({ Story, context }) {
  const theme = context.globals.theme;
  // A picker selection is local to the current story. A toolbar change or
  // story navigation restores the toolbar preset.
  React.useLayoutEffect(
    () => document.documentElement.removeAttribute('data-usx-theme'),
    [context.id, theme]
  );
  if (context.parameters.isolateThemePreset) {
    return React.createElement(Story);
  }
  const overrides = PRESETS[theme] || {};
  const css = themeToCss(resolveTheme(overrides), {
    changedOnly: true,
    selector: ':root:not([data-usx-theme])',
  });
  return React.createElement(
    React.Fragment,
    null,
    React.createElement('style', null, css),
    React.createElement(Story)
  );
}

function withThemePreset(Story, context) {
  return React.createElement(ThemePreset, { Story, context });
}

const ComponentDocs = React.lazy(() => import('./ComponentDocs.jsx'));

const preview = {
  decorators: [withThemePreset],
  parameters: {
    options: {
      storySort: {
        order: [
          'Start here', ['Overview', 'USX', 'USX React', 'USX Django', '*', 'Release Notes'],
          'Foundations', ['Getting Started', '*'],
          'Design guidance', ['Essentials', ['Overview', 'Principles', 'Choosing components', '*'], 'Page Anatomy', 'Research', ['Index', '*']],
          'Components', 'Patterns', 'Pages', 'Charts', ['Getting Started', '*'],
          'Behavior', ['JavaScript Enhancement', 'Controlled Form Inputs', 'Unenhanced'],
          'Workshop',
        ],
        method: 'alphabetical',
      },
    },
    actions: { argTypesRegex: '^on[A-Z].*' },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i
      }
    },
    docs: {
      page: () => React.createElement(React.Suspense, { fallback: null }, React.createElement(ComponentDocs)),
      theme: solexTheme,
      toc: {
        title: 'On this page',
      },
    }
  },
  // Declared so the manager tracks/persists the value written by the
  // "Render as" tool (see .storybook/technologyToggle.jsx).
  // No `toolbar` — the addon renders its own control.
  globalTypes: {
    technology: {
      name: 'Technology',
      description: 'Preferred component renderer',
      defaultValue: 'react',
    },
    theme: {
      name: 'Theme',
      description: 'Preset theme applied globally across all stories',
      defaultValue: 'Default',
      toolbar: {
        icon: 'paintbrush',
        items: Object.keys(PRESETS).map((name) => ({ value: name, title: name })),
        showName: true,
      },
    },
  },
};


export default preview;
