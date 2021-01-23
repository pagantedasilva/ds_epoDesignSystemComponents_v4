import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { ProgressBar } from '../../';
import { engine } from '../../../../../.storybook/StyletronEngine';

export default {
	title: 'ProgressBar',
};

storiesOf('Information/ProgressBar', module)
	.addParameters({
		info: {
			disable: false,
			propTables: [],
			inline: true,
			source: false,
			text: `
		export const Demo = () => {
			return (
				<ProgressBar value={40} />
			);
		};`,
		},
	})
	.add('ProgressBar', () => (
		<StyletronProvider value={engine}>
			<ProgressBar value={40} />
		</StyletronProvider>
	));
