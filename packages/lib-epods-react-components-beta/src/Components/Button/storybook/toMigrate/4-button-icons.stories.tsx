import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { Button } from '../../';

export default {
	title: 'Button',
	component: Button,
};

storiesOf('Basics/Button', module).add('Button icons', () => (
	<>
		<Button spacing="mr-s" iconBefore="warning">
			Before
		</Button>
		<Button spacing="mr-s" iconAfter="check">
			After
		</Button>
		<Button spacing="mr-s" iconBefore="edit" aria-label="action_name" />
	</>
));
