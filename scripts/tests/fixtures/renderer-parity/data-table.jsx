export default [{
  component: 'data-table',
  cases: [
    {
      label: 'searchable without initial query',
      props: {
        id: 'search-table',
        caption: 'Search results',
        columns: [{ key: 'name', header: 'Name' }],
        data: [{ id: 1, name: 'North' }],
        searchable: true,
      },
    },
    {
      label: 'server-provided page and search query',
      props: {
        id: 'server-table',
        caption: 'Server results',
        columns: [{ key: 'name', header: 'Name' }],
        data: [{ id: 15, name: 'North' }, { id: 16, name: 'Northeast' }],
        searchable: true,
        searchQuery: 'north',
        paginate: { currentPage: 8, pageSize: 2, pageSizeOptions: [2, 4], totalCount: 1000 },
      },
    },
  ],
}];
