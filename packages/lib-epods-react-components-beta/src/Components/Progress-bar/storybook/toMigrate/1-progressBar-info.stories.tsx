import React from 'react';
import { storiesOf } from '@storybook/react';

import { ProgressBar } from '../../';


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
		<>
			<ProgressBar value={40} />
		</>
	));
