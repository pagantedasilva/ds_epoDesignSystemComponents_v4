import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { Button } from '../../..';
import { Provider as StyletronProvider } from 'styletron-react';
import { engine } from './0-button-info.stories';

export default {
	title: 'Button',
	component: Button,
};

storiesOf('Button', module)
	.addParameters({
		info: { disable: false, propTables: [Button], inline: false },
	})
	.add('Button sizes', () => (
		<StyletronProvider value={engine}>
			<Button theme="small">Small</Button>
			<Button>Default</Button>
			<Button theme="large">Large</Button>
		</StyletronProvider>
	));
