import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { engine } from '../../../../../.storybook/StyletronEngine';
import { Spinner } from '../..';

export default {
	title: 'Spinner',
	decorators: [],
};
storiesOf('Overlays/Spinner', module)
	.addParameters({
		info: {
			disable: false,
			propTables: [],
			inline: true,
			source: false,
			text: `
		export const Demo = () => {
			return (
				<Spinner />
			);
		};`,
		},
	})
	.add('Spinner', () => {
		return (
			<StyletronProvider value={engine}>
				<Spinner />
			</StyletronProvider>
		);
	});
