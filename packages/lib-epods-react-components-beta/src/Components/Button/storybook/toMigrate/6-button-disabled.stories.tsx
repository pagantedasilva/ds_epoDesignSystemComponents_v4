import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { Button } from '../../';

export default {
	title: 'Button',
	component: Button,
};

storiesOf('Basics/Button', module).add('Button disabled', () => (
	<>
		<Button disabled>Primary</Button>{' '}
		<Button disabled theme="secondary">
			Secondary
		</Button>{' '}
		<Button disabled theme="tertiary">
			Tertiary
		</Button>{' '}
		<Button disabled theme="toggle">
			Toggle
		</Button>{' '}
		<Button disabled iconBefore="edit" aria-label="action_name" />
	</>
));
