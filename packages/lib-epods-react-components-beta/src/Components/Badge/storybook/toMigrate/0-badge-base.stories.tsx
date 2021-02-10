import React from 'react';
import { storiesOf } from '@storybook/react';

import { Badge } from '../../';

export default {
	title: 'Badge',
};

storiesOf('Information/Badge', module)
	.add('Badge', () => (
		<>
			<Badge className="mr-l" theme="red">5</Badge> 
			<Badge className="mr-l" theme="green">20</Badge> 
			<Badge className="mr-l" theme="grey">400</Badge>
			<Badge >5000</Badge>
		</>
	));
