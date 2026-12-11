# DataTable

`DataTable` is the USX table for interactive data sets. It uses the USWDS `usa-table` base class for table layout, borders, spacing, and caption styling, with `usx-data-table` classes for its richer behavior and USX theme colors. Load the USWDS table stylesheet separately; `@solexllc/usx` does not bundle it. `Table` remains the small USWDS table component.

Set `responsive="stack"` or `responsive="stack-header"` to use the USWDS-style stacked layout below the `mobile-lg` breakpoint (480px). Both modes hide the column header and show each cell's column label above its value. `stack-header` instead shades the first data cell in each row as its heading and omits that cell's repeated label. Set a column's `stackLabel` to customize its mobile label, including when its header is rendered as an element.

Both tables share sorted-column theme tokens. `table-sorted-header-bg` defaults to USWDS's `#97d4ea`, `table-sorted-column-bg` to `#e1f3f8`, and `table-sorted-stripe-bg` to `#c3ebfa`. Their text colors can be set independently with `table-sorted-header-text`, `table-sorted-column-text`, and `table-sorted-stripe-text`. Ordinary striped rows use `table-stripe-text`, which follows `text-ink` by default. `table-border` also follows `text-ink` by default, so inverted sorted-header text does not recolor the grid; it can be overridden separately. `table-sorted-icon-color` and `table-unsorted-icon-color` control the arrow artwork. Set these tokens in a USX theme or override their `--usx-*` custom properties at runtime.

## React

```tsx
<DataTable
  caption="State admissions"
  columns={[
    { key: 'name', header: 'State', primary: true, sortable: true },
    { key: 'order', header: 'Order admitted', sortable: true },
    { key: 'region', header: 'Region' },
  ]}
  data={states}
  searchable
  paginate={{ pageSize: 25, pageSizeOptions: [10, 25, 50] }}
/>
```

The React and Django components render the complete table markup before JavaScript runs. DataTable interactions do not use React state or USWDS's table JavaScript. Load `@solexllc/usx/js/start` once or call `dataTable.init(root)` from `@solexllc/usx/js/data-table` after mounting a table. `start` observes inserted DataTables; an explicit `init(root)` call is useful when your app controls the mount lifecycle. The same initializer provides search, sorting, pagination, selection, grouped rows, and row details in React, Django, and static HTML. Initial values can be set with `sort`, `select`, `groupBy.expand`, and `rowDetails.expand`. Listen on the `.usx-data-table-shell` or an ancestor for `usx:data-table:sort`, `:select`, `:search`, `:group-toggle`, `:detail-toggle`, `:row-activate`, and `:more` events. `searchValue(row)` supplies searchable text for a computed cell; `filterable: false` excludes a column from search. `sortValue(row)` supplies a comparable value for custom sorting. Set `clickableRows` to make rows keyboard and pointer activatable.

### Host-driven data

The pager emits the cancelable `usx:pagination:page-change` event with `{ page, pageSize }`, so a host can use the same listener as [standalone Pagination](../pagination/README.md). Cancel the event to handle paging in the host.

For backend data, pass the current page's rows and `paginate={{ currentPage, pageSize, totalCount }}`. `totalCount` selects host mode: sorting never moves rendered rows, and searching and pagination do not filter or page them in the browser. The host listens for `usx:data-table:search` (`{ query }`), `usx:pagination:page-change` (`{ page, pageSize }`), `:sort` (`{ key, direction }`), and `:select` (`{ selectedKeys, added, removed }`), fetches results, and re-renders the existing shell with updated props. All selection keys in DOM events are strings, even when row IDs are numeric. The complete `select` array is serialized on the shell, so selected keys from other pages remain in subsequent `:select` events. The header checkbox selects only the current page and is labelled accordingly.

The enhancer observes changes inside the shell and re-reads rows, selection, sort, page, query, and expansion state. Update `groupBy.expand` and `rowDetails.expand` to open or close mounted disclosures by group name or row key. Pass an empty list to collapse them. Hosts do not need to call `off()`/`init()` after a re-render. Set `observe={false}` (Django: `observe=False`) to opt out. Calling `off(shell)` disconnects the observer and restores enhancement changes. Calling `init` or `off` repeatedly is safe. Keep the shell mounted while updating its contents to preserve search focus and caret.

These props are supported by the React and Django renderers. The static HTML reference uses the corresponding shell attributes and elements.

