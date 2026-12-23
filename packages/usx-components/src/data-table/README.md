# DataTable

Use DataTable for interactive datasets and Table for a basic USWDS table. React and Django render complete HTML. Load [USWDS and USX styles](../../../usx/README.md), then initialize `@solexllc/usx/js/data-table` via `js/start` or `dataTable.init(root)` after mounting. DataTable owns sorting, searching, paging, selection and disclosures.

```tsx
<DataTable
  id="admissions"
  caption="State admissions"
  columns={[
    { key: 'name', header: 'State', primary: true, sortable: true },
    { key: 'order', header: 'Order admitted', sortable: true },
  ]}
  data={states}
  searchable
  paginate={{ pageSize: 25, pageSizeOptions: [10, 25, 50] }}
/>
```

```django
{% load usx_components %}
{% data_table id="admissions" caption="State admissions" columns=columns data=rows searchable=True paginate=page_options %}{% enddata_table %}
```

React callbacks render cell and detail content. Django accepts `rowDetailField` and built-in footer aggregates. Pass a rendered fragment for rich `toolbar` markup in Django. See [static markup](data-table.html) and [prop definitions](config.json).

## Host-driven data

For server paging, pass the current rows and `paginate={{ currentPage, pageSize, totalCount }}` or an equivalent Django dictionary. Supplying `totalCount` delegates sorting, filtering and paging to the host. Listen on `.usx-data-table-shell` or a stable ancestor, fetch results and render the updated state.

| Event | `event.detail` |
| --- | --- |
| `usx:data-table:search` | `query` |
| `usx:data-table:sort` | `key`, `direction` |
| `usx:data-table:select` | `selectedKeys`, `added`, `removed` |
| `usx:pagination:page-change` | `page`, `pageSize`. Cancel to handle the [paging request](../pagination/README.md). |
| `usx:data-table:group-toggle` | `group`, `expanded` |
| `usx:data-table:detail-toggle` | `rowKey`, `expanded` |
| `usx:data-table:row-activate` | `rowKey`, `row` when `clickableRows` is enabled |
| `usx:data-table:more` | Request more rows for infinite loading |

Keep the shell mounted to preserve focus and the search caret. The enhancer observes content changes and reconciles rows, `sort`, `select`, page, query and expansion state. Set `observe` to false to opt out and call `init(shell)` after changes. `off(shell)` disconnects observation and restores markup.

- Pass all selected keys in `select`, including off-page selections. Event keys are strings. The header checkbox affects the current page only.
- Set `groupBy.expand` or `rowDetails.expand` to group names or row keys. Pass `[]` to collapse all.
- Use `searchQuery` to clear or replace the query. Repeating the last emitted query preserves active typing. `searchDebounce` delays events in milliseconds. Enter fires immediately. Set `filterable: false` to exclude a column. React columns can supply `searchValue(row)` and `sortValue(row)` for computed values.
- `placeholder` covers empty data and `noResults` covers empty searches. `loading` sets `aria-busy`. Put filters or bulk actions in `toolbar`. Use `searchLabelHidden` to hide the visible label while preserving its accessible name.

## Responsive rows and grouping

Below 480px, `responsive="stack"` places column labels above values. `stack-header` shades the first data cell and omits its repeated label. Use `stackLabel` for custom mobile labels.

- Set `align` and `verticalAlign` on columns or `cellProps[columnKey]`. In compound React markup use `<DataTable.Cell align="center" verticalAlign="middle">`. Selection controls default to centered. Use `selectionVerticalAlign="top"` for tall rows.
- Use `rowProps`, column options or `cellProps[key]` for `backgroundColor`, `color` and `className`. Column headers also accept `headerBackgroundColor`, `headerColor` and `headerClassName`. For `bg-*` and `text-*` utilities, cell overrides column, then row. Utilities override inline colors.
- Set `rowSpan` and `colSpan` in `cellProps`. Spans stop at visible columns and group or page boundaries. Covered cells are omitted.
- Pass `groupBy={{ property, columns, values }}` for group totals. The first cell holds the disclosure. Map each group key to values by column key, optionally using `{ value, backgroundColor, color }`. Add `groupBy.headers` for a separate top band. Spans in each band must cover all visible data columns. Use `groupBy.rowClassName` for group styling and nested table `columns` for multilevel headers.

Table and DataTable share the [theme manifest](../../../usx-theme/src/theme-manifest.js) keys for `table-border`, stripes, sorted headers, columns and indicator colors.
