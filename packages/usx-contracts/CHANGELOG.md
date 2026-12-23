# @solexllc/usx-contracts

## 6.2.0

### Minor Changes

- [`a560925`](https://github.com/solexconsulting/usx/commit/a560925691bdc55bfe8168981ad71e3f2be72649) Thanks [@olsonap](https://github.com/olsonap)! - Add search aliases to every component and subcomponent contract. Canonical names, renderer bindings and rendering behavior remain unchanged.

## 6.1.0

### Minor Changes

- [`a0c821d`](https://github.com/solexconsulting/usx/commit/a0c821d4c4ebe4014265143313c44ed3f5abd273) Thanks [@olsonap](https://github.com/olsonap)! - Add optional imports for component design guidance, its JSON schema and shared design principles. Existing component contracts and renderer requirements are unchanged.

## 6.0.0

### Major Changes

- [`dc2edaa`](https://github.com/solexconsulting/usx/commit/dc2edaaab3ba149efce9b77cfcdefc8638d9b968) Thanks [@olsonap](https://github.com/olsonap)! - Expose ordered JavaScript enhancements, tested USWDS and theme versions, and HTML ID definitions and references in all component contracts. Review stored content before enforcing the updated standalone requirements, especially Combobox IDs, CharacterCount limits, checkbox controls, language options and Chat parts. See the contracts README for migration details and conditional requirements. Renderer behavior and JavaScript lifecycle APIs are unchanged.

## 5.2.0

### Minor Changes

- [`a464993`](https://github.com/solexconsulting/usx/commit/a4649931c10574867c5fc51cc03095c850d8a245) Thanks [@olsonap](https://github.com/olsonap)! - Add the Avatar `size` prop for the existing `sm`, `md`, `lg`, and `xl` sizes in React and Django. Set `size` on individual items in AvatarGroup's `avatarProps` to mix sizes within a group.

## 5.1.0

### Minor Changes

- [`ac30c48`](https://github.com/solexconsulting/usx/commit/ac30c483ba6c52c8be8affed3f214ea0b05e0de0) Thanks [@olsonap](https://github.com/olsonap)! - Add a visible label slot, optional visually hidden label, and accessible hint to Toggle. Existing `ariaLabel` values still name controls that omit a label. Toggle uses the standard form group wrapper by default and accepts `formGroup` and `formGroupClassName` for layout.

- [`b4ef35d`](https://github.com/solexconsulting/usx/commit/b4ef35d00a89f18d708a8f614bc16f22c27045fd) Thanks [@olsonap](https://github.com/olsonap)! - Place Toggle below its label and hint while fitting the list to its options by default. Apply width utilities to the list with `className` and to an individual option with `options[].className`.

## 5.0.0

### Major Changes

- [`435dab0`](https://github.com/solexconsulting/usx/commit/435dab02cacb87cd7bb8eeee2967d77ae488917a) Thanks [@olsonap](https://github.com/olsonap)! - ### Breaking changes
  - In React, `checked` controls Checkbox and Switch, including checkboxes rendered by CheckboxGroup. `value` controls RadioButtons. Use `defaultChecked` or `defaultValue` for editable fields that manage their own state. Checkbox forwards additional native input props to the checkbox itself.
  - Rename Accordion item `expanded` to `defaultExpanded` and RadioButtons `options[].checked` to `options[].defaultChecked`.
  - In Django DataTable, replace `expandedRows` with `rowDetails.expand`.

  ### Other changes
  - DataTable reconciles `groupBy.expand` and `rowDetails.expand` on mounted tables.
  - ChatComposer accepts `defaultValue` alongside `value`. Swap exposes `inputChecked` and `inputDefaultChecked` in React and Django.
  - Combobox renders its initial selection in the native select. The contracts describe how value and default props seed the enhanced pickers. Django MemorableDate renders the required month placeholder with the same attributes as React.

## 4.0.0

### Major Changes

- [`0f4b709`](https://github.com/solexconsulting/usx/commit/0f4b709ade18935f7f81dbca98831390905e18c8) Thanks [@olsonap](https://github.com/olsonap)! - Listen for the cancelable `usx:pagination:page-change` event on standalone Pagination and DataTable. It replaces the React callback props and the previous DataTable paging event. URL navigation is still available.

  Set `currentPage`, `pageSize`, and `totalItems` on Pagination. Both renderers calculate the page links and summary range from those props. Pass an `itemLabel` object with `singular` and `plural` nouns for a custom summary. The page size selector hides automatically for small result sets.

### Minor Changes

- [`53d9856`](https://github.com/solexconsulting/usx/commit/53d9856a097f18b46170805f12b89807958a1254) Thanks [@olsonap](https://github.com/olsonap)! - Add `formGroupClassName` to form fields that support `formGroup`, allowing custom classes on the form group wrapper in React and Django.

- [`9f30997`](https://github.com/solexconsulting/usx/commit/9f30997e389459217962a65bf72f03eacf859eae) Thanks [@olsonap](https://github.com/olsonap)! - Add self-refreshing host-driven DataTable markup and enhancement, including cross-page selection, host-authoritative sorting, debounced search, controlled query updates, customizable labels and empty states, and a toolbar slot. Fix host mode sorting and selection synchronization, and make `off()` restore enhancer changes.

- [`0bdd4b3`](https://github.com/solexconsulting/usx/commit/0bdd4b38dcd1004023aaa4b5ed8ab6b286797399) Thanks [@olsonap](https://github.com/olsonap)! - Allow formatted subtitles and descriptions in Page. Use `subtitleAs="div"` or `descriptionAs="div"` for block content in React or Django. Both slots default to paragraph wrappers and keep their existing summary styles.

- [`2ff9e1e`](https://github.com/solexconsulting/usx/commit/2ff9e1ea520557ba04ed77434c73087018227c56) Thanks [@olsonap](https://github.com/olsonap)! - Allow Select to omit its empty placeholder option with `placeholder={false}` in React or `placeholder=False` in Django. Required selects with a placeholder keep the initial prompt disabled and hidden in the menu while native validation waits for a real choice.

## 3.2.0

### Minor Changes

- [`3ae5afa`](https://github.com/solexconsulting/usx/commit/3ae5afab524c62e0638c0fcbf3f288d10b0e430a) Thanks [@olsonap](https://github.com/olsonap)! - Let DataTable hosts handle search and page changes while rendering server-provided rows.

- [`2d9d851`](https://github.com/solexconsulting/usx/commit/2d9d8517d8566b855e69e5ca350547a160fa0ab4) Thanks [@olsonap](https://github.com/olsonap)! - Let Page and Section render responsive ButtonGroup actions beside their headings with configurable vertical alignment.

- [`de42afc`](https://github.com/solexconsulting/usx/commit/de42afcd7a8d41bf44db035ec673eddb4add8abc) Thanks [@olsonap](https://github.com/olsonap)! - Let Tag wrap itself in Tooltip when tooltipProps are supplied.

## 3.1.0

### Minor Changes

- [`65aacb6`](https://github.com/solexconsulting/usx/commit/65aacb648312fe9ba2b1e4cc040a9cd60341a400) Thanks [@olsonap](https://github.com/olsonap)! - Allow Card titles to use a chosen heading level.

- [`1e738ee`](https://github.com/solexconsulting/usx/commit/1e738eeee5a9f49f7146b51cefb49a1f8ae17441) Thanks [@olsonap](https://github.com/olsonap)! - Add consistent label class and screen reader visibility props to input components.

- [`a3d0ec4`](https://github.com/solexconsulting/usx/commit/a3d0ec420ee0e9bbbdf1ab4f3343f843a127f149) Thanks [@olsonap](https://github.com/olsonap)! - Allow Popover entries in ButtonGroup and style button summaries to fit grouped and segmented layouts.

- [`dc75d5c`](https://github.com/solexconsulting/usx/commit/dc75d5c6c20e1714ab121c2a4b3e2c3ea2523b99) Thanks [@olsonap](https://github.com/olsonap)! - Add progressively enhanced in-page Tabs with matching React and Django markup.

## 3.0.0

### Major Changes

- [`2a2d102`](https://github.com/solexconsulting/usx/commit/2a2d1021a0a3ce661b4df61978d292c6b806717e) Thanks [@olsonap](https://github.com/olsonap)! - Move example-only content and IDs out of component prop defaults. Require host-provided IDs and accessible names where repeated defaults would create invalid or misleading markup, preserve the Identifier's standard required-link labels, and align Django and React omitted-prop behavior.

## 2.1.0

### Minor Changes

- [`a7a8b24`](https://github.com/solexconsulting/usx/commit/a7a8b24a82f8fa180d3023651aea57b98550743a) Thanks [@olsonap](https://github.com/olsonap)! - Support the native `loading="lazy"` attribute on Image in React and Django, including responsive images.

- [`11895a1`](https://github.com/solexconsulting/usx/commit/11895a1cbf203672182fcdf9769959f957376001) Thanks [@olsonap](https://github.com/olsonap)! - Add an opt-in `sticky` prop to SiteAlert so it remains at the top of its scroll container.

## 2.0.0

### Major Changes

- [`4836e6d`](https://github.com/solexconsulting/usx/commit/4836e6de5d61742723cf285e879200c20666f06d) Thanks [@olsonap](https://github.com/olsonap)! - Use `children` for selected component body content in place of duplicate `content`, `text`, `label`, and `value` props. Chat message bodies now use `children` and `formatText`; Drawer uses `trigger` for opener content. Add `textAs` to Alert and Details, `alertTextAs` to SiteAlert, and `descriptionAs` to Modal so hosts can choose a paragraph or div with the correct class or description ID. Update composed examples and renderer contracts to match.

### Minor Changes

- [`2ef9d88`](https://github.com/solexconsulting/usx/commit/2ef9d885db1a00085c71fe81a98fd6ace9f64ea7) Thanks [@olsonap](https://github.com/olsonap)! - Identify components and parent-dependent subcomponents in the contract. Subcomponents declare their parents, and the generated manifest lists each parent's subcomponents separately from ordinary component composition. Pagination Navigation, Step Options, and Summary now have their own contracts, exports, and stories.

## 1.0.0

### Major Changes

- [`be053b2`](https://github.com/solexconsulting/usx/commit/be053b2204d15dc91a3488fbd44c032f04a57ee9) Thanks [@olsonap](https://github.com/olsonap)! - Use `data-usx-theme` for named theme CSS and make ThemePicker's JavaScript apply every variant's selected value to the document. React and Django render matching selection markup; the React `onChange` prop is removed. Replace the ghost-select variant with an aligned Popover and use the Swap button mode for the two-theme variant. Hide every variant until JavaScript enhancement and remove the inactive fallback select.

### Minor Changes

- [`1dc6927`](https://github.com/solexconsulting/usx/commit/1dc6927a1807b02d52ec5b1ae0922a6c60b695d2) Thanks [@olsonap](https://github.com/olsonap)! - Add tight padding to Button, with regular, big, and icon-only examples. Use it for compact actions in Modal, Popover, and Chat, and add a story for Popover's close icon.

- [`46cacb5`](https://github.com/solexconsulting/usx/commit/46cacb5da2fe528c7fe8363193f8d89c46072652) Thanks [@olsonap](https://github.com/olsonap)! - Add a Swap button mode that switches text or icons on click and exposes the native button click event. React and Django render the same accessible toggle button markup, and USX JavaScript enhances its pressed state.

### Patch Changes

- [`db3558a`](https://github.com/solexconsulting/usx/commit/db3558a05bbd65a29a684bde5cda0a4db041792a) Thanks [@olsonap](https://github.com/olsonap)! - Use initials in the published Avatar, AvatarGroup, and Identifier examples so their default contract content does not depend on demo image files.

## 0.12.1

### Patch Changes

- [`0ac5232`](https://github.com/solexconsulting/usx/commit/0ac5232424c5399813065e547488640da436bd87) Thanks [@olsonap](https://github.com/olsonap)! - Automate Django releases to PyPI through the shared Changesets release PR.

## 0.12.0

### Minor Changes

- [`b1831b7`](https://github.com/solexconsulting/usx/commit/b1831b74bacd3692f74e81f17161626d073632b4) Thanks [@olsonap](https://github.com/olsonap)! - Add `statusRingColor` and `statusLabel` Avatar props. Rings use the existing `border-05` and `border-{color}` utilities; labels are included in accessible names and can be shown through Avatar's Tooltip props. Update Chat presence, documentation, examples, and snapshots to use the new props.

- [`272a170`](https://github.com/solexconsulting/usx/commit/272a17020d26f94e33e1eba969c14e03c9b0d3c3) Thanks [@olsonap](https://github.com/olsonap)! - Compose BackToTop with Button, rendering an anchor with href="#top" by default
  and accepting a custom href. Share Button styling and icon rendering across both
  React and Django, defaulting to a primary ghost button, with variant and ghost
  configurable. Expose a focused subset of Button props alongside the arrow and
  accessible-label options.
  A host-provided onClick selects a button and takes precedence over href. React
  accepts a callback; both renderers accept onClick=true for host-bound listeners.
  Remove built-in scrolling behavior; BackToTop needs no USX enhancement.

- [`5053631`](https://github.com/solexconsulting/usx/commit/5053631a1f21154f50185ec076b018321a09f8d3) Thanks [@olsonap](https://github.com/olsonap)! - Add Chat and its composable React and Django parts, including directories, threads,
  message actions, attachments, and a composer with optional formatting and emoji.
  Renderers provide markup; shared enhancement handles interactions, while hosts own
  conversation state, sending, permissions, and persistence. Include component stories,
  HTML snapshot play tests, and renderer parity fixtures.

  Chat is opt-in: import `@solexllc/usx-react/chat`, include `pkg:@solexllc/usx/chat`
  (or `/chat/themed`) styles, and initialize `@solexllc/usx/js/chat` alongside Popover.
  Core imports and automatic startup exclude Chat. Hosts control the launcher through
  `summaryProps` and their own layout.

- [`3ba9f29`](https://github.com/solexconsulting/usx/commit/3ba9f2994332ec7d08fa2b9ac53eed5dd1a90bae) Thanks [@olsonap](https://github.com/olsonap)! - Add extraAttributes to Clickable in React and Django so hosts can attach data and
  ARIA attributes to its root anchor or button. Update the contract, snapshots,
  and HTML play assertions for both renderers.

- [`b43c124`](https://github.com/solexconsulting/usx/commit/b43c124a4360ef1ee1a248e6069c8db010a0ed39) Thanks [@olsonap](https://github.com/olsonap)! - Add linked Tags with outlined styling, theme-aware link colors, and original label casing. Keep action and download semantics on Button; Link always renders an anchor, and Avatar renders a link only when given an href. Popover menu rows use onClick, href, or neither to select button, link, or text markup. Update React and Django stories and HTML snapshots.

- [`7d6500b`](https://github.com/solexconsulting/usx/commit/7d6500b0319dd1e3516ce33f76e96623e516c417) Thanks [@olsonap](https://github.com/olsonap)! - Add a `slim` FileList option that reduces row padding, text size, and Delete button size, and places file type and size inline after the name. It preserves the list width and element structure.

### Patch Changes

- [`71bc181`](https://github.com/solexconsulting/usx/commit/71bc18166a2c9078d6ddda79b1da2e38c05d8c12) Thanks [@olsonap](https://github.com/olsonap)! - Align React and Django form values, default props, asset paths, and Hero style markup.
  Describe Input defaultValue and ProcessList items in their contracts. Search no longer
  embeds JavaScript in Django output; attach a host submit listener for custom submission.

  Persist direct renderer parity results in the Snapshot report, covering every
  contract example and regression fixtures with failure details and freshness tracking.

## 0.11.0

### Minor Changes

- [`b54a5e7`](https://github.com/solexconsulting/usx/commit/b54a5e70366a8202a82eae3d7e0a06ec0f475dce) Thanks [@olsonap](https://github.com/olsonap)! - Add optional figure captions to List and IconList across React, Django, and HTML stories.

- [`b54a5e7`](https://github.com/solexconsulting/usx/commit/b54a5e70366a8202a82eae3d7e0a06ec0f475dce) Thanks [@olsonap](https://github.com/olsonap)! - Add optional subtitle, description, and tag group fields to Page across React, Django, and HTML stories.

- [#27](https://github.com/solexconsulting/usx/pull/27) [`7cd7778`](https://github.com/solexconsulting/usx/commit/7cd7778b8a136db87b7ffbd891207928d6394e14) Thanks [@olsonap](https://github.com/olsonap)! - Add two-theme Swap and native ghost-select presentations for ThemePicker across React, Django, and static HTML.

## 0.10.0

### Minor Changes

- [#25](https://github.com/solexconsulting/usx/pull/25) [`8ac6a60`](https://github.com/solexconsulting/usx/commit/8ac6a6085e213b7d1f041309d2748db95acaeaef) Thanks [@olsonap](https://github.com/olsonap)! - Add consistent enhancement markers and no-JavaScript fallbacks for USX components. Expose enhancement-target attributes in React components and component contracts, and document the fallback states in Storybook.

## 0.9.0

### Minor Changes

- [#23](https://github.com/solexconsulting/usx/pull/23) [`e42b668`](https://github.com/solexconsulting/usx/commit/e42b668b2febe657c81e172a0706283396394249) Thanks [@olsonap](https://github.com/olsonap)! - Split the former advanced Table API into a themeable USWDS Table and a new USX DataTable. DataTable adds grouped and spanning cells, multilevel headers, sorting, search, selection, pagination, row details, and responsive layouts. Update the Django templates, static initializer, theme tokens, component contracts, stories, snapshots, and play coverage. Existing advanced Table usages should migrate to DataTable.

  DataTable React now renders markup and initial state only. The shared USX JavaScript initializer owns interaction for React, Django, and static HTML. Replace React interaction callbacks with `usx:data-table:*` event listeners; use `sortValue(row)` for custom sortable values.

  Grouped tables can set `groupBy.headers` independently from their group-row cells and `groupBy.rowClassName` for a uniform group color. Rows, columns, and cells accept USX `bg-*` and `text-*` classes, with cell colors taking precedence over column colors.

  The USWDS Table accepts `scrollHeight` to give its existing scroll container a fixed height, including for sticky headers.

  React and Django DataTable now emit matching complete HTML before JavaScript runs. The shared `data-table.mjs` initializer applies the initial sort and later interactions to either renderer. The Django package keeps table layout planning in a Python runtime module and packages templates through the normal generator without template-specific setup checks.

  Organize the React and Django DataTable stories into Sorting, Grouping, Responsive, Selection, and Footers folders. Add footer examples for published values, totals, summary statistics, and record counts.

## 0.8.0

### Minor Changes

- [#21](https://github.com/solexconsulting/usx/pull/21) [`b1befdd`](https://github.com/solexconsulting/usx/commit/b1befddfdc1d8f5d0c3c4b2bb6ef12691d4af1bf) Thanks [@olsonap](https://github.com/olsonap)! - Add a themeable Drawer built on a native modal dialog, with four viewport edges, three sizes, semantic content, and React, HTML, and Django examples.

- [#21](https://github.com/solexconsulting/usx/pull/21) [`b1befdd`](https://github.com/solexconsulting/usx/commit/b1befddfdc1d8f5d0c3c4b2bb6ef12691d4af1bf) Thanks [@olsonap](https://github.com/olsonap)! - Add an experimental positioned Popover built on native `details` and `summary`, with themed panels and CSS placement on four sides and three alignments.

  Authors own the summary and content appearance. Popover adds no summary classes or styles and has no navigation-specific CSS. Use existing USWDS/USX components and utilities for panel contents.

  Use `popover.on/off` for outside dismissal, Escape with focus return, and nested Popover cleanup. Native `name` groups control exclusive opening. A composition story pairs Popover with Tree on small screens and a list with nested Popovers on larger screens. Include React, Django, and HTML stories for evaluation; do not use in production yet.

- [#21](https://github.com/solexconsulting/usx/pull/21) [`b1befdd`](https://github.com/solexconsulting/usx/commit/b1befddfdc1d8f5d0c3c4b2bb6ef12691d4af1bf) Thanks [@olsonap](https://github.com/olsonap)! - Add a semantic Tree driven by recursive `items` data. Each item sets an explicit `type`: `link` uses Link, `details` uses Details with `summaryProps` and either nested `items` or paragraph `text`, and `text` renders a plain label. Nested branches need no authored list markup or JavaScript.

  Add default and padded variants. The default preserves Details styling without a variant class; padded adds row spacing, alignment, and hover surfaces for links and summaries.

- [#21](https://github.com/solexconsulting/usx/pull/21) [`b729455`](https://github.com/solexconsulting/usx/commit/b72945508a5ae10e38f9f6ad5ea3b69950a0f52c) Thanks [@olsonap](https://github.com/olsonap)! - Replace Avatar's `tooltip` string prop with `tooltipProps` and render the shared Tooltip component in React and Django. Nested Avatar consumers forward Tooltip props, including position and CSS classes.

- [`5adbd68`](https://github.com/solexconsulting/usx/commit/5adbd68dfff848d344f0feb710f7996e29296cd1) Thanks [@olsonap](https://github.com/olsonap)! - Provide representative default props in each component config and expose them in generated contracts. Storybook Default stories and the Django template workbench use these shared examples. Also fix controlled React Text Area usage by omitting `defaultValue` when `value` is supplied.

- [#21](https://github.com/solexconsulting/usx/pull/21) [`b729455`](https://github.com/solexconsulting/usx/commit/b72945508a5ae10e38f9f6ad5ea3b69950a0f52c) Thanks [@olsonap](https://github.com/olsonap)! - Align React and Django markup for the updated component stories. Misc Banner replaces `tone` with an open-ended `color` prop and renders its badge only when `badgeText` is provided. Spinner forwards `staticUrlPrefix` to its icon in React and Django.

- [#21](https://github.com/solexconsulting/usx/pull/21) [`b729455`](https://github.com/solexconsulting/usx/commit/b72945508a5ae10e38f9f6ad5ea3b69950a0f52c) Thanks [@olsonap](https://github.com/olsonap)! - Add `fileInput.on(root)` for managed file lists in server-rendered markup. The handler adds and deletes individual files and emits `usx:files-change` with current browser files. React keeps its existing state handler. Django File Input now renders managed and preloaded lists inside the form group.

- [#21](https://github.com/solexconsulting/usx/pull/21) [`b1befdd`](https://github.com/solexconsulting/usx/commit/b1befddfdc1d8f5d0c3c4b2bb6ef12691d4af1bf) Thanks [@olsonap](https://github.com/olsonap)! - Require summary-related options on Details and Popover to be passed through `summaryProps`, which is forwarded to the shared Summary component. Migrate existing story arguments to the grouped API.

- [#21](https://github.com/solexconsulting/usx/pull/21) [`b729455`](https://github.com/solexconsulting/usx/commit/b72945508a5ae10e38f9f6ad5ea3b69950a0f52c) Thanks [@olsonap](https://github.com/olsonap)! - Support URLs and fragments through `pageUrlPrefix`, while preserving literal `#` links for consumer click handlers when it is omitted. Add `renderPart` for standalone navigation, step options, and summary composition, and `stepOptionsId` for distinct controls on pages with multiple paginations.

  Pagination now renders only markup. Consumers can handle page clicks and page-size changes through the rendered `data-usx-pagination-*` attributes and supply the next `currentPage` and `pageSize`; the component has no internal state or event handlers.

- [#21](https://github.com/solexconsulting/usx/pull/21) [`b729455`](https://github.com/solexconsulting/usx/commit/b72945508a5ae10e38f9f6ad5ea3b69950a0f52c) Thanks [@olsonap](https://github.com/olsonap)! - Add `panelShape` to Popover. The default rounded panel keeps its existing radius and extra vertical padding; the square panel uses equal outer padding and no radius. Nested `menuItems` flyouts inherit the shape. Replace the Navigation story with explicit rounded, square, and square menu examples.

- [#21](https://github.com/solexconsulting/usx/pull/21) [`b729455`](https://github.com/solexconsulting/usx/commit/b72945508a5ae10e38f9f6ad5ea3b69950a0f52c) Thanks [@olsonap](https://github.com/olsonap)! - Redesign the Drawer to follow the USWDS mobile navigation: square edges by default, an icon close button styled like `usa-nav__close` (first in DOM order, named by `closeLabel`), a compact size as wide as `usa-nav`, and the same 1rem padding and 0.3s slide-in. Add `rounded` to round the edge facing the page and `actionRequired` to omit the close button and ignore Escape and outside clicks. Replace the text close button. The heading receives initial focus by default; with `focusHeading` off, mark a control in the content with `autofocus`.

  Remove the modeless `modal={false}` option because it relied on the browser Popover API. Drawer panels are modal dialogs. A packaged enhancement supports their native open and close commands in browsers that support `<dialog>` but not invoker commands.

  The packaged enhancement also closes ordinary drawers when the backdrop is clicked; `actionRequired` drawers remain open.

- [#21](https://github.com/solexconsulting/usx/pull/21) [`b729455`](https://github.com/solexconsulting/usx/commit/b72945508a5ae10e38f9f6ad5ea3b69950a0f52c) Thanks [@olsonap](https://github.com/olsonap)! - Standardize element props: `as` chooses a component root and `headingAs` chooses a child heading. Rename `element` to `as` on Callout and Container, `tag` to `as` on Card, `containerElement` to `as` on Prose, `headingLevel` to `headingAs` on Accordion, Hero, Popover, and Section, `headingTag` to `headingAs` on StepIndicator and ProcessList items, and `titleHeadingLevel` to `titleAs` on InPageNav. Page gains a contract-level `as` prop (`main`, `div`, `section`, or `article`; default `main`), so Django pages can render the same root element as React. Card `as` accepts `div`, `li`, or `article`. Update story arguments and templates to the new names.

### Patch Changes

- [`5adbd68`](https://github.com/solexconsulting/usx/commit/5adbd68dfff848d344f0feb710f7996e29296cd1) Thanks [@olsonap](https://github.com/olsonap)! - Add Django block tags for Clickable's Link, ColorChange, and BgColorChange parts. Render every Django Clickable story with those tags, matching the React composition examples.

- [`5adbd68`](https://github.com/solexconsulting/usx/commit/5adbd68dfff848d344f0feb710f7996e29296cd1) Thanks [@olsonap](https://github.com/olsonap)! - Add the optional packaged Theme Picker initializer for opening and closing rendered markup. React and Django now render the same accessible trigger and panel without component-level click handlers or inline scripts. Applications still own theme selection and persistence.

- [`5adbd68`](https://github.com/solexconsulting/usx/commit/5adbd68dfff848d344f0feb710f7996e29296cd1) Thanks [@olsonap](https://github.com/olsonap)! - Set Tooltip's default position to `right` in React, Django, and the shared contract.

## 0.7.0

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

## 0.6.0

### Minor Changes

- [`4a123a8`](https://github.com/solexconsulting/usx/commit/4a123a8376b3764847fc97f24f2cfbec6020cd7f) Thanks [@olsonap](https://github.com/olsonap)! - Add an unstyled Container with optional responsive flex, display, spacing, float, and USWDS grid controls. Include React and Django rendering, CMS metadata, and Storybook examples.

  Use one shared prop contract with template-only Django rendering and no Container-specific Python helper.

## 0.5.0

### Minor Changes

- [`90c0553`](https://github.com/solexconsulting/usx/commit/90c0553b944f3b0333836b9e463fddb2381113b9) Thanks [@olsonap](https://github.com/olsonap)! - Replace Block with Callout and a separate Quote composite. Migrate Block's color prop to strokeColor and its callout variant to orientation="vertical"; horizontal is the default. Callout supports independent backgroundColor and textColor utilities, children-over-content precedence, and an element override.

  Quote renders a Callout containing a figure, blockquote, and attribution/source figcaption. The horizontal quote icon sits above the left border; vertical quotes wrap the text in ❝❞. Both the quotation and its attribution stay inside the Callout. Pass Callout and Attribution options through calloutProps and attributionProps, and apply quotation-only classes through blockquoteClassName. sourceLinkProps passes Link props to the sourceTitle link and supplies the blockquote cite URL; sourceTitle renders in an unlinked cite when no link props are supplied.

  Rename usx-block CSS classes and Sass tokens to usx-callout; the old callout background token becomes usx-callout-background. Update stories, examples, generated contracts, exports, and Django rendering.

- [`90c0553`](https://github.com/solexconsulting/usx/commit/90c0553b944f3b0333836b9e463fddb2381113b9) Thanks [@olsonap](https://github.com/olsonap)! - Replace duplicated child-component shapes with references and pass the full props through in React and Django.

  Migrate Card tags/actions/images to tagProps/buttonProps/imageProps; Hero button to buttonProps (text becomes label or children); Collection item calendarDate to calendarDateProps (wrap date strings in { datetime }); and CheckboxGroup options to checkboxProps. The React types now derive from the child components rather than separate CardTag/CardAction/CardImage, HeroButtonProps, and CheckboxOption shapes.

  Card keeps its default hidden captions and merges the single-image layout class with the supplied class. Collection defaults underCollection to true. Checkbox item props override group name/tile/small defaults, and missing IDs use the group id or name plus the item index. Update stories and shared Django composition paths, including CardGroup, ButtonGroup, and carousel images.

- [`90c0553`](https://github.com/solexconsulting/usx/commit/90c0553b944f3b0333836b9e463fddb2381113b9) Thanks [@olsonap](https://github.com/olsonap)! - Add Section headingLevel (h1 through h6) in React and Django. It defaults to h2 and only renders a heading when title is supplied.

- [`90c0553`](https://github.com/solexconsulting/usx/commit/90c0553b944f3b0333836b9e463fddb2381113b9) Thanks [@olsonap](https://github.com/olsonap)! - Rebuild Toggle as a native radio group on the usx-toggle list, with keyboard focus, touch-sized button labels, disabled states, and accessible names for icon choices. Use stable generated React IDs and caller-provided Django group IDs. Fix controlled/default value precedence and preserve numeric values, including zero. Add ariaLabel, required, and React onChange metadata. Update stories with a controlled example and keyboard checks, and remove rendered Django whitespace that shifted the buttons.

  Toggle labels use usa-button/usx-button primary styling for the selected radio and the shared Button ghost styling for unselected radios, while retaining native checked-state and form-reset behavior. Custom button styles can target usx-toggle\_\_button.

### Patch Changes

- [`90c0553`](https://github.com/solexconsulting/usx/commit/90c0553b944f3b0333836b9e463fddb2381113b9) Thanks [@olsonap](https://github.com/olsonap)! - Correct renderable children and other composed-content props to use slot metadata, including Page and Section. Add missing children contracts for Breadcrumb, Prose, Table, and InPageNav, and increment affected component contract versions. Preserve string-only HTML inputs and recursive navigation arrays. Update the component scaffold to declare children as a slot.

## 0.4.0

### Minor Changes

- [`b8695da`](https://github.com/solexconsulting/usx/commit/b8695dafd4a8370ae0b6fd303485eb218f732fd5) Thanks [@olsonap](https://github.com/olsonap)! - Extend the existing component manifest with exact package release identities,
  React and Django bindings for every component, and example props kept separate
  from declared defaults. Describe renderer-specific prop differences.

  Correct Button, Layout, Alert, and Icon metadata and advance those contract
  versions to 2. This changes component descriptions, not rendering behavior;
  existing developer APIs and the complete component catalog remain available.

- [`8c570b7`](https://github.com/solexconsulting/usx/commit/8c570b720ca550e91a0a06d2b6209f91583f4257) Thanks [@olsonap](https://github.com/olsonap)! - Add `staticBaseUrl` to the Banner, Icon, Spinner, Alert, Code, CopyToClipboard, Image, Header, and Footer contracts. Remove Icon's hardcoded `staticUrlPrefix` default so automatic asset resolution can apply. Describe Banner flag paths and Image responsive sources and `srcSet` candidates relative to the selected asset base.

  Replace CopyToClipboard's `tooltip` and `copiedTooltip` fields with `tooltipProps`, referencing the Tooltip contract with an additional `copiedTooltip` field. Migrate stored values to `tooltipProps.label` and `tooltipProps.copiedTooltip`. Change Tooltip's `label` to a content slot and add `bodyClassName`.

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

## 0.1.4

### Patch Changes

- [`f660bb4`](https://github.com/solexconsulting/usx/commit/f660bb4c4bf57f9a9dfc5aed64feee6d5c237b5f) Thanks [@olsonap](https://github.com/olsonap)! - Add expandable React and Django layouts with shared expand/contract icons, and fix sidebar alignment. Standardize layout widths and component spacing, add an optional `usx-when` fallback, and support a configurable Page element.

## 0.1.3

### Patch Changes

- [`4d30098`](https://github.com/solexconsulting/usx/commit/4d30098c585acb137d6dd43dbcc0fad9207dc109) Thanks [@olsonap](https://github.com/olsonap)! - Identifier now renders its masthead logos with the shared Avatar component instead of duplicating its markup, and Avatar gains support for a custom image class via `imageClassName`. Identifier's `parentAgencies` entries also accept a `useThe` flag to omit the hardcoded "the" article before an agency name (e.g. for organizations like "SOLEX Consulting LLC").

## 0.1.2

### Patch Changes

- [`c6480dc`](https://github.com/solexconsulting/usx/commit/c6480dcb10b22338a0d15641316067d4f289ef04) Thanks [@olsonap](https://github.com/olsonap)! - Expand Hero customization and improve component consistency.

- [`f6c8b45`](https://github.com/solexconsulting/usx/commit/f6c8b45ec290c84f1a836c5e4592533af9300e2b) Thanks [@olsonap](https://github.com/olsonap)! - Banner now relies exclusively on USWDS JS instead of providing its own in react, while also enabling flagSrc param to configure icon in banner

## 0.1.1

### Patch Changes

- [`c787b22`](https://github.com/solexconsulting/usx/commit/c787b22b0d99a88ff4018d1f519441b26b7d66e8) Thanks [@olsonap](https://github.com/olsonap)! - Initial automated release of usx packages
