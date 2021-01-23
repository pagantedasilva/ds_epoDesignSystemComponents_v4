import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Badge } from '../../';

export default {
	title: 'Badge',
};

storiesOf('Information/Badge', module)
	.add('Badge', () => (
		<>
			<Badge color="red">5</Badge> <Badge color="green">20</Badge> <Badge color="primary">100</Badge>{' '}
		</>
	));
