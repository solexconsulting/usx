# @solexllc/usx-theme

The [theme manifest](src/theme-manifest.js) defines semantic tokens, defaults and derivations. The [USX Sass entry](../usx/README.md#theming) determines whether component styles consume runtime variables.

## Theming

Load precompiled USWDS CSS first. Compile your overlay with Dart Sass's Node package importer. Choose one entry per build.

| Goal | Sass entry | Result |
| --- | --- | --- |
| Static styling | `@use 'pkg:@solexllc/usx';` | Unconfigured theme hooks are null. Sass omits those overrides, preserving USWDS and component defaults. |
| Runtime theming | `@use 'pkg:@solexllc/usx/themed';` | Generated hooks produce bare `var(--usx-*)` references. Load `@solexllc/usx-theme/theme.css` for root defaults. |

For a static override, configure [variables](src/_variables.scss) before loading component styles.

```scss
@use 'pkg:@solexllc/usx-theme/variables' with ($usx-color-primary: #b00020);
@use 'pkg:@solexllc/usx';
```

A single `-var` hook such as `$usx-color-primary-var` enables a custom property for that token. Supply its CSS value in the cascade. Breakpoints and `units()` remain compile-time settings. See [layout sizing](../usx-react/README.md#responsive-layout).

### Prebuilt themes

With the themed overlay, load root defaults and a [preset](src/presets.js). Use `themes/all.css` if the application needs every preset.

```js
import '@solexllc/usx-theme/theme.css';
import '@solexllc/usx-theme/themes/forest.css';
```

Set `data-usx-theme="forest"` on the document or a wrapper. To emit selected presets from Sass, keep the root defaults and replace the preset CSS import with a configured [themes module](src/_themes.scss).

```scss
@use 'pkg:@solexllc/usx/themed';
@use 'pkg:@solexllc/usx-theme/themes' with (
  $themes: (forest, carbon, gov-uk),
  $default: forest,
  $prefersdark: carbon,
);
```

`$default` applies without an attribute. `$prefersdark` follows the user's dark preference. Use a map to override a preset or add a custom theme.

```scss
@use 'pkg:@solexllc/usx-theme/themes' with (
  $themes: (
    forest: (),
    carbon: (color-primary: #ff7a00),
    acme: (
      color-scheme: light,
      color-primary: #b00020,
      color-primary-hover: #8a0018,
      accordion-radius: 0.5rem,
      link-text: var(--usx-color-primary),
    ),
  ),
  $default: acme,
);
```

Each configured theme declares the union of tokens used by the set, so nested themes reset overrides. `themes.$available` lists presets. `themes.theme($tokens, $selector)` emits an independent block.

### Configuration keys and variable names

| Manifest, JavaScript and Sass map key | Sass variable | CSS property |
| --- | --- | --- |
| `color-primary` | `$usx-color-primary` | `--usx-color-primary` |
| `accordion-radius` | `$usx-accordion-radius` | `--usx-accordion-radius` |
| `link-text` | `$usx-link-text` | `--usx-link-text` |

Configuration maps reject unknown or prefixed keys. Preserve the full CSS name inside `var()` values. Raw JSON primitives in `tokens.css` use `--usx-primitive-<group>-<name>`.

```js
import { resolveTheme } from '@solexllc/usx-theme/derive';

const theme = resolveTheme({
  'color-primary': '#b00020',
  'link-text': 'var(--usx-color-primary)',
});
```

Changing a CSS base color leaves its derived shades unchanged. Set hover, active and other shades explicitly or use **Workshop → Theme Playground** to derive them and export a Sass map, scoped CSS or root declarations.

## Component overrides

Look up exact defaults in `@solexllc/usx-theme/theme-manifest.json`. The following keys use the unprefixed configuration form.

| Component | Keys and behavior |
| --- | --- |
| Pagination | `pagination-button-radius` inherits `radius-button` until overridden. |
| Text entry | `input-bg`, `input-text` and `input-placeholder` control the field surface, value and placeholder. Combobox and TimePicker share these colors with their option lists. Disabled fields keep USWDS colors. |
| Tooltip | `tooltip-bg` controls the background and arrow. `tooltip-text` controls the label. They follow `surface-inverse` and `text-inverse`. |
| Footer | `footer-bg`, `footer-primary-bg`, `footer-secondary-bg` and `footer-sign-up-button-bg` control the shell, sections and sign-up action. The secondary section inherits `footer-bg` by default. |

### Border colors

| Key | Utility | Typical use |
| --- | --- | --- |
| `color-border` | `border-default` | Inputs and range controls |
| `color-border-muted` | `border-muted` | File targets, tiles, pagination and navigation rails |
| `color-border-subtle` | `border-subtle` | Cards and structural dividers |
| `color-border-inverse` | `border-inverse` | Opposite-polarity surfaces |

These utilities set color only. Combine with a border style and width, such as `class="border border-subtle"`. Set each role independently when migrating a single-color theme. Step indicators follow label colors. Process-list counter outlines use `process-list-counter-border`. Tables, collections and checkable outlines have separate hooks.

```css
:root {
  --usx-table-border: var(--usx-color-border);
  --usx-collection-border: var(--usx-color-border-subtle);
  --usx-checkable-border: var(--usx-color-border);
}
```

### Header and footer borders

Use a complete border value such as `1px solid var(--usx-color-border-subtle)` or `none`. Scope Header overrides to a common ancestor because extended navigation renders as a sibling.

| Key | Edge |
| --- | --- |
| `header-border-top`, `header-border-bottom` | Outer top and desktop bottom |
| `header-border-separator` | Between extended branding and desktop navigation |
| `header-border-bottom-mobile`, `header-nav-border-bottom-mobile` | Collapsed header and open drawer below 64em |
| `header-nav-item-border` | Mobile items and desktop secondary links |
| `footer-border-top`, `footer-border-bottom` | Outer edges |
| `footer-primary-section-border-top`, `footer-secondary-section-border-top` | Section boundaries. The outer top edge takes precedence for the first child. |
| `footer-primary-link-border-top`, `footer-nav-border-bottom` | Primary links below 30em and navigation below 30em or 40em for Big Footer |

When migrating older Footer themes, append `-top` to `footer-border`, `footer-primary-section-border` and `footer-secondary-section-border` and replace color-only values with complete borders.

## Build

Edit [semantic tokens](src/theme-manifest.js), [Sass hooks](src/_variables.scss), [presets](src/presets.js) or [derivation logic](src/derive.js) in `src/`. The [builder](build.js) also compiles raw JSON primitives into `tokens.css` and `tokens.js`.

Run `pnpm --filter @solexllc/usx-theme build` from the repository root to regenerate `dist/`, including the manifest, CSS, hooks and preset registry. Use `pnpm --filter @solexllc/usx-theme test` to rebuild and verify. After upgrading USWDS, run `pnpm --filter @solexllc/usx-theme generate:system-colors` and commit the regenerated `src/system-colors.generated.js`.
