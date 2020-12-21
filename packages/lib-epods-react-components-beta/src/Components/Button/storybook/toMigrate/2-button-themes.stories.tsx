import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { Button } from '../';
import { Provider as StyletronProvider } from 'styletron-react';
import { Client as Styletron } from 'styletron-engine-atomic';
const engine = new Styletron({ prefix: 'epo-bt-themes-' });

export default {
	title: 'Button',
	component: Button,
};

storiesOf('Basics/Button', module).add('Button themes', () => (
	<StyletronProvider value={engine}>
		<Button>Primary</Button> <Button theme="secondary">Secondary</Button> <Button theme="tertiary">Tertiary</Button>{' '}
		<Button theme="toggle">Toggle</Button>
	</StyletronProvider>
));
