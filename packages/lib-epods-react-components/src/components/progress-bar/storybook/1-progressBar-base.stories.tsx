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

<<<<<<< HEAD
storiesOf('Information/ProgressBar', module)
.addParameters({
	info: {
		disable: false,
		propTables: [DocProgressBar],
		inline: true,
		source: false,
		text: `
=======
storiesOf('ProgressBar', module)
	.addParameters({
		info: {
			disable: false,
			propTables: [DocProgressBar],
			inline: true,
			source: false,
			text: `
>>>>>>> 6d726e43b1a4a6827fc84f1189a1c71ab5c62da5
		export const Demo = () => {
			return (
				<EpoProgressBar value={40} />
			);
		};`,
		},
	})
	.add('Progress Bar Base', () => (
		<StyletronProvider value={engine}>
			<EpoProgressBar value={40} />
		</StyletronProvider>
	));
