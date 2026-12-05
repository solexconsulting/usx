import React, { useId } from 'react';
import classnames from 'classnames';
import { TableContext } from './TableContext';
import type { TableContextValue } from './TableContext';
import TableHead from './TableHead';
import TableBody from './TableBody';
import TableFoot from './TableFoot';
import TableRow from './TableRow';
import TableCell from './TableCell';
import TableGroup from './TableGroup';
import { leafColumns } from './columns';
import Input from '../input/Input';
import Pagination from '../pagination/Pagination';
import type {
  GroupBy, PaginateConfig, Responsive, RowDetails, RowKey, SelectionMode,
  SortState, TableColumn, TableRowData, VerticalAlign,
} from './types';

export type {
  Align, Aggregate, CellOptions, GroupBy, GroupColumn, GroupByConfig,
  PaginateConfig, Responsive, RowOptions, RowDetails, RowDetailsConfig,
  RowKey, SelectionMode, SortDirection, SortState, TableColumn, TableRowData,
  VerticalAlign,
} from './types';

function Caption({ className = '', children, ...rest }: React.HTMLAttributes<HTMLTableCaptionElement>) {
  return <caption className={classnames('usx-data-table__caption', className)} {...rest}>{children}</caption>;
}

// DataTable renders the complete initial DOM. @solexllc/usx/js/data-table owns every interaction.
export interface TableProps extends Omit<React.TableHTMLAttributes<HTMLTableElement>, 'children' | 'placeholder' | 'onSelect'> {
  columns?: TableColumn[];
  data?: TableRowData[];
  primaryKey?: string;
  striped?: boolean;
  borderless?: boolean;
  compact?: boolean;
  scrollable?: boolean;
  height?: string;
  responsive?: Responsive;
  stickyHeader?: boolean;
  stickyFirstColumn?: boolean;
  caption?: React.ReactNode;
  searchable?: boolean;
  searchPlaceholder?: string;
  searchLabel?: string;
  searchLabelHidden?: boolean;
  searchDebounce?: number;
  searchQuery?: string;
  sortable?: boolean;
  /** Rendered sort state. Clicks emit usx:data-table:sort for a host to re-render. */
  sort?: SortState | null;
  selectionMode?: SelectionMode;
  selectionPosition?: 'left' | 'right';
  selectionVerticalAlign?: VerticalAlign;
  /** Complete selected key set, including keys on other host-provided pages. */
  select?: RowKey[] | null;
  allowSelectAll?: boolean;
  disabled?: RowKey[];
  /** Emit usx:data-table:row-activate for clicks and Enter/Space on rows. */
  clickableRows?: boolean;
  groupBy?: GroupBy;
  rowDetails?: RowDetails;
  showFooter?: boolean;
  paginate?: boolean | PaginateConfig;
  /** Emit usx:data-table:more when the sentinel enters the viewport. */
  infinite?: boolean;
  loading?: boolean;
  placeholder?: React.ReactNode;
  noResults?: React.ReactNode;
  itemLabel?: { singular: string; plural: string };
  /** Host controls displayed beside the search field. */
  toolbar?: React.ReactNode;
  /** Observe host updates inside the existing shell. Defaults to true. */
  observe?: boolean;
  children?: React.ReactNode;
  extraAttributes?: Record<string, unknown>;
}

