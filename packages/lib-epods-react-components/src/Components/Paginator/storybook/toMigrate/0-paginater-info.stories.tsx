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
				<Pagination height="10rem" width="20rem"/>
			);
		};`,
		},
	})
	.add('Pagination info', () => {
		return (
			<>
				<Pagination />
			</>
		);
	});
