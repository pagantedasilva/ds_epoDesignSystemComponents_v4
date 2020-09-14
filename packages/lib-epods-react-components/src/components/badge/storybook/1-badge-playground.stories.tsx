import React from 'react';
import { storiesOf } from '@storybook/react';
import { select } from '@storybook/addon-knobs';
import { Provider as StyletronProvider } from 'styletron-react';
import { Client as Styletron } from 'styletron-engine-atomic';
import { Badge } from '../index';
import DocBadge from '../doc';

export const engine = new Styletron({ prefix: 'epo-badge-' });
export const Colors = ['red', 'green', 'primary'];

export default {
	title: 'Badge',
};

storiesOf('Information/Badge/Examples', module)
	.addParameters({
		info: {
			propTables: [DocBadge],
		},
	})
	.add('Badge playground', () => (
		<StyletronProvider value={engine}>
			<Badge color={select('color', Colors, 'red')}>100</Badge>
		</StyletronProvider>
	));
