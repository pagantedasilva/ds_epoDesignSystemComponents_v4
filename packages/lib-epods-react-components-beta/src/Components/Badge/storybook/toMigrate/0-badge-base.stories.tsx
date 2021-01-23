import React from 'react';
import { storiesOf } from '@storybook/react';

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
