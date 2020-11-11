import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { ProgressBar } from '../../..';
import { DocProgressBar } from '../doc';
import { engine } from './1-progressBar-base.stories';

export default {
	title: 'ProgressBar',
};

storiesOf('Doc|Information', module)
	.addParameters({
		info: {
			disable: false,
			propTables: [DocProgressBar],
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
