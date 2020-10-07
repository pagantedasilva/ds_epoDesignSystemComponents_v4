import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { Button } from '../../..';
import { Provider as StyletronProvider } from 'styletron-react';
import { engine } from './0-button-info.stories';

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
		<Button disabled theme="minimal">
			Minimal
		</Button>{' '}
		<Button disabled theme="bluebrand">
			bluebrand
		</Button>{' '}
		<Button disabled iconBefore="edit" />
	</StyletronProvider>
));
