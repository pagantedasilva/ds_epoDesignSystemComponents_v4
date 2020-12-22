import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { Button } from '../../';
import { Provider as StyletronProvider } from 'styletron-react';
import { engine } from '../../../../../.storybook/StyletronEngine';

export default {
	title: 'Button',
	component: Button,
};

storiesOf('Basics/Button', module).add('Button disabled', () => (
	<StyletronProvider value={engine}>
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
	</StyletronProvider>
));
