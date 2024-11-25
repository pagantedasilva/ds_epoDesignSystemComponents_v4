import { useCallback, useState } from 'react';
import { StandardClause } from './types';

export const useClauseSearch = (initialClauses: StandardClause[]) => {
  const [searchText, setSearchText] = useState('');
  const [filteredClauses, setFilteredClauses] = useState(initialClauses);

  const handleSearch = useCallback(
    (input: string) => {
      setSearchText(input);
      if (!input) {
        setFilteredClauses(initialClauses);
        return;
      }

      const filtered = initialClauses.filter((item) =>
        item.clauses.some((row) => row.title.toLowerCase().includes(input.toLowerCase()))
      );
      setFilteredClauses(filtered);
    },
    [initialClauses]
  );

  return { searchText, filteredClauses, handleSearch };
};
