import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { Button } from '../../';

export default {
	title: 'Button',
	component: Button,
};

storiesOf('Basics/Button', module).add('Button disabled', () => (
	<>
		<Button spacing="mr-s" disabled>
			Primary
		</Button>{' '}
		<Button spacing="mr-s" disabled theme="secondary">
			Secondary
		</Button>{' '}
		<Button spacing="mr-s" disabled theme="tertiary">
			Tertiary
		</Button>{' '}
		<Button spacing="mr-s" disabled theme="toggle">
			Toggle
		</Button>{' '}
		<Button spacing="mr-s" disabled iconBefore="edit" aria-label="action_name" />
	</>
));
