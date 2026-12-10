import React, { useEffect, useRef, useState } from 'react';

function cardsForPage({ page, pageSize }, total) {
  const start = (page - 1) * pageSize;
  return Array.from({ length: Math.min(pageSize, Math.max(0, total - start)) },
    (_, index) => `Record ${start + index + 1}`);
}

export default function BackendResults({ args, renderPager }) {
  const root = useRef(null);
  const [request, setRequest] = useState({ page: args.currentPage, pageSize: args.pageSize });
  const [pending, setPending] = useState(false);

  useEffect(() => {
    const host = root.current;
    let timer;
    const loadPage = (event) => {
      event.preventDefault();
      const detail = event.detail;
      setPending(true);
      clearTimeout(timer);
      // Simulate the host fetching one page from a backend.
      timer = setTimeout(() => {
        setRequest(detail);
        setPending(false);
      }, 120);
    };
    host.addEventListener('usx:pagination:page-change', loadPage);
    return () => {
      clearTimeout(timer);
      host.removeEventListener('usx:pagination:page-change', loadPage);
    };
  }, []);

  const { page, pageSize } = request;
  return (
    <div ref={root} className="pagination-async-example">
      <ul className="usa-card-group" aria-busy={pending}>
        {cardsForPage(request, args.totalItems).map((title) => (
          <li className="usa-card tablet:grid-col-6" key={title}>
            <div className="usa-card__container">
              <div className="usa-card__header"><h3 className="usa-card__heading">{title}</h3></div>
            </div>
          </li>
        ))}
      </ul>
      <div>{renderPager({ ...args, currentPage: page, pageSize })}</div>
    </div>
  );
}
