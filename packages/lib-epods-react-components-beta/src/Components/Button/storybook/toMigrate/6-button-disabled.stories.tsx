import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { Button } from '../';
import { Provider as StyletronProvider } from 'styletron-react';
import { Client as Styletron } from 'styletron-engine-atomic';
const engine = new Styletron({ prefix: 'epo-bt-disabled-' });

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
		<Button disabled iconBefore="edit" ariaLabel="action_name" />
	</StyletronProvider>
));