| Prop | Type | Default | Rendered output |
| --- | --- | --- | --- |
| `select` | key array | `[]` | `data-selected-keys`, row `data-selected`, checked inputs |
| `searchLabel` | string | `"Search"` | Search label |
| `searchLabelHidden` | boolean | `false` | Screen reader only label class |
| `searchDebounce` | milliseconds | `0` | `data-search-debounce` |
| `searchQuery` | string | `""` | `data-search-query`, input value |
| `noResults` | content slot | `"No matching rows."` | Search empty state |
| `itemLabel` | `{ singular, plural }` | `{ item, items }` | Item label data attributes and summary |
| `toolbar` | content slot | `null` | Controls beside search |
| `observe` | boolean | `true` | `data-observe="false"` when disabled |

`paginate.showStepOptions` is optional; when omitted, both renderers show the selector only if the total exceeds the smallest page-size option. `loading` renders `aria-busy="true"` on the shell. In Django, pass a safe rendered fragment to `toolbar` for markup; ordinary strings are escaped.

`searchQuery` is a host-controlled query: update it to clear or replace the field. The enhancer leaves active typing alone when the host repeats the last emitted query. `searchDebounce` delays typing events by that many milliseconds; Enter emits immediately. Its default `0` preserves immediate search. `searchLabel` defaults to “Search”; `searchLabelHidden` visually hides it while preserving the accessible name. `placeholder` covers an empty dataset, while `noResults` covers an empty search. `itemLabel={{ singular: 'state', plural: 'states' }}` changes the summary and live announcement. The rows-per-page selector is hidden when the total is at or below the smallest page-size choice; set `paginate.showStepOptions` explicitly to override this. `loading` adds `aria-busy="true"` to the shell. Pass `toolbar` with host-rendered controls such as filters or bulk actions; it appears beside search and remains visible without enhancement. The **Backend Search and Pagination** stories demonstrate the event protocol in React and Django.

Rows can set `cellProps` by column key, with `rowSpan`, `colSpan`, `backgroundColor`, and `color`. A row can set `rowProps.backgroundColor` and `rowProps.color`; columns can set `backgroundColor`, `color`, `headerBackgroundColor`, and `headerColor`. You can also apply USX `bg-*` and `text-*` utility classes through `rowProps.className`, column `className` or `headerClassName`, and `cellProps[key].className`. Row classes color the whole row, including its cells. Cell classes take precedence over column classes of the same color family, followed by row classes. Utility colors use `!important`, so they also override inline colors. Spans are clamped to the visible leaf columns and the current group or page. Covered cells are omitted automatically.

Set `align: 'center'` on a column to center text, buttons, avatars, or other compact content horizontally while retaining cell padding and top alignment. Add `verticalAlign: 'middle'` to center it vertically too. `cellProps[columnKey]` can override either setting for a particular row. In compound mode, use `<DataTable.Cell align="center" verticalAlign="middle">`. Selection checkboxes and radios are centered both ways by default; set `selectionVerticalAlign="top"` to keep them at the padded top of tall rows. Their labels remain accessible through input names while the visible controls use a fixed hit area.

For grouped rows with multiple cells, pass `groupBy={{ property, columns, values }}`. `columns` defines the group-row cells; the first contains the disclosure button, and the others can show totals. Set `groupBy.headers` to show a separate top header band with broader labels, so it need not repeat the group-row labels. The spans in each set must add up to the number of visible data columns. `groupBy.rowClassName` applies classes, including `bg-*` and `text-*`, across the whole group row. `values` maps each group key to values by group column key; each value can also be `{ value, backgroundColor, color }`. Regular table `columns` can be nested for additional header levels. `GroupedRows` shows regional case totals; `GroupedMatrix` shows grant outcomes by agency and program.

## Django and static HTML

```django
{% load usx_components %}
{% data_table caption="State admissions" columns=columns data=rows searchable=True paginate=page_options %}{% enddata_table %}
```

Load `@solexllc/usx/js/start` on the page, or call `dataTable.init(root)` from `@solexllc/usx/js/data-table` after inserting markup. The enhancer observes updates within the shell by default. `data-table.html` shows the static markup contract. Django accepts `rowDetailField` for detail content and built-in aggregate names for footer values. React render callbacks produce cell and detail markup during rendering; they do not provide interaction behavior.

For server-provided rows in Django, pass a `paginate` dict containing `currentPage`, `pageSize`, and `totalCount`. Listen for the same events on the table shell, then re-render its contents with the new rows and state. For `toolbar`, pass a safe rendered fragment or plain text; ordinary strings are escaped by Django.

The HTML story shows the static reference. React and Django snapshot boards have matching play checks.
