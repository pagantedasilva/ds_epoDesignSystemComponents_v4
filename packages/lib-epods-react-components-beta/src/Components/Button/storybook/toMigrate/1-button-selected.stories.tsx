import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { Button } from '../';
import { Provider as StyletronProvider } from 'styletron-react';
import { Client as Styletron } from 'styletron-engine-atomic';
const engine = new Styletron({ prefix: 'epo-bt-selected-' });

export default {
	title: 'Button',
	component: Button,
};

storiesOf('Basics/Button', module).add('Button selected', () => (
	<StyletronProvider value={engine}>
		<Button isSelected>Primary</Button>
	</StyletronProvider>
));
