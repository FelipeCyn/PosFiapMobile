import { useState, useMemo } from 'react';

export default function useSearch(data, searchFields) {
  const [search, setSearch] = useState('');

  const filteredData = useMemo(() => {
    if (!search.trim()) return data;

    const searchLower = search.toLowerCase();
    return data.filter((item) =>
      searchFields.some((field) =>
        item[field]?.toLowerCase().includes(searchLower)
      )
    );
  }, [data, search, searchFields]);

  return { search, setSearch, filteredData };
}
