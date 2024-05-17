import { useState } from 'react';

import Fuse from 'fuse.js';
import Highlighter from 'react-highlight-words';

export const useHighlighterFilter = (items, keys) => {
	const [query, setQuery] = useState('');

	const options = {
		includeScore: true,
		keys: keys,
	};
	const fuse = new Fuse(items, options);

	const results = fuse.search(query);
	const itemResults = query ? results.map(result => result.item) : items;

	function handleOnSearch({ currentTarget = {} }: any) {
		const { value } = currentTarget;
		setQuery(value);
	}

	return {
		handleOnSearch,
		itemResults,
		Highlighter,
		setQuery,
		query
	}
}