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

const preview = {
  decorators: [withThemePreset],
  parameters: {
    options: {
      storySort: (a, b) => {
        const catalog = 'Visualizations/Catalog/';
        const aInCatalog = a.title.startsWith(catalog);
        const bInCatalog = b.title.startsWith(catalog);
        if (!aInCatalog || !bInCatalog) return Number(aInCatalog) - Number(bInCatalog);
        const families = [
          'Bars',
          'Lines',
          'Areas',
          'Dots and Lollipops',
          'Part to Whole',
          'Distributions',
          'Scatter and Bubble',
          'Heatmaps',
          'Maps',
          'Metrics',
        ];
        return (
          families.indexOf(a.title.slice(catalog.length)) -
          families.indexOf(b.title.slice(catalog.length))
        );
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
      theme: solexTheme,
      toc: {
        title: 'On this page',
      },
    }
  },
  // Declared so the manager tracks/persists the value written by the
  // "Filter by technology" tool (see .storybook/technologyToggle.jsx).
  // No `toolbar` — the addon renders its own control.
  globalTypes: {
    technology: {
      name: 'Technology',
      description: 'Which technology board to show',
      defaultValue: 'all',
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
