import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { engine } from '../../../../../.storybook/StyletronEngine';
import { Pagination } from '../..';

export default {
	title: 'Pagination',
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
			<StyletronProvider value={engine}>
				<Pagination />
			</StyletronProvider>
		);
	});
