---
"@solexllc/usx": major
"@solexllc/usx-react": major
"@solexllc/usx-django": major
"@solexllc/usx-contracts": major
---

Listen for the cancelable `usx:pagination:page-change` event on standalone Pagination and DataTable. It replaces the React callback props and the previous DataTable paging event. URL navigation is still available.

Set `currentPage`, `pageSize`, and `totalItems` on Pagination. Both renderers calculate the page links and summary range from those props. Pass an `itemLabel` object with `singular` and `plural` nouns for a custom summary. The page size selector hides automatically for small result sets.
