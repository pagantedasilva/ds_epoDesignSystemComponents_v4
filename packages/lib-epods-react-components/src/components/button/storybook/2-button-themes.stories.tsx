import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { Button } from '../../..';
import { Provider as StyletronProvider } from 'styletron-react';
//import { host } from 'storybook-host';
import { engine } from './1-button-base.stories';

export default {
	title: 'Button',
	component: Button,
};

storiesOf('Button', module)
	.addParameters({
		info: { disable: false, propTables: [Button], inline: false },
	})
	.add('Button themes', () => (
		<StyletronProvider value={engine}>
			<Button>Primary</Button>
			<Button theme="secondary">Secondary</Button>
			<Button theme="tertiary">Tertiary</Button>
			<Button theme="minimal">Minimal</Button>
			<Button theme="bluebrand">bluebrand</Button>
		</StyletronProvider>
	));
