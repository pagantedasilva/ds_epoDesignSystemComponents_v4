import React from 'react';
import { storiesOf } from '@storybook/react';
import { select } from '@storybook/addon-knobs';
import { Provider as StyletronProvider } from 'styletron-react';
import { Badge } from '../index';
import DocBadge from '../doc';

import {engine} from './0-badge-base.stories'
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
