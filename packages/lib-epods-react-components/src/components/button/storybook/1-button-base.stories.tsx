import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { Button } from '../../..';
import { Provider as StyletronProvider } from 'styletron-react';
//import { host } from 'storybook-host';
import { Client as Styletron } from 'styletron-engine-atomic';
export const engine = new Styletron({ prefix: 'epo-button-' });

export default {
	title: 'Button',
	component: Button,
};

storiesOf('Button', module)
	.addParameters({
		info: { disable: false, propTables: [Button], inline: false },
	})
	.add('Button Base', () => (
		<StyletronProvider value={engine}>
			<Button>Primary</Button>
			<Button isSelected>Primary</Button>
		</StyletronProvider>
	));
