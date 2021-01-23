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
				<EpoProgressBar value={40} />
			);
		};`,
		},
	})
	.add('Progress Bar Spacing', () => (
		<>
			<ProgressBar value={40} spacing="mx-xl" />
		</>
	));
