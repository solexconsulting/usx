# Pagination

Render `Pagination` or arrange its Navigation, StepOptions and Summary parts separately. In Django the part tags are `pagination_navigation`, `pagination_step_options` and `pagination_summary`.

Use `@solexllc/usx/js/start` or register the standalone module on a stable ancestor. This example assumes the host provides `results` and `loadResults`.

```js
import pagination from '@solexllc/usx/js/pagination';

pagination.on(results);
results.addEventListener('usx:pagination:page-change', event => {
  event.preventDefault();
  const { page, pageSize } = event.detail;
  loadResults({ page, pageSize });
});
```

The event bubbles and is cancelable. Arrows and page links request a page at the current size. A size change requests page 1. Set `pageUrlPrefix="?page="` for links that work without JavaScript. They navigate unless canceled. Use `#` for event-only links.

- Render the new `currentPage`, `pageSize` and `totalItems` to update `aria-current` and the live summary. Set `itemLabel` to an object with `singular` and `plural` for custom nouns.
- Supply `stepOptionsId` for the page-size selector. It hides when the total is at or below the smallest option unless `showStepOptions` overrides that behavior.
- [DataTable](../data-table/README.md#host-driven-data) emits the same event through its own enhancer. It takes paging values in `paginate` and calls the total `totalCount`.
