"""Prepare initial Django DataTable markup from the same props as React."""

from __future__ import annotations

import json

from . import data_table_context as helper
from .core.component import Component


def _page_items(current: int, total: int) -> list[dict]:
    if total <= 1:
        return []
    if total <= 7:
        numbers = list(range(1, total + 1))
    elif current < 5:
        numbers = [1, 2, 3, 4, 5, None, total]
    elif current > total - 4:
        numbers = [1, None, *range(total - 4, total + 1)]
    else:
        numbers = [1, None, current - 1, current, current + 1, None, total]
    return [{'type': 'ellipsis' if number is None else 'page', 'page': number} for number in numbers]


# ── DataTableComponent ────────────────────────────────────────────────────────────

class DataTableComponent(Component):
    name = "data-table"
    template = "data-table/data-table.django.html"
    props_file = "data-table/config.json"

    def get_context(self, props: dict) -> dict:
        columns = list(props.get("columns") or [])
        data = list(props.get("data") or [])

        # sortable: True makes each leaf column sortable unless it opts out.
        if props.get("sortable"):
            def enable_sorting(items):
                return [
                    {**column, "columns": enable_sorting(column["columns"])}
                    if column.get("columns") else
                    {**column, "sortable": column.get("sortable") is not False}
                    for column in items
                ]
            columns = enable_sorting(columns)

        # groupBy can be a plain string or {property: str, defaultExpanded: bool}
        group_by_raw = props.get("groupBy")
        default_expanded = True
        if isinstance(group_by_raw, dict):
            default_expanded = group_by_raw.get("defaultExpanded", True)
            group_by = group_by_raw.get("property") or group_by_raw.get("field")
        else:
            group_by = group_by_raw or None

        selection_mode = props.get("selectionMode") or None
        row_details = bool(props.get("rowDetails"))
        table_ctx = helper.build_table_context(
            columns,
            data,
            group_by=group_by,
            selection_mode=selection_mode,
            row_details=row_details,
        )

        selected = [str(key) for key in (props.get('select') or [])]
        enabled = [row for row in data if row.get(props.get('primaryKey') or 'id') not in (props.get('disabled') or [])]
        item_label = props.get('itemLabel') or {'singular': 'item', 'plural': 'items'}
        ctx = {
            **props, **table_ctx, 'serverTotalCount': None,
            'select': selected,
            'searchQuery': props.get('searchQuery') or '',
            'searchLabel': props.get('searchLabel') or 'Search',
            'searchDebounce': max(0, int(props.get('searchDebounce') or 0)),
            'selectedKeysJson': json.dumps(selected, separators=(',', ':')),
            'selectAllChecked': bool(enabled) and all(str(row.get(props.get('primaryKey') or 'id')) in selected for row in enabled),
            'selectAllLabel': 'Select all rows on this page' if props.get('paginate') else 'Select all rows',
            'itemSingular': item_label.get('singular', 'item'),
            'itemPlural': item_label.get('plural', 'items'),
            'noResults': props.get('noResults', 'No matching rows.'),
        }
        leaf_columns = table_ctx['leaf_columns']
        group_columns = (group_by_raw.get('columns') or []) if isinstance(group_by_raw, dict) else []
        group_headers = (group_by_raw.get('headers') or group_columns) if isinstance(group_by_raw, dict) else []
        group_values = group_by_raw.get('values') or {} if isinstance(group_by_raw, dict) else {}
        if table_ctx['groups']:
            groups = []
            for group in table_ctx['groups']:
                cells = []
                for index, column in enumerate(group_columns):
                    raw = group_values.get(group['key'], {}).get(column['key'], group['key'] if index == 0 else '')
                    options = raw if isinstance(raw, dict) else {}
                    cells.append({'column': column, 'value': options.get('value', raw), 'options': options})
                groups.append({**group, 'rows': helper.plan_cells(group['rows'], leaf_columns, props.get('primaryKey') or 'id'), 'groupCells': cells})
            ctx['groups'] = groups
        else:
            ctx['data'] = helper.plan_cells(table_ctx['data'], leaf_columns, props.get('primaryKey') or 'id')
        if isinstance(group_by_raw, dict):
            ctx['groupColumns'] = group_columns
            ctx['groupHeaders'] = group_headers
            ctx['groupRowClassName'] = group_by_raw.get('rowClassName') or ''
        if props.get('paginate'):
            options = props['paginate'] if isinstance(props['paginate'], dict) else {}
            ctx['pageSize'] = int(options.get('pageSize') or 10)
            ctx['currentPage'] = int(options.get('currentPage') or 1)
            ctx['serverTotalCount'] = options.get('totalCount')
            ctx['pageSizeOptions'] = [{'value': size, 'label': str(size)}
                                      for size in options.get('pageSizeOptions', list(dict.fromkeys([ctx['pageSize'], 10, 25, 50])))]
            ctx['totalItems'] = ctx['serverTotalCount'] if ctx['serverTotalCount'] is not None else len(data)
            ctx['totalPages'] = max(1, (ctx['totalItems'] + ctx['pageSize'] - 1) // ctx['pageSize'])
            ctx['pages'] = _page_items(ctx['currentPage'], ctx['totalPages'])
            available_sizes = [item['value'] for item in ctx['pageSizeOptions']]
            ctx['showStepOptions'] = options.get('showStepOptions')
            if ctx['showStepOptions'] is None:
                ctx['showStepOptions'] = ctx['totalItems'] > min(available_sizes, default=float('inf'))
            ctx['showSummary'] = options.get('showSummary', True)
            ctx['itemLabelText'] = ctx['itemSingular'] if ctx['totalItems'] == 1 else ctx['itemPlural']
        if props.get("showFooter"):
            ctx["footerValues"] = helper.compute_footer(table_ctx["leaf_columns"], data)

        # Pass defaultExpanded for grouped stories
        if group_by:
            ctx["defaultExpanded"] = default_expanded

        return ctx
