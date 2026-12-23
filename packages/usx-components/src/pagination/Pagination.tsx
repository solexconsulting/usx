import React from 'react';
import ClassNames from 'classnames';
import PaginationNavigation from '../pagination-navigation/PaginationNavigation';
import PaginationStepOptions from '../pagination-step-options/PaginationStepOptions';
import PaginationSummary from '../pagination-summary/PaginationSummary';
import PaginationContainer from './container/PaginationContainer';

export interface PaginationProps {
  renderPart?: 'navigation' | 'step-options' | 'summary';
  initialPage?: number;
  initialPageSize?: number;
  currentPage?: number;
  pageSize?: number;
  pageSizeOptions?: number[];
  stepOptionsLabel?: string;
  stepOptionsId: string;
  totalItems?: number;
  unbounded?: boolean;
  ariaLabel?: string;
  prevLabel?: string;
  nextLabel?: string;
  itemLabel?: { singular: string; plural: string };
  showStepOptions?: boolean;
  showSummary?: boolean;
  hideLinkText?: boolean;
  arrowsOnly?: boolean;
  pageUrlPrefix?: string;
  className?: string;
}

export default function Pagination({
  renderPart,
  initialPage = 1,
  initialPageSize = 10,
  currentPage: page,
  pageSize: size,
  pageSizeOptions = [10, 25, 50, 100],
  stepOptionsLabel = 'Items per page',
  stepOptionsId,
  totalItems,
  unbounded = false,
  ariaLabel = 'Pagination',
  prevLabel = 'Previous',
  nextLabel = 'Next',
  itemLabel = { singular: 'item', plural: 'items' },
  showStepOptions,
  showSummary = true,
  hideLinkText = true,
  arrowsOnly = false,
  pageUrlPrefix,
  className = '',
}: PaginationProps) {
  const currentPage = page ?? initialPage;
  const pageSize = size ?? initialPageSize;

  const totalPages =
    totalItems !== undefined && !unbounded
      ? Math.max(1, Math.ceil(totalItems / pageSize))
      : undefined;

  // showSummary defaults to true when totalItems is provided
  const displaySummary = showSummary !== undefined ? showSummary : totalItems !== undefined;
  const displayStepOptions = showStepOptions ??
    (totalItems === undefined || totalItems > Math.min(...pageSizeOptions));
  const summaryLabel = totalItems === 1 ? itemLabel.singular : itemLabel.plural;

  const classes = ClassNames('usx-pagination', className);

  const navigation = (
    <PaginationNavigation
      currentPage={currentPage}
      totalPages={totalPages}
      pageSize={pageSize}
      totalItems={totalItems}
      ariaLabel={ariaLabel}
      prevLabel={prevLabel}
      nextLabel={nextLabel}
      hideLinkText={hideLinkText}
      arrowsOnly={arrowsOnly}
      pageUrlPrefix={pageUrlPrefix}
    />
  );
  const stepOptions = (
    <PaginationStepOptions
      pageSize={pageSize}
      pageSizeOptions={pageSizeOptions}
      label={stepOptionsLabel}
      id={stepOptionsId}
    />
  );
  const summary = typeof totalItems === 'number' ? (
    <PaginationSummary
      currentPage={currentPage}
      pageSize={pageSize}
      totalItems={totalItems}
      itemLabel={summaryLabel}
    />
  ) : null;

  if (renderPart === 'navigation') return navigation;
  if (renderPart === 'step-options') return displayStepOptions ? stepOptions : null;
  if (renderPart === 'summary') return summary;

  return (
    <div className={classes} data-usx-pagination-page-size={pageSize}>
      <PaginationContainer
        summary={displaySummary ? summary : null}
        navigation={navigation}
        stepOptions={displayStepOptions ? stepOptions : null}
      />
    </div>
  );
}
