"""Prepare Pagination markup from the same page inputs as React."""

from .core.component import Component


def page_items(current: int, total: int | None) -> list[dict]:
    if total is None:
        if current <= 3:
            numbers = [*range(1, current + 2), None]
        else:
            numbers = [1, None, current - 1, current, current + 1, None]
    elif total <= 1:
        return []
    elif total <= 7:
        numbers = list(range(1, total + 1))
    elif current < 5:
        numbers = [1, 2, 3, 4, 5, None, total]
    elif current > total - 4:
        numbers = [1, None, *range(total - 4, total + 1)]
    else:
        numbers = [1, None, current - 1, current, current + 1, None, total]
    return [{'type': 'ellipsis' if number is None else 'page', 'page': number} for number in numbers]


class PaginationComponent(Component):
    name = 'pagination'
    template = 'pagination/pagination.django.html'
    props_file = 'pagination/config.json'

    def get_context(self, props: dict) -> dict:
        page = props.get('currentPage') or props.get('initialPage') or 1
        size = props.get('pageSize') or props.get('initialPageSize') or 10
        total = props.get('totalItems')
        total_pages = None
        if total is not None and not props.get('unbounded'):
            total_pages = max(1, (total + size - 1) // size)

        choices = props.get('pageSizeOptions', [10, 25, 50, 100])
        show_steps = props.get('showStepOptions')
        if show_steps is None:
            show_steps = total is None or total > min(choices, default=float('inf'))
        labels = props.get('itemLabel', {'singular': 'item', 'plural': 'items'})

        return {
            **props,
            'currentPage': page,
            'pageSize': size,
            'totalItems': total,
            'totalPages': total_pages,
            'unbounded': total_pages is None,
            'pages': page_items(page, total_pages),
            'showStepOptions': show_steps,
            'itemLabel': labels['singular' if total == 1 else 'plural'],
        }