/** Data-driven table with a compound markup escape hatch. */
function DataTable({
  id: idProp,
  columns = [],
  data = [],
  primaryKey = 'id',
  striped = false,
  borderless = false,
  compact = false,
  scrollable = false,
  height,
  responsive = false,
  stickyHeader = false,
  stickyFirstColumn = false,
  caption,
  searchable = false,
  searchPlaceholder = 'Search table',
  searchLabel = 'Search',
  searchLabelHidden = false,
  searchDebounce = 0,
  searchQuery,
  sortable: sortableAll = false,
  sort: initialSort,
  selectionMode = null,
  selectionPosition = 'left',
  selectionVerticalAlign = 'middle',
  select: initialSelection,
  allowSelectAll = true,
  disabled = [],
  clickableRows = false,
  groupBy,
  rowDetails,
  showFooter = false,
  paginate,
  infinite = false,
  loading = false,
  placeholder = 'No rows to display',
  noResults = 'No matching rows.',
  itemLabel = { singular: 'item', plural: 'items' },
  toolbar,
  observe = true,
  className = '',
  children,
  extraAttributes,
  ...props
}: TableProps) {
  const generatedId = useId();
  const id = idProp ?? `usx-data-table-${generatedId}`;
  const resolveColumns = (items: TableColumn[]): TableColumn[] => items.map((column) => ({
    ...column,
    ...(column.columns?.length
      ? { columns: resolveColumns(column.columns) }
      : sortableAll ? { sortable: column.sortable !== false } : {}),
  }));
  const resolvedColumns = sortableAll ? resolveColumns(columns) : columns;
  const groupConfig = typeof groupBy === 'object' && groupBy !== null ? groupBy : null;
  const groupKey = typeof groupBy === 'string' ? groupBy : groupConfig?.property;
  const groups = groupKey ? [...data.reduce((map, row) => {
    const key = String(row[groupKey] ?? '__ungrouped__');
    if (!map.has(key)) map.set(key, []);
    map.get(key)!.push(row);
    return map;
  }, new Map<string, TableRowData[]>())].map(([key, rows]) => ({ key, rows })) : null;
  const expandedGroups = new Set<string>(groupConfig?.expand
    ? groupConfig.expand.map(String)
    : groupConfig?.defaultExpanded === false ? [] : groups?.map(({ key }) => key) || []);
  const detailConfig = rowDetails && typeof rowDetails === 'object' ? rowDetails : null;
  const pageConfig: PaginateConfig = paginate === true ? {} : paginate || {};
  const pageSize = pageConfig.pageSize || 10;
  const pageSizeOptions = pageConfig.pageSizeOptions ?? [pageSize, 10, 25, 50].filter((value, index, list) => list.indexOf(value) === index);
  const totalItems = pageConfig.totalCount ?? data.length;
  const showStepOptions = pageConfig.showStepOptions ?? (totalItems > Math.min(...pageSizeOptions));
  const totalCols = leafColumns(resolvedColumns).length + Number(!!selectionMode) + Number(!!rowDetails);
  const contextValue: TableContextValue = {
    id, columns: resolvedColumns, data, primaryKey,
    selectionMode, selectionPosition, selectionVerticalAlign,
    selectedKeys: new Set((initialSelection || []).map(String)), allowSelectAll, paginated: !!paginate, disabled, clickableRows,
    groupBy, groupColumns: groupConfig?.columns || [],
    groupHeaders: groupConfig?.headers || groupConfig?.columns || [],
    groupValues: groupConfig?.values || {},
    groups, expandedGroups, expandedRows: new Set(detailConfig?.expand || []),
    rowDetails, responsive, totalCols, placeholder, searchQuery: searchQuery ?? '', infinite, loading,
  };
  const tableClasses = classnames(
    'usa-table', 'usx-data-table',
    striped && 'usx-data-table--striped', borderless && 'usx-data-table--borderless',
    compact && 'usx-data-table--compact', stickyHeader && 'usx-data-table--sticky-header',
    responsive === 'stack' && 'usx-data-table--stacked',
    responsive === 'stack-header' && 'usx-data-table--stacked-header',
    stickyFirstColumn && 'usx-data-table--sticky-first-col', className,
  );
  const table = <table id={id} className={tableClasses} {...props}>
    {caption && <Caption>{caption}</Caption>}
    {children || <><TableHead /><TableBody />{showFooter && <TableFoot />}</>}
  </table>;

  return <TableContext.Provider value={contextValue}>
    <div className="usx-data-table-shell" data-usx-data-table
      data-searchable={searchable || undefined} data-paginate={!!paginate || undefined}
      data-page-size={paginate ? pageSize : undefined}
      data-current-page={pageConfig.currentPage}
      data-initial-sort-key={initialSort?.direction ? initialSort.key || undefined : undefined}
      data-initial-sort-direction={initialSort?.direction || undefined}
      data-total-count={pageConfig.totalCount} data-infinite={infinite || undefined}
      data-selected-keys={JSON.stringify((initialSelection || []).map(String))}
      data-search-query={searchable ? searchQuery ?? '' : undefined}
      data-search-debounce={searchable ? Math.max(0, searchDebounce) : undefined}
      data-item-singular={itemLabel.singular} data-item-plural={itemLabel.plural}
      data-observe={observe ? undefined : 'false'} aria-busy={loading ? 'true' : undefined}
      {...extraAttributes}>
      {(searchable || toolbar) && <div className={classnames('usx-data-table__toolbar', toolbar && 'usx-data-table__toolbar--host')}>
        {searchable && <Input id={`${id}-search`} label={searchLabel} screenReaderOnlyLabel={searchLabelHidden} formGroup={true} formGroupClassName="width-full" placeholder={searchPlaceholder} defaultValue={searchQuery ?? ''} />}
        {toolbar && <div className="usx-data-table__toolbar-controls" role="group" aria-label="Table controls">{toolbar}</div>}
      </div>}
      {scrollable || height ? <div className="usx-data-table-container--scrollable" tabIndex={0}
        style={height ? { maxHeight: height, overflow: 'auto' } : undefined}>{table}</div> : table}
      {searchable && <p className="usx-data-table__empty" role="status" hidden={data.length > 0 || !searchQuery}>{noResults}</p>}
      {!!paginate && <Pagination className="usx-data-table__pagination" currentPage={pageConfig.currentPage ?? 1} pageSize={pageSize}
        totalItems={totalItems}
        pageSizeOptions={pageSizeOptions}
        showStepOptions={showStepOptions} showSummary={pageConfig.showSummary !== false}
        itemLabel={totalItems === 1 ? itemLabel.singular : itemLabel.plural}
        stepOptionsId={`${id}-page-size`} ariaLabel={`${typeof caption === 'string' ? caption : 'Data table'} pages`} />}
    </div>
  </TableContext.Provider>;
}

export default Object.assign(DataTable, {
  Head: TableHead, Body: TableBody, Foot: TableFoot,
  Row: TableRow, Cell: TableCell, Group: TableGroup, Caption,
});
