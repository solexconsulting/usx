# @solexllc/usx-react

Render USX components in a React application. Both the root export and the optional Chat entry support ESM and CommonJS.

```sh
pnpm add @solexllc/usx-react @solexllc/usx @uswds/uswds
```

```jsx
import { Button, Container } from '@solexllc/usx-react';

export function Actions() {
  return (
    <Container display="flex" gap="2" direction="column"
      responsive={{ tablet: { direction: 'row', wrap: 'wrap' } }}>
      <Button variant="primary">Save changes</Button>
      <Button variant="secondary">Cancel</Button>
    </Container>
  );
}
```

Load USWDS CSS and [USX styles](../usx/README.md) in that order. See [component state](../../docs/component-state.md) for controlled fields and [contracts](../usx-contracts/README.md) for prop definitions and export names.

## JavaScript enhancement

The host owns [browser behavior](../usx/README.md#javascript-enhancement). After React mounts or replaces markup, call the relevant module's `init(root)` where available. If a global bundle owns the listeners, avoid attaching them a second time. The [contract manifest](../usx-contracts/README.md#javascript-enhancements) lists direct imports in order.

## Accordion items

Pass a unique `id` to Accordion when items omit IDs. It derives each missing ID from that base and the index. Items take `title`, `children`, `defaultExpanded` and an optional `handleToggle` callback. Accordion supplies the heading level and heading/content classes.

For custom markup, render `AccordionItem` inside a `usa-accordion` container. Supply each item's `id` and initialize `@uswds/uswds/js/usa-accordion` on the container.

## Pagination parts

Arrange `PaginationNavigation`, `PaginationStepOptions` and `PaginationSummary` independently or use `Pagination`. See [paging events](../usx-components/src/pagination/README.md).

## Optional Chat

Import `Chat` and its parts from `@solexllc/usx-react/chat`. Include [Chat styles and behavior](../usx/README.md#optional-chat) and connect [host state and events](../usx-components/src/chat/README.md).

## Asset URLs and subpath deployment

Publish USWDS images and the [USX sprite](../usx/README.md#icons) under `img/` at your static root. Preserve the sibling `css/`, `fonts/` and `img/` directories for precompiled USWDS CSS unless your bundler rewrites those paths. Serve external SVG sprites from the application's origin.

Set `window.usxBaseUrl` before rendering to change the root from `/`. A nonempty `staticBaseUrl` prop takes priority. For server rendering, pass the same prop on the server and client to keep hydration consistent.

```jsx
import { Banner, Icon } from '@solexllc/usx-react';

<>
  <Banner flagSrc="flags/agency.png" staticBaseUrl="/assets/" />
  <Icon name="check" staticBaseUrl="/assets/" />
</>
```

These resolve to `/assets/flags/agency.png` and `/assets/img/sprite.svg#check`. Supply asset-relative filenames once, including responsive Image sources and Header or Footer branding. Absolute URLs and data URLs pass through. An empty override falls back to the global. Use `/` to select the root explicitly. Icon and Spinner also accept a full `staticUrlPrefix` to bypass resolution.

Changing the base leaves routing, CSS URLs, module imports and literal HTML untouched. Update static HTML paths directly. See [Django asset setup](../usx-django/README.md#styles-and-assets) for templates.

## Generic Container

`Container` defaults to a plain `div`. Use `as` for a semantic root and `ariaLabel` or `ariaLabelledby` for accessible names. Both renderers use the [explicit prop set](../usx-components/src/container/config.json). Use `className` for custom styles.

Layout values are string tokens. `responsive` overrides individual settings from `mobileLg` (30em), `tablet` (40em) or `desktop` (64em) upward. Fields inherit until explicitly reset, such as `gap: '0'` or `offset: 'none'`. Unsupported tokens are ignored. Breakpoints follow the precompiled USWDS grid.

| Task | Props |
| --- | --- |
| Arrange children | `display`, `direction`, `wrap`, `justify`, `align` and `gap`. Enable `flex` or `inline-flex` for flex layout. |
| Position a child | `alignSelf` and `flex` inside flex layouts, `float` in normal flow. |
| Build a grid | Nest a `gridRow` inside `gridContainer`. Put `column` and `offset` on its direct children. Use `gutters` on rows to avoid adding gaps to percentage widths. |

```jsx
<Container gridContainer="default">
  <Container gridRow gutters="2">
    <Container column="12" responsive={{ tablet: { column: '4' } }}>Sidebar</Container>
    <Container column="12" responsive={{ tablet: { column: '8' } }}>Main</Container>
  </Container>
</Container>
```

Keep source order meaningful for keyboard and screen-reader users even if a flex direction reverses the visual order.

## Responsive Layout

[Layout](../usx-components/src/layout/_layout.scss) supplies outer padding. Avoid wrapping it in another padded grid container unless you want nested gutters. CSS measures the container's available width after padding. Supplied sidebars appear together when the main column and all sidebar tracks fit. Provide essential sidebar actions elsewhere on narrow screens.

| Sass setting | Default | Use |
| --- | --- | --- |
| `$usx-layout-max-width` | `64rem` | Normal content cap including gutters |
| `$usx-layout-expanded-max-width` | `100rem` | Expanded cap |
| `$usx-layout-sidebar-width` | `16rem` | Each sidebar including its inner gap |
| `$usx-layout-content-min-width` | `32rem` | Minimum unpadded main column |
| `$usx-layout-breakpoint` | `1024px` | USX desktop transitions and outer gutters |

With these defaults, one sidebar needs `48rem` of available width and two need `64rem`. Expansion preserves the sidebar threshold. The enhanced expansion button appears when expansion gains more than one pixel.

[Themed styles](../usx-theme/README.md) use `--usx-layout-gutter-mobile` below the desktop breakpoint and `--usx-layout-gutter` above it. The desktop gutter also sets the sidebar gap. Match the lengths in `layout.sizing()` when changing gutters because container-query thresholds are compiled.

USX breakpoints leave USWDS utilities and Header's 64em navigation transition unchanged. For new Sass, use `layout-container` or `layout-gutters`, `at-media('desktop')` for USX transitions and `at-media('uswds-header')` for vendor navigation.
