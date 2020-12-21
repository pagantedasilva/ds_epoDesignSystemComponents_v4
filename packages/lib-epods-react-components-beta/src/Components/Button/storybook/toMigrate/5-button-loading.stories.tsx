import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { Button } from '../';
import { Provider as StyletronProvider } from 'styletron-react';
import { Client as Styletron } from 'styletron-engine-atomic';
const engine = new Styletron({ prefix: 'epo-bt-loading-' });

export default {
	title: 'Button',
	component: Button,
};

storiesOf('Basics/Button', module).add('Button loading', () => (
	<StyletronProvider value={engine}>
		<Button isLoading={true}>Button</Button>
		<Button isLoading={true} ariaLabel="Loading" />
	</StyletronProvider>
));
