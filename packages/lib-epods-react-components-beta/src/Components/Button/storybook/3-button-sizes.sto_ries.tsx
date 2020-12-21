import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { Button } from '..';
import { Provider as StyletronProvider } from 'styletron-react';
import { Client as Styletron } from 'styletron-engine-atomic';
const engine = new Styletron({ prefix: 'epo-button-sizes-' });

export default {
	title: 'Button',
	component: Button,
};

storiesOf('Basics/Button', module).add('Button sizes', () => (
	<StyletronProvider value={engine}>
		<Button theme="small">Primary</Button> <Button theme="secondary small">Secondary</Button>{' '}
		<Button theme="tertiary small">Tertiary</Button> <Button theme="minimal small">Minimal</Button>{' '}
		<Button theme="bluebrand small">bluebrand</Button>
		<br />
		<Button>Primary</Button> <Button theme="secondary">Secondary</Button> <Button theme="tertiary">Tertiary</Button>{' '}
		<Button theme="minimal">Minimal</Button> <Button theme="bluebrand">bluebrand</Button>
		<br />
		<Button theme="large">Primary</Button> <Button theme="secondary large">Secondary</Button>{' '}
		<Button theme="tertiary large">Tertiary</Button> <Button theme="minimal large">Minimal</Button>{' '}
		<Button theme="bluebrand large">bluebrand</Button>
	</StyletronProvider>
));
