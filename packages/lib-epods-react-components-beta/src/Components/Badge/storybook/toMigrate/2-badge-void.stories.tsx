import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Badge } from '../../';

export default {
	title: 'Badge',
};

storiesOf('Information/Badge', module)
	.add('Badge void', () => (
		<>
			<Badge color="red" spacing="m-l" />
			<Badge color="green" spacing="m-l" />
			<Badge color="primary" spacing="m-l" />
		</>
	));
