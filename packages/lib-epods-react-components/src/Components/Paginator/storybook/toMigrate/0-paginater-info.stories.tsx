import React from 'react';
import { storiesOf } from '@storybook/react';

import { Pagination } from '../..';

export default {
	title: 'toMigrate/Pagination',
};
storiesOf('Experimental/Pagination', module)
	.addParameters({
		info: {
			disable: false,
			propTables: [],
			inline: true,
			source: false,
			text: `
		export const Demo = () => {
			return (
				<Pagination height="100px" width="200px"/>
			);
		};`,
		},
	})
	.add('Pagination info', () => {
		return (
			<>
				<h1 style={{ color: 'red' }}>(NOT READY FOR USING)</h1>
				<h2 style={{ color: 'gray' }}>(API may change)</h2>
				<Pagination />
			</>
		);
	});
