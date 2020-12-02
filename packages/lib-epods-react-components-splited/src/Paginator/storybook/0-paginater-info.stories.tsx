import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Client as Styletron } from 'styletron-engine-atomic';
export const engine = new Styletron({ prefix: 'epo-Pagination-' });
import { DocPagination } from '../doc';
import { Pagination } from '..';

export default {
	title: 'Pagination',
};
storiesOf('Experimental/Pagination', module)
	.addParameters({
		info: {
			disable: false,
			propTables: [DocPagination],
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
			<StyletronProvider value={engine}>
				<Pagination />
			</StyletronProvider>
		);
	});
