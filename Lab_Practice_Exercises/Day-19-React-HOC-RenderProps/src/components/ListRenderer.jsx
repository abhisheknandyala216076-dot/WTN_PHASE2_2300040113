import { useState } from 'react';

/**
 * Render Props component that manages search/filtering logic
 * and delegates UI rendering to the caller via the `render` function prop.
 */
function ListRenderer({ items, filterKey, placeholder, render }) {
  const [query, setQuery] = useState('');

  const filteredItems = items.filter((item) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return String(item[filterKey] ?? '').toLowerCase().includes(q);
  });

  return (
    <div>
      <input
        type="text"
        className="filter-input"
        placeholder={placeholder || 'Filter items...'}
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      {render({ items: filteredItems, query, totalCount: items.length })}
    </div>
  );
}

export default ListRenderer;
