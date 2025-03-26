import { useCallback, useState } from 'react';
import { StandardClause } from './types';

export const DEFAULT_MIN_SEARCH_LENGTH = 3;

export const useClauseSearch = (initialClauses: StandardClause[], minSearchLength:number = DEFAULT_MIN_SEARCH_LENGTH) => {
  const [searchText, setSearchText] = useState('');
  const [filteredClauses, setFilteredClauses] = useState(initialClauses);

  const handleSearch = useCallback(
    (input: string) => {
      setSearchText(input);
      if (input.length < minSearchLength) {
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
