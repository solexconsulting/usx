# @solexllc/usx

## 2.1.1

### Patch Changes

- [`b4ef35d`](https://github.com/solexconsulting/usx/commit/b4ef35d00a89f18d708a8f614bc16f22c27045fd) Thanks [@olsonap](https://github.com/olsonap)! - Place Toggle below its label and hint while fitting the list to its options by default. Apply width utilities to the list with `className` and to an individual option with `options[].className`.

## 2.1.0

### Minor Changes

- [`435dab0`](https://github.com/solexconsulting/usx/commit/435dab02cacb87cd7bb8eeee2967d77ae488917a) Thanks [@olsonap](https://github.com/olsonap)! - ### Breaking changes
  - In React, `checked` controls Checkbox and Switch, including checkboxes rendered by CheckboxGroup. `value` controls RadioButtons. Use `defaultChecked` or `defaultValue` for editable fields that manage their own state. Checkbox forwards additional native input props to the checkbox itself.
  - Rename Accordion item `expanded` to `defaultExpanded` and RadioButtons `options[].checked` to `options[].defaultChecked`.
  - In Django DataTable, replace `expandedRows` with `rowDetails.expand`.

  ### Other changes
  - DataTable reconciles `groupBy.expand` and `rowDetails.expand` on mounted tables.
  - ChatComposer accepts `defaultValue` alongside `value`. Swap exposes `inputChecked` and `inputDefaultChecked` in React and Django.
  - Combobox renders its initial selection in the native select. The contracts describe how value and default props seed the enhanced pickers. Django MemorableDate renders the required month placeholder with the same attributes as React.

## 2.0.0

### Major Changes

- [`0f4b709`](https://github.com/solexconsulting/usx/commit/0f4b709ade18935f7f81dbca98831390905e18c8) Thanks [@olsonap](https://github.com/olsonap)! - Listen for the cancelable `usx:pagination:page-change` event on standalone Pagination and DataTable. It replaces the React callback props and the previous DataTable paging event. URL navigation is still available.

  Set `currentPage`, `pageSize`, and `totalItems` on Pagination. Both renderers calculate the page links and summary range from those props. Pass an `itemLabel` object with `singular` and `plural` nouns for a custom summary. The page size selector hides automatically for small result sets.

### Minor Changes

- [`9f30997`](https://github.com/solexconsulting/usx/commit/9f30997e389459217962a65bf72f03eacf859eae) Thanks [@olsonap](https://github.com/olsonap)! - Add self-refreshing host-driven DataTable markup and enhancement, including cross-page selection, host-authoritative sorting, debounced search, controlled query updates, customizable labels and empty states, and a toolbar slot. Fix host mode sorting and selection synchronization, and make `off()` restore enhancer changes.

## 1.3.0

### Minor Changes

- [`3ae5afa`](https://github.com/solexconsulting/usx/commit/3ae5afab524c62e0638c0fcbf3f288d10b0e430a) Thanks [@olsonap](https://github.com/olsonap)! - Let DataTable hosts handle search and page changes while rendering server-provided rows.

- [`2d9d851`](https://github.com/solexconsulting/usx/commit/2d9d8517d8566b855e69e5ca350547a160fa0ab4) Thanks [@olsonap](https://github.com/olsonap)! - Let Page and Section render responsive ButtonGroup actions beside their headings with configurable vertical alignment.

## 1.2.0

### Minor Changes

- [`a3d0ec4`](https://github.com/solexconsulting/usx/commit/a3d0ec420ee0e9bbbdf1ab4f3343f843a127f149) Thanks [@olsonap](https://github.com/olsonap)! - Allow Popover entries in ButtonGroup and style button summaries to fit grouped and segmented layouts.

- [`dc75d5c`](https://github.com/solexconsulting/usx/commit/dc75d5c6c20e1714ab121c2a4b3e2c3ea2523b99) Thanks [@olsonap](https://github.com/olsonap)! - Add progressively enhanced in-page Tabs with matching React and Django markup.

## 1.1.0

### Minor Changes

- [`11895a1`](https://github.com/solexconsulting/usx/commit/11895a1cbf203672182fcdf9769959f957376001) Thanks [@olsonap](https://github.com/olsonap)! - Add an opt-in `sticky` prop to SiteAlert so it remains at the top of its scroll container.

## 1.0.1

### Patch Changes

- [`4836e6d`](https://github.com/solexconsulting/usx/commit/4836e6de5d61742723cf285e879200c20666f06d) Thanks [@olsonap](https://github.com/olsonap)! - Use `children` for selected component body content in place of duplicate `content`, `text`, `label`, and `value` props. Chat message bodies now use `children` and `formatText`; Drawer uses `trigger` for opener content. Add `textAs` to Alert and Details, `alertTextAs` to SiteAlert, and `descriptionAs` to Modal so hosts can choose a paragraph or div with the correct class or description ID. Update composed examples and renderer contracts to match.

## 1.0.0

### Major Changes

- [`be053b2`](https://github.com/solexconsulting/usx/commit/be053b2204d15dc91a3488fbd44c032f04a57ee9) Thanks [@olsonap](https://github.com/olsonap)! - Use `data-usx-theme` for named theme CSS and make ThemePicker's JavaScript apply every variant's selected value to the document. React and Django render matching selection markup; the React `onChange` prop is removed. Replace the ghost-select variant with an aligned Popover and use the Swap button mode for the two-theme variant. Hide every variant until JavaScript enhancement and remove the inactive fallback select.

### Minor Changes

- [`1dc6927`](https://github.com/solexconsulting/usx/commit/1dc6927a1807b02d52ec5b1ae0922a6c60b695d2) Thanks [@olsonap](https://github.com/olsonap)! - Add tight padding to Button, with regular, big, and icon-only examples. Use it for compact actions in Modal, Popover, and Chat, and add a story for Popover's close icon.

- [`46cacb5`](https://github.com/solexconsulting/usx/commit/46cacb5da2fe528c7fe8363193f8d89c46072652) Thanks [@olsonap](https://github.com/olsonap)! - Add a Swap button mode that switches text or icons on click and exposes the native button click event. React and Django render the same accessible toggle button markup, and USX JavaScript enhances its pressed state.

- [`41e5224`](https://github.com/solexconsulting/usx/commit/41e5224719f6e9a6cb07a4aff58aa2d29e64831b) Thanks [@olsonap](https://github.com/olsonap)! - Add shared background, text, and placeholder theme tokens for text-entry fields, selects, and the visible inputs and option lists of composite form controls. Their defaults follow the surface and text roles; prebuilt and random dark themes use the deeper surface for field backgrounds. The Theme Playground groups them under Input. ComboBox and TimePicker icons follow the input text color. The exact USWDS Select icon contrasts with its field surface through CSS.

### Patch Changes

- [`33df42c`](https://github.com/solexconsulting/usx/commit/33df42c05b2e5c970a4496e1dca0a5f7a3a72c4c) Thanks [@olsonap](https://github.com/olsonap)! - Center card images when a height limit makes them narrower than the card media area.

- [`42ca44c`](https://github.com/solexconsulting/usx/commit/42ca44c47adc0b5a129b2c5ed9f1876a1d93c6e0) Thanks [@olsonap](https://github.com/olsonap)! - Hide pagination navigation when a bounded result has at most one page. Keep the item summary and page-size selector visible, including for zero results.
- Updated dependencies [[`41e5224`](https://github.com/solexconsulting/usx/commit/41e5224719f6e9a6cb07a4aff58aa2d29e64831b), [`be053b2`](https://github.com/solexconsulting/usx/commit/be053b2204d15dc91a3488fbd44c032f04a57ee9)]:
  - @solexllc/usx-theme@1.0.0

## 0.14.0

### Minor Changes

- [`b1831b7`](https://github.com/solexconsulting/usx/commit/b1831b74bacd3692f74e81f17161626d073632b4) Thanks [@olsonap](https://github.com/olsonap)! - Add `statusRingColor` and `statusLabel` Avatar props. Rings use the existing `border-05` and `border-{color}` utilities; labels are included in accessible names and can be shown through Avatar's Tooltip props. Update Chat presence, documentation, examples, and snapshots to use the new props.

- [`5053631`](https://github.com/solexconsulting/usx/commit/5053631a1f21154f50185ec076b018321a09f8d3) Thanks [@olsonap](https://github.com/olsonap)! - Add Chat and its composable React and Django parts, including directories, threads,
  message actions, attachments, and a composer with optional formatting and emoji.
  Renderers provide markup; shared enhancement handles interactions, while hosts own
  conversation state, sending, permissions, and persistence. Include component stories,
  HTML snapshot play tests, and renderer parity fixtures.

  Chat is opt-in: import `@solexllc/usx-react/chat`, include `pkg:@solexllc/usx/chat`
  (or `/chat/themed`) styles, and initialize `@solexllc/usx/js/chat` alongside Popover.
  Core imports and automatic startup exclude Chat. Hosts control the launcher through
  `summaryProps` and their own layout.

- [`b43c124`](https://github.com/solexconsulting/usx/commit/b43c124a4360ef1ee1a248e6069c8db010a0ed39) Thanks [@olsonap](https://github.com/olsonap)! - Add linked Tags with outlined styling, theme-aware link colors, and original label casing. Keep action and download semantics on Button; Link always renders an anchor, and Avatar renders a link only when given an href. Popover menu rows use onClick, href, or neither to select button, link, or text markup. Update React and Django stories and HTML snapshots.

- [`7d6500b`](https://github.com/solexconsulting/usx/commit/7d6500b0319dd1e3516ce33f76e96623e516c417) Thanks [@olsonap](https://github.com/olsonap)! - Add a `slim` FileList option that reduces row padding, text size, and Delete button size, and places file type and size inline after the name. It preserves the list width and element structure.

### Patch Changes

- [`668d9b7`](https://github.com/solexconsulting/usx/commit/668d9b7aa4c7c447db36dc896fbbf54094e21d97) Thanks [@olsonap](https://github.com/olsonap)! - Preserve Carousel's inset track focus outline when shared focus styles apply.
  Keep the carousel focus-color theme override and verify the color and offset in
  both HTML snapshot stories.

- [`09bc0f0`](https://github.com/solexconsulting/usx/commit/09bc0f0845300746a046e78628fa577a6b26e5d8) Thanks [@olsonap](https://github.com/olsonap)! - Move CopyToClipboard behavior into shared USX enhancement for React, Django, and
  HTML. Initialize `@solexllc/usx/js/copy-to-clipboard` or use `@solexllc/usx/js/start`.
  Keep Code's copy buttons and stories connected to the same enhancement.

  Support network HTTP previews using the browser's copy command when the Clipboard
  API is unavailable. Show copied feedback only after success, including keyboard
  activation, and emit `usx:copy-error` when copying fails.

- [`d2078e5`](https://github.com/solexconsulting/usx/commit/d2078e55403a507c1bf949a7a6841831b63abbd9) Thanks [@olsonap](https://github.com/olsonap)! - Give Popover header actions consistent spacing and hover styling. Keep the React
  renderer markup-only by using the shared Popover enhancement for closing and
  focus restoration. Update both renderer snapshots and HTML play assertions.

- [`71bc181`](https://github.com/solexconsulting/usx/commit/71bc18166a2c9078d6ddda79b1da2e38c05d8c12) Thanks [@olsonap](https://github.com/olsonap)! - Align React and Django form values, default props, asset paths, and Hero style markup.
  Describe Input defaultValue and ProcessList items in their contracts. Search no longer
  embeds JavaScript in Django output; attach a host submit listener for custom submission.

  Persist direct renderer parity results in the Snapshot report, covering every
  contract example and regression fixtures with failure details and freshness tracking.

## 0.13.0

### Minor Changes

- [#27](https://github.com/solexconsulting/usx/pull/27) [`7cd7778`](https://github.com/solexconsulting/usx/commit/7cd7778b8a136db87b7ffbd891207928d6394e14) Thanks [@olsonap](https://github.com/olsonap)! - Add `color_palette`, `sun`, and `moon` USX sprite icons and use them in ThemePicker. Include alternate search terms in the icon catalog metadata.

- [`b54a5e7`](https://github.com/solexconsulting/usx/commit/b54a5e70366a8202a82eae3d7e0a06ec0f475dce) Thanks [@olsonap](https://github.com/olsonap)! - Add optional figure captions to List and IconList across React, Django, and HTML stories.

- [`b54a5e7`](https://github.com/solexconsulting/usx/commit/b54a5e70366a8202a82eae3d7e0a06ec0f475dce) Thanks [@olsonap](https://github.com/olsonap)! - Add optional subtitle, description, and tag group fields to Page across React, Django, and HTML stories.

- [#27](https://github.com/solexconsulting/usx/pull/27) [`7cd7778`](https://github.com/solexconsulting/usx/commit/7cd7778b8a136db87b7ffbd891207928d6394e14) Thanks [@olsonap](https://github.com/olsonap)! - Add two-theme Swap and native ghost-select presentations for ThemePicker across React, Django, and static HTML.

### Patch Changes

- [#27](https://github.com/solexconsulting/usx/pull/27) [`7cd7778`](https://github.com/solexconsulting/usx/commit/7cd7778b8a136db87b7ffbd891207928d6394e14) Thanks [@olsonap](https://github.com/olsonap)! - Stop overriding USWDS's generic focus outline for `tabindex` targets.
- Updated dependencies [[`9cc3999`](https://github.com/solexconsulting/usx/commit/9cc399994a261c8b2d0de32787ed2d37840ad7bc)]:
  - @solexllc/usx-theme@0.11.2

## 0.12.0

### Minor Changes

- [#25](https://github.com/solexconsulting/usx/pull/25) [`8ac6a60`](https://github.com/solexconsulting/usx/commit/8ac6a6085e213b7d1f041309d2748db95acaeaef) Thanks [@olsonap](https://github.com/olsonap)! - Add consistent enhancement markers and no-JavaScript fallbacks for USX components. Expose enhancement-target attributes in React components and component contracts, and document the fallback states in Storybook.

### Patch Changes

- [`93ab033`](https://github.com/solexconsulting/usx/commit/93ab03347ec9c573b477f9748e170ada03f154d0) Thanks [@olsonap](https://github.com/olsonap)! - Use mobile theme colors for nested drawer links and footer text for sign-up labels and section content. Make NASA footer headings and links readable on its black background.
- Updated dependencies [[`93ab033`](https://github.com/solexconsulting/usx/commit/93ab03347ec9c573b477f9748e170ada03f154d0)]:
  - @solexllc/usx-theme@0.11.1

## 0.11.0

### Minor Changes

- [#23](https://github.com/solexconsulting/usx/pull/23) [`e42b668`](https://github.com/solexconsulting/usx/commit/e42b668b2febe657c81e172a0706283396394249) Thanks [@olsonap](https://github.com/olsonap)! - Split the former advanced Table API into a themeable USWDS Table and a new USX DataTable. DataTable adds grouped and spanning cells, multilevel headers, sorting, search, selection, pagination, row details, and responsive layouts. Update the Django templates, static initializer, theme tokens, component contracts, stories, snapshots, and play coverage. Existing advanced Table usages should migrate to DataTable.

  DataTable React now renders markup and initial state only. The shared USX JavaScript initializer owns interaction for React, Django, and static HTML. Replace React interaction callbacks with `usx:data-table:*` event listeners; use `sortValue(row)` for custom sortable values.

  Grouped tables can set `groupBy.headers` independently from their group-row cells and `groupBy.rowClassName` for a uniform group color. Rows, columns, and cells accept USX `bg-*` and `text-*` classes, with cell colors taking precedence over column colors.

  The USWDS Table accepts `scrollHeight` to give its existing scroll container a fixed height, including for sticky headers.

  React and Django DataTable now emit matching complete HTML before JavaScript runs. The shared `data-table.mjs` initializer applies the initial sort and later interactions to either renderer. The Django package keeps table layout planning in a Python runtime module and packages templates through the normal generator without template-specific setup checks.

  Organize the React and Django DataTable stories into Sorting, Grouping, Responsive, Selection, and Footers folders. Add footer examples for published values, totals, summary statistics, and record counts.

### Patch Changes

- Updated dependencies [[`e42b668`](https://github.com/solexconsulting/usx/commit/e42b668b2febe657c81e172a0706283396394249)]:
  - @solexllc/usx-theme@0.11.0

## 0.10.0

### Minor Changes

- [#21](https://github.com/solexconsulting/usx/pull/21) [`b1befdd`](https://github.com/solexconsulting/usx/commit/b1befddfdc1d8f5d0c3c4b2bb6ef12691d4af1bf) Thanks [@olsonap](https://github.com/olsonap)! - Add a themeable Drawer built on a native modal dialog, with four viewport edges, three sizes, semantic content, and React, HTML, and Django examples.

- [#21](https://github.com/solexconsulting/usx/pull/21) [`b1befdd`](https://github.com/solexconsulting/usx/commit/b1befddfdc1d8f5d0c3c4b2bb6ef12691d4af1bf) Thanks [@olsonap](https://github.com/olsonap)! - Add an experimental positioned Popover built on native `details` and `summary`, with themed panels and CSS placement on four sides and three alignments.

  Authors own the summary and content appearance. Popover adds no summary classes or styles and has no navigation-specific CSS. Use existing USWDS/USX components and utilities for panel contents.

  Use `popover.on/off` for outside dismissal, Escape with focus return, and nested Popover cleanup. Native `name` groups control exclusive opening. A composition story pairs Popover with Tree on small screens and a list with nested Popovers on larger screens. Include React, Django, and HTML stories for evaluation; do not use in production yet.

- [#21](https://github.com/solexconsulting/usx/pull/21) [`b1befdd`](https://github.com/solexconsulting/usx/commit/b1befddfdc1d8f5d0c3c4b2bb6ef12691d4af1bf) Thanks [@olsonap](https://github.com/olsonap)! - Add a semantic Tree driven by recursive `items` data. Each item sets an explicit `type`: `link` uses Link, `details` uses Details with `summaryProps` and either nested `items` or paragraph `text`, and `text` renders a plain label. Nested branches need no authored list markup or JavaScript.

  Add default and padded variants. The default preserves Details styling without a variant class; padded adds row spacing, alignment, and hover surfaces for links and summaries.

- [#21](https://github.com/solexconsulting/usx/pull/21) [`b729455`](https://github.com/solexconsulting/usx/commit/b72945508a5ae10e38f9f6ad5ea3b69950a0f52c) Thanks [@olsonap](https://github.com/olsonap)! - Add `fileInput.on(root)` for managed file lists in server-rendered markup. The handler adds and deletes individual files and emits `usx:files-change` with current browser files. React keeps its existing state handler. Django File Input now renders managed and preloaded lists inside the form group.

- [#21](https://github.com/solexconsulting/usx/pull/21) [`b1befdd`](https://github.com/solexconsulting/usx/commit/b1befddfdc1d8f5d0c3c4b2bb6ef12691d4af1bf) Thanks [@olsonap](https://github.com/olsonap)! - Require summary-related options on Details and Popover to be passed through `summaryProps`, which is forwarded to the shared Summary component. Migrate existing story arguments to the grouped API.

- [#21](https://github.com/solexconsulting/usx/pull/21) [`b729455`](https://github.com/solexconsulting/usx/commit/b72945508a5ae10e38f9f6ad5ea3b69950a0f52c) Thanks [@olsonap](https://github.com/olsonap)! - Add `@solexllc/usx/js/layout` (also started by `@solexllc/usx/js/start`), which toggles the Layout expand button in static markup through a `data-usx-layout-toggle` attribute. The Django Layout template no longer emits an inline `onclick` and ignores `onToggleExpanded`; call `layout.on(root)` or import `@solexllc/usx/js/start`. React Layout keeps handling its own click.

- [#21](https://github.com/solexconsulting/usx/pull/21) [`b729455`](https://github.com/solexconsulting/usx/commit/b72945508a5ae10e38f9f6ad5ea3b69950a0f52c) Thanks [@olsonap](https://github.com/olsonap)! - Add `panelShape` to Popover. The default rounded panel keeps its existing radius and extra vertical padding; the square panel uses equal outer padding and no radius. Nested `menuItems` flyouts inherit the shape. Replace the Navigation story with explicit rounded, square, and square menu examples.

- [#21](https://github.com/solexconsulting/usx/pull/21) [`b729455`](https://github.com/solexconsulting/usx/commit/b72945508a5ae10e38f9f6ad5ea3b69950a0f52c) Thanks [@olsonap](https://github.com/olsonap)! - Redesign the Drawer to follow the USWDS mobile navigation: square edges by default, an icon close button styled like `usa-nav__close` (first in DOM order, named by `closeLabel`), a compact size as wide as `usa-nav`, and the same 1rem padding and 0.3s slide-in. Add `rounded` to round the edge facing the page and `actionRequired` to omit the close button and ignore Escape and outside clicks. Replace the text close button. The heading receives initial focus by default; with `focusHeading` off, mark a control in the content with `autofocus`.

  Remove the modeless `modal={false}` option because it relied on the browser Popover API. Drawer panels are modal dialogs. A packaged enhancement supports their native open and close commands in browsers that support `<dialog>` but not invoker commands.

  The packaged enhancement also closes ordinary drawers when the backdrop is clicked; `actionRequired` drawers remain open.

- [#21](https://github.com/solexconsulting/usx/pull/21) [`b729455`](https://github.com/solexconsulting/usx/commit/b72945508a5ae10e38f9f6ad5ea3b69950a0f52c) Thanks [@olsonap](https://github.com/olsonap)! - Standardize element props: `as` chooses a component root and `headingAs` chooses a child heading. Rename `element` to `as` on Callout and Container, `tag` to `as` on Card, `containerElement` to `as` on Prose, `headingLevel` to `headingAs` on Accordion, Hero, Popover, and Section, `headingTag` to `headingAs` on StepIndicator and ProcessList items, and `titleHeadingLevel` to `titleAs` on InPageNav. Page gains a contract-level `as` prop (`main`, `div`, `section`, or `article`; default `main`), so Django pages can render the same root element as React. Card `as` accepts `div`, `li`, or `article`. Update story arguments and templates to the new names.

- [`5adbd68`](https://github.com/solexconsulting/usx/commit/5adbd68dfff848d344f0feb710f7996e29296cd1) Thanks [@olsonap](https://github.com/olsonap)! - Add the optional packaged Theme Picker initializer for opening and closing rendered markup. React and Django now render the same accessible trigger and panel without component-level click handlers or inline scripts. Applications still own theme selection and persistence.

### Patch Changes

- [#21](https://github.com/solexconsulting/usx/pull/21) [`b729455`](https://github.com/solexconsulting/usx/commit/b72945508a5ae10e38f9f6ad5ea3b69950a0f52c) Thanks [@olsonap](https://github.com/olsonap)! - Keep the requested Carousel slide active during smooth scrolling, including rapid direction changes. Manual track gestures still take control of the selected slide.

- Add an underline color utility for Details and Summary and use it for their `underlineColor` prop.

## 0.9.0

### Minor Changes

- [`e3ff428`](https://github.com/solexconsulting/usx/commit/e3ff428873c9cadf2ad43a71b13434c618406fd4) Thanks [@olsonap](https://github.com/olsonap)! - Build an accessible Carousel with a packaged USWDS-style JavaScript initializer. React and Django render scrollable slide markup, while initialization adds navigation controls and selected-slide state and skips elements marked `data-enhanced`. Native scroll snapping supports touch dragging; arrow and dot controls animate between slides, respect reduced-motion preferences, and keep slide status in sync with scrolling and keyboard navigation.

  Improve Card, Carousel, and Image composition: Card supports `containerClassName`, image carousels fill card media space at a stable aspect ratio, and captioned Images retain their links and screen-reader captions. Update the Card and Carousel contracts for their revised props, and expand standalone HTML examples across components to cover the React variants.

  Default Carousel dot colors to the primary, primary-dark, and primary-darker tokens, with a focus-color fallback.

- [`c219836`](https://github.com/solexconsulting/usx/commit/c2198366e15314a0fa1083b5a8393c959ab13931) Thanks [@olsonap](https://github.com/olsonap)! - Add ErrorPage and Details components with matching React and Django contracts and HTML story snapshots.
  - Details uses native details/summary elements for plain text or composed content. It supports initial open state, marker and border colors, summary and content classes, and independent border and underline switches that also work in nested disclosures.
  - ErrorPage composes USX Page, Prose, ButtonGroup, Button, Link, Image, and Details for recovery actions, support channels, public error metadata, optional diagnostics, and opt-in HTTP Cats illustrations. ErrorPage does not set a tabindex on Page.
  - Page supports shared heading IDs, root labeling, and optional programmatic focus props in React and Django.
  - Callout supports paragraph roots alongside div, section, and aside. Remove its blockquote root and cite prop; use Quote for quotations.
  - Code supports contentClassName for styling its content independently.
  - Add marker color utilities and the ink border color utility used by Details.

### Patch Changes

- Updated dependencies [[`e3ff428`](https://github.com/solexconsulting/usx/commit/e3ff428873c9cadf2ad43a71b13434c618406fd4), [`369d0b5`](https://github.com/solexconsulting/usx/commit/369d0b56799744f4e1a90985ebce5c661d3a8297), [`c219836`](https://github.com/solexconsulting/usx/commit/c2198366e15314a0fa1083b5a8393c959ab13931)]:
  - @solexllc/usx-theme@0.10.0

## 0.8.0

### Minor Changes

- [`c4d1a17`](https://github.com/solexconsulting/usx/commit/c4d1a170a0fa9b124edd3f9df27cf888e719de8a) Thanks [@olsonap](https://github.com/olsonap)! - Add subtle, muted, and inverse border color tokens alongside the strong default border role, with matching Sass variables and `.border-default`, `.border-subtle`, `.border-muted`, and `.border-inverse` utilities. Consolidate neutral component borders under these roles, including previously unthemed combo-box dividers. Preserve form validation, selection, and disabled borders when applying the neutral scale.

  Keep table rules, collection separators, and checkbox/radio outlines ink-colored and independent of the border scale. Their Sass overrides default to null without hooks; runtime tokens default to currentColor and can explicitly reference a border role.

  Keep step-indicator segment bars and counter outlines aligned with their label colors, including the pending state's muted text color, independently of the border scale.

  Process-list counter outlines inherit text-ink by default and retain an independent override. Expose the process list's heading, connecting line, counter text, counter outline, and counter background/ring in a dedicated Theme Playground component-color group.

  Improve Theme Playground color controls to preview inherited CSS variable values without replacing their references, and support switching between currentColor and custom colors. Add a dedicated Collection color group alongside the Process List controls.

  Refine primary palette tints in the Sunset, Aurora, Borealis, Carbon, and GOV.UK presets. Customize Carbon's box, button, field, and selector radii, with component overrides for accordions, alerts, tags, and checkbox/radio tiles.

  The default border color changes to `#565c65`; muted defaults to `#a9aeb1`, subtle to `#dfe1e2`, and inverse to `#ffffff`. Dark themes define a matching scale. Existing themes that set only `--usx-color-border` should also configure `--usx-color-border-muted` and `--usx-color-border-subtle` to customize all three border strengths. Explicitly configure the table, collection, and checkable border hooks to include them in that scale. Component-specific overrides retain precedence; inverse has no default component assignments.

### Patch Changes

- [`094cce6`](https://github.com/solexconsulting/usx/commit/094cce657ebe52877301e42df4a9f65d610df0cb) Thanks [@olsonap](https://github.com/olsonap)! - Make pagination page buttons inherit `radius-button` through the new `usx-pagination-button-radius` token. Expose the independent override under Advanced radius in the Theme Playground, with matching Sass configuration and CSS custom property support.

- [`094cce6`](https://github.com/solexconsulting/usx/commit/094cce657ebe52877301e42df4a9f65d610df0cb) Thanks [@olsonap](https://github.com/olsonap)! - Add a configurable `surface-inverse` role that defaults to `text-ink` and powers inverse surface utilities. Tooltips now inherit their background and arrow color from `surface-inverse` and their text color from `text-inverse`, while retaining independent component overrides. Preserve this inheritance across presets and randomized Playground themes, and expose the inverse surface in the Playground.
- Updated dependencies [[`094cce6`](https://github.com/solexconsulting/usx/commit/094cce657ebe52877301e42df4a9f65d610df0cb), [`094cce6`](https://github.com/solexconsulting/usx/commit/094cce657ebe52877301e42df4a9f65d610df0cb), [`094cce6`](https://github.com/solexconsulting/usx/commit/094cce657ebe52877301e42df4a9f65d610df0cb), [`c4d1a17`](https://github.com/solexconsulting/usx/commit/c4d1a170a0fa9b124edd3f9df27cf888e719de8a)]:
  - @solexllc/usx-theme@0.9.0

## 0.7.0

### Minor Changes

- [`ef3a85c`](https://github.com/solexconsulting/usx/commit/ef3a85cd7cd34f31bf5582b5e78a45fad66a331c) Thanks [@olsonap](https://github.com/olsonap)! - Align border color utilities with USWDS and clarify border width utility names. Update React and Django callouts, examples, and utility documentation, including grid layouts for radius demonstrations.

  Migration:
  - Replace `.usx-border-{color}` with `.border-{color}`.
  - Replace `.usx-border-{size}` with `.usx-border-width-{size}`.
  - Rename Sass maps: `$colors` to `$usx-colors`, `$text-colors` to `$usx-text-colors`, `$surface-colors` to `$usx-surface-colors`, `$border-radius` to `$usx-border-radiuses`, and `$border-width` to `$usx-border-widths`.

- [`4a123a8`](https://github.com/solexconsulting/usx/commit/4a123a8376b3764847fc97f24f2cfbec6020cd7f) Thanks [@olsonap](https://github.com/olsonap)! - Add an unstyled Container with optional responsive flex, display, spacing, float, and USWDS grid controls. Include React and Django rendering, CMS metadata, and Storybook examples.

  Use one shared prop contract with template-only Django rendering and no Container-specific Python helper.

### Patch Changes

- Updated dependencies [[`ef3a85c`](https://github.com/solexconsulting/usx/commit/ef3a85cd7cd34f31bf5582b5e78a45fad66a331c)]:
  - @solexllc/usx-theme@0.8.0

## 0.6.0

### Minor Changes

- [`90c0553`](https://github.com/solexconsulting/usx/commit/90c0553b944f3b0333836b9e463fddb2381113b9) Thanks [@olsonap](https://github.com/olsonap)! - Replace Block with Callout and a separate Quote composite. Migrate Block's color prop to strokeColor and its callout variant to orientation="vertical"; horizontal is the default. Callout supports independent backgroundColor and textColor utilities, children-over-content precedence, and an element override.

  Quote renders a Callout containing a figure, blockquote, and attribution/source figcaption. The horizontal quote icon sits above the left border; vertical quotes wrap the text in ❝❞. Both the quotation and its attribution stay inside the Callout. Pass Callout and Attribution options through calloutProps and attributionProps, and apply quotation-only classes through blockquoteClassName. sourceLinkProps passes Link props to the sourceTitle link and supplies the blockquote cite URL; sourceTitle renders in an unlinked cite when no link props are supplied.

  Rename usx-block CSS classes and Sass tokens to usx-callout; the old callout background token becomes usx-callout-background. Update stories, examples, generated contracts, exports, and Django rendering.

- [`90c0553`](https://github.com/solexconsulting/usx/commit/90c0553b944f3b0333836b9e463fddb2381113b9) Thanks [@olsonap](https://github.com/olsonap)! - Remove Page and Section background/text overrides so these layout components inherit their surrounding surface and text colors. Remove the corresponding usx-page-_ and usx-section-_ theme tokens.

- [`90c0553`](https://github.com/solexconsulting/usx/commit/90c0553b944f3b0333836b9e463fddb2381113b9) Thanks [@olsonap](https://github.com/olsonap)! - Rebuild Toggle as a native radio group on the usx-toggle list, with keyboard focus, touch-sized button labels, disabled states, and accessible names for icon choices. Use stable generated React IDs and caller-provided Django group IDs. Fix controlled/default value precedence and preserve numeric values, including zero. Add ariaLabel, required, and React onChange metadata. Update stories with a controlled example and keyboard checks, and remove rendered Django whitespace that shifted the buttons.

  Toggle labels use usa-button/usx-button primary styling for the selected radio and the shared Button ghost styling for unselected radios, while retaining native checked-state and form-reset behavior. Custom button styles can target usx-toggle\_\_button.

### Patch Changes

- [`90c0553`](https://github.com/solexconsulting/usx/commit/90c0553b944f3b0333836b9e463fddb2381113b9) Thanks [@olsonap](https://github.com/olsonap)! - Render Carousel slide navigation for supplied children as well as slide data, and pass Django slide image props through to Image. Add Card Carousel stories, remove default Card margins inside Carousel tracks so cards fit the slides, and hide the viewport scrollbar.
- Updated dependencies [[`90c0553`](https://github.com/solexconsulting/usx/commit/90c0553b944f3b0333836b9e463fddb2381113b9), [`90c0553`](https://github.com/solexconsulting/usx/commit/90c0553b944f3b0333836b9e463fddb2381113b9)]:
  - @solexllc/usx-theme@0.7.0

## 0.5.0

### Minor Changes

- [`8c570b7`](https://github.com/solexconsulting/usx/commit/8c570b720ca550e91a0a06d2b6209f91583f4257) Thanks [@olsonap](https://github.com/olsonap)! - Support independent, full-value Header and Footer border tokens from `@solexllc/usx-theme`. Separate outer borders from navigation dividers, avoid duplicate boundaries, and apply the appropriate borders to desktop navigation and mobile drawers. Migrate color-only border overrides to the new full-border tokens when updating styles and theme together.

  Align Footer content with shared layout width and gutter settings across variants, and constrain grid gaps to the available gutter. Size desktop Header megamenu background extensions from the layout maximum width.

  Apply shared layout sizing to Site Alert bodies, reserve space for Alert dismiss controls, and keep Code copy buttons positioned correctly with or without a tooltip wrapper.

### Patch Changes

- Updated dependencies [[`8c570b7`](https://github.com/solexconsulting/usx/commit/8c570b720ca550e91a0a06d2b6209f91583f4257)]:
  - @solexllc/usx-theme@0.6.0

## 0.4.0

### Minor Changes

- [`4791d75`](https://github.com/solexconsulting/usx/commit/4791d75cc1d12987c405ddd963ff48001eb1543e) Thanks [@olsonap](https://github.com/olsonap)! - Align component containers and responsive styles with the shared USX layout settings.
  - Apply the shared maximum width and responsive gutters to Header, Banner, Footer, Hero, MiscBanner, grid containers, and Identifier containers. Allow expanded Banner guidance to use wider layouts and keep Page paragraph widths aligned with the layout maximum.
  - Align desktop navigation link text with page content without widening the navigation container or affecting the mobile drawer. Adjust MiscBanner's mobile action spacing to match its gutters.
  - Replace scattered component media queries with shared desktop and tablet helpers. Keep Header and branding appearance rules aligned with the unchanged upstream USWDS navigation breakpoint.
  - Use the shared static gutter defaults in Layout's CSS-only sizing calculations.
  - Tint Hero backgrounds with an inset shadow instead of a positioned overlay. Preserve overlay color and opacity controls without painting over preceding Header focus outlines or tinting Hero content.
  - Let Footer sign-up forms use their available column width through a shared stylesheet rule covering React, Django, and HTML markup.

  Review custom spacing overrides: Hero's horizontal tablet gutter now follows Layout, and existing grid containers receive shared container sizing. USX-owned desktop transitions follow `$usx-layout-breakpoint`; upstream USWDS responsive utilities and navigation behavior remain unchanged. Runtime gutter overrides still require matching compile-time lengths for Layout's container-query thresholds.

### Patch Changes

- Updated dependencies [[`4791d75`](https://github.com/solexconsulting/usx/commit/4791d75cc1d12987c405ddd963ff48001eb1543e)]:
  - @solexllc/usx-theme@0.5.0

## 0.3.0

### Minor Changes

- [`00a634a`](https://github.com/solexconsulting/usx/commit/00a634aa8a5d1a89fda25f450c8614900bbf5f06) Thanks [@olsonap](https://github.com/olsonap)! - Refine responsive page layouts and support literal HTML and JSX in Code examples.
  - Use CSS container queries for Layout sidebar capacity and expand-button availability across React, Django, and HTML. Center the main column, preserve readable width, contain vertical margins consistently, and keep responsive outer gutters separate from inner sidebar gaps.
  - Consolidate Layout visibility rules to reduce generated CSS and repeated relational selectors. Add configurable Sass sizing profiles and runtime gutter tokens, accessible expand-button state, and sidebar expansion props in the component contract.
  - Make Hero height content-driven with responsive outer and callout padding. Align mobile branding and miscellaneous-banner spacing, use body typography for alert headings, and remove Page's automatic surface-background fallback.
  - Render Code lines as literal text by default. Add explicit `allowHtml` support for trusted formatting, including escaped JSX with a real bold fragment, with matching React, Django, HTML, and generated contracts.
  - Standardize complete examples and page-pattern stories on Layout, Page, and Section; correct duplicate headings, nested landmarks, and skip targets. Add page-anatomy documentation, markup examples, USWDS adoption research, and focused rendering and responsive-layout regression coverage.

  Migration notes:
  - Code no longer interprets line strings as HTML by default. Pass raw HTML or JSX source without pre-escaping it. Existing formatted fragments must set `allowHtml: true`; that mode does not sanitize HTML. For mixed source and formatting, escape the displayed markup but leave trusted formatting tags unescaped, and supply plain source separately through `copyText`.
  - Layout owns the responsive outer padding; the single-column and main-content wrappers are unpadded, and sidebars own their inner gaps. Review CSS that targets the previous padding placement. Keep custom runtime gutter values synchronized with the `layout.sizing()` mixin's `$gutter-mobile` and `$gutter` arguments because CSS size-query thresholds cannot read custom properties.
  - Hero no longer supplies a fixed minimum height. Add an explicit minimum height when required. Pages that need their own surface fill should explicitly configure their background rather than relying on the previous fallback.

### Patch Changes

- Updated dependencies [[`00a634a`](https://github.com/solexconsulting/usx/commit/00a634aa8a5d1a89fda25f450c8614900bbf5f06)]:
  - @solexllc/usx-theme@0.4.0

## 0.2.1

### Patch Changes

- [`00a65a0`](https://github.com/solexconsulting/usx/commit/00a65a05426ec28dac96e00b5aa6073bbe9a5c9c) Thanks [@olsonap](https://github.com/olsonap)! - Fix responsive footer branding and social-icon theming.
  - Render responsive normal and inverse logo sources in Django Footer across big, medium, and slim layouts, including branding without a link.
  - Update HTML footer branding and shared React/Django Footer stories to use responsive, theme-adaptive artwork. Apply matching inverse branding to example-page headers and footers, including Login.
  - Connect footer social-link backgrounds, hover backgrounds, and icon filters to runtime theme tokens. Use white icons in Borealis, Midnight, and Carbon while preserving readable forced-colors rendering.
  - Add regression coverage for Django responsive branding and social-icon preset values.

- Updated dependencies [[`00a65a0`](https://github.com/solexconsulting/usx/commit/00a65a05426ec28dac96e00b5aa6073bbe9a5c9c)]:
  - @solexllc/usx-theme@0.3.1

## 0.2.0

### Minor Changes

- [`fcddc2a`](https://github.com/solexconsulting/usx/commit/fcddc2a2f6d54e4315bd805a58638409308d80dc) Thanks [@olsonap](https://github.com/olsonap)! - Expand component theming and align React and Django rendering.
  - Add Card tokens for surfaces, text, borders, and corner radii, including inset, exdent, and flag media variants. Apply theme fonts to Card, Page, and Section headings.
  - Add semantic radius utilities and themed border-width utilities; constrain avatar images to their containers.
  - Add Accordion heading/content class targets and ButtonGroup item classes, with matching Django templates and generated contracts.
  - Align Card content precedence, image props, carousel classes, dot visibility, IDs, and accessibility markup across React and Django. Repair action-button rendering and use Carousel's declared slide contract.
  - Default buttons to the primary variant, align Django's button type default, remove CheckboxGroup's implicit legend, and add spacing after Required markers.
  - Support separate visible and screen-reader Spinner labels, with animation limited to the icon.

  Migration notes:
  - Spinner no longer supplies a default loading label. Use `label` for visible text or `screenReaderLabel` for assistive text. Remove `omitLabel`; omit both label props for an unlabelled spinner. The `usx-spinner` class now belongs to the wrapper rather than the SVG.
  - Accordion `className` now targets only the root. Use top-level `headingClassName` and `contentClassName` for inner elements instead of relying on root or item `className` propagation.
  - The default heading font is now Merriweather instead of inheriting the body font. Set `--usx-font-family-heading: var(--usx-font-family)` to retain inheritance.
  - Layout no longer enforces `min-height: 100vh`; apply a minimum height in the consuming application when needed. Supply a CheckboxGroup `legend` explicitly where required.

### Patch Changes

- Updated dependencies [[`fcddc2a`](https://github.com/solexconsulting/usx/commit/fcddc2a2f6d54e4315bd805a58638409308d80dc)]:
  - @solexllc/usx-theme@0.3.0

## 0.1.8

### Patch Changes

- [`f660bb4`](https://github.com/solexconsulting/usx/commit/f660bb4c4bf57f9a9dfc5aed64feee6d5c237b5f) Thanks [@olsonap](https://github.com/olsonap)! - Add expandable React and Django layouts with shared expand/contract icons, and fix sidebar alignment. Standardize layout widths and component spacing, add an optional `usx-when` fallback, and support a configurable Page element.
- Updated dependencies [[`f660bb4`](https://github.com/solexconsulting/usx/commit/f660bb4c4bf57f9a9dfc5aed64feee6d5c237b5f)]:
  - @solexllc/usx-theme@0.2.3

## 0.1.7

### Patch Changes

- [`4d30098`](https://github.com/solexconsulting/usx/commit/4d30098c585acb137d6dd43dbcc0fad9207dc109) Thanks [@olsonap](https://github.com/olsonap)! - Identifier now renders its masthead logos with the shared Avatar component instead of duplicating its markup, and Avatar gains support for a custom image class via `imageClassName`. Identifier's `parentAgencies` entries also accept a `useThe` flag to omit the hardcoded "the" article before an agency name (e.g. for organizations like "SOLEX Consulting LLC").

## 0.1.6

### Patch Changes

- [`c6480dc`](https://github.com/solexconsulting/usx/commit/c6480dcb10b22338a0d15641316067d4f289ef04) Thanks [@olsonap](https://github.com/olsonap)! - Expand Hero customization and improve component consistency.
- Updated dependencies [[`c6480dc`](https://github.com/solexconsulting/usx/commit/c6480dcb10b22338a0d15641316067d4f289ef04)]:
  - @solexllc/usx-theme@0.2.2

## 0.1.5

### Patch Changes

- [`96a0918`](https://github.com/solexconsulting/usx/commit/96a0918ca56054481a4caa06a00bb996ba7d7eac) Thanks [@olsonap](https://github.com/olsonap)! - Addressed issue with header nav drawer in mobile

## 0.1.4

### Patch Changes

- Updated dependencies [[`2e35021`](https://github.com/solexconsulting/usx/commit/2e35021e06902ff79d2379a09feb490c52610f31)]:
  - @solexllc/usx-theme@0.2.1

## 0.1.3

### Patch Changes

- Updated dependencies [[`e60910a`](https://github.com/solexconsulting/usx/commit/e60910a9e9451d8466d8587ef02b4d17034f810f)]:
  - @solexllc/usx-theme@0.2.0

## 0.1.2

### Patch Changes

- [`bb42da7`](https://github.com/solexconsulting/usx/commit/bb42da71a5bbb838fcb68cdf3f4b197180801c72) Thanks [@olsonap](https://github.com/olsonap)! - Bug fixes for layout, in-page-nav, and header to facilitate intended layout options

## 0.1.1

### Patch Changes

- [`c787b22`](https://github.com/solexconsulting/usx/commit/c787b22b0d99a88ff4018d1f519441b26b7d66e8) Thanks [@olsonap](https://github.com/olsonap)! - Initial automated release of usx packages
- Updated dependencies [[`c787b22`](https://github.com/solexconsulting/usx/commit/c787b22b0d99a88ff4018d1f519441b26b7d66e8)]:
  - @solexllc/usx-theme@0.1.1
