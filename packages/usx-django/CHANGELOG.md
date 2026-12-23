# @solexllc/usx-django

## 6.1.0

### Minor Changes

- [`a560925`](https://github.com/solexconsulting/usx/commit/a560925691bdc55bfe8168981ad71e3f2be72649) Thanks [@olsonap](https://github.com/olsonap)! - Add search aliases to every component and subcomponent contract. Canonical names, renderer bindings and rendering behavior remain unchanged.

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

- [`42ca44c`](https://github.com/solexconsulting/usx/commit/42ca44c47adc0b5a129b2c5ed9f1876a1d93c6e0) Thanks [@olsonap](https://github.com/olsonap)! - Hide pagination navigation when a bounded result has at most one page. Keep the item summary and page-size selector visible, including for zero results.

## 0.2.0

### Minor Changes

- [`0ac5232`](https://github.com/solexconsulting/usx/commit/0ac5232424c5399813065e547488640da436bd87) Thanks [@olsonap](https://github.com/olsonap)! - Automate Django releases to PyPI through the shared Changesets release PR.
