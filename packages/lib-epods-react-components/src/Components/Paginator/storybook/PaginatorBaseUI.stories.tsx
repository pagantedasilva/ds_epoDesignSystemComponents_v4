import React from 'react';
import { Pagination } from '..';

export default {
	title: 'Experimental/Pagination',
	component: Pagination,
	argTypes: {},
	parameters: {
		docs: {
			source: {
				// type: 'code' // It shows all code of story not only the button definition
			},
			description: {
				component: '',
			},
		},
	},
};

export const PaginationBaseui = () => {
	return (
		<>
			<h1 style={{ color: 'red' }}>(NOT READY FOR USING)</h1>
			<h2 style={{ color: 'gray' }}>(API may change)</h2>
			<Pagination />
		</>
	);
};
