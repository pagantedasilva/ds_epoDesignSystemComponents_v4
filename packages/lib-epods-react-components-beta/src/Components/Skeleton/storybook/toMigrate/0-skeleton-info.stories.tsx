import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { engine } from '../../../../../.storybook/StyletronEngine';
import { Skeleton } from '../../';

export default {
	title: 'Skeleton',
};
storiesOf('Overlays/Skeleton', module)
	.addParameters({
		info: {
			disable: false,
			propTables: [],
			inline: true,
			source: false,
			text: `
		export const Demo = () => {
			return (
				<Skeleton height="100px" width="200px"/>
			);
		};`,
		},
	})
	.add('Skeleton', () => {
		return (
			<StyletronProvider value={engine}>
				<Skeleton height="100px" width="200px" />
			</StyletronProvider>
		);
	});
