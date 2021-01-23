import React from 'react';
import { storiesOf } from '@storybook/react';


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
			<>
				<Skeleton height="100px" width="200px" />
			</>
		);
	});
