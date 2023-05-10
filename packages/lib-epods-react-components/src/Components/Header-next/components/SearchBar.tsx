import React, { KeyboardEvent } from 'react';
import { Input } from '../../Input';

function SearchBar({ onSearchType }: { onSearchType?: (event: React.KeyboardEvent<HTMLInputElement>) => void }) {
    const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
        if (onSearchType) {
            onSearchType(event);
        }
    };

    // hint: https://www.w3.org/WAI/ARIA/apg/example-index/landmarks/search.html
    return <form role="search" aria-label="global search">
        <Input
            clearable
            placeholder="Search"
            aria-label="search text"
            iconBefore="search"
            className="w-22-24 mr-m"
            onKeyDown={onKeyDown}
        />
    </form>

}

export default SearchBar;