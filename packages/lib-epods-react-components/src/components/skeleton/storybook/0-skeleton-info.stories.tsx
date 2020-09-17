import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Client as Styletron } from 'styletron-engine-atomic';
export const engine = new Styletron({ prefix: 'epo-skeleton-' });
import { DocSkeleton } from '../doc';
import { Skeleton } from '..';

export default {
	title: 'Skeleton',
};
storiesOf('Overlays/Skeleton', module)
	.addParameters({
		info: {
			disable: false,
			propTables: [DocSkeleton],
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
	.add('Skeleton info', () => {
		return (
			<StyletronProvider value={engine}>
				<Skeleton height="100px" width="200px" />
			</StyletronProvider>
		);
	});
