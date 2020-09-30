import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { ProgressBar as EpoProgressBar } from '../../..';
import { Client as Styletron } from 'styletron-engine-atomic';
import { DocProgressBar } from '../doc';
export const engine = new Styletron({ prefix: 'epo-pbar-' });

export default {
	title: 'ProgressBar',
};

storiesOf('Information/ProgressBar', module)
	.addParameters({
		info: {
			disable: false,
			propTables: [DocProgressBar],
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
			<EpoProgressBar value={40} spacing="space-inset-l" />
		</StyletronProvider>
	));
