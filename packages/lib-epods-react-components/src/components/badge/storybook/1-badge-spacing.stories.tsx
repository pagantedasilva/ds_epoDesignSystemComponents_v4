import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Client as Styletron } from 'styletron-engine-atomic';
import { Badge } from '../index';
import DocBadge from '../doc';

export const engine = new Styletron({ prefix: 'epo-badge-' });

export default {
	title: 'Badge',
};

storiesOf('Information/Badge', module)
	.addParameters({
		info: {
			propTables: [DocBadge],
			text: `
			<Badge color="red">5</Badge>
			<Badge color="green">20</Badge>
			<Badge color="primary">100</Badge>`,
		},
	})
	.add('Badge spacing', () => (
		<StyletronProvider value={engine}>
			<Badge color="red" spacing="space-inset-l">
				5
			</Badge>{' '}
			<Badge color="green">20</Badge> <Badge color="primary">100</Badge>{' '}
		</StyletronProvider>
	));
