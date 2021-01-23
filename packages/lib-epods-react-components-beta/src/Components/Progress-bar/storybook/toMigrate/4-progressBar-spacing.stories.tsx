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
				<EpoProgressBar value={40} />
			);
		};`,
		},
	})
	.add('Progress Bar Spacing', () => (
		<StyletronProvider value={engine}>
			<ProgressBar value={40} spacing="mx-xl" />
		</StyletronProvider>
	));
