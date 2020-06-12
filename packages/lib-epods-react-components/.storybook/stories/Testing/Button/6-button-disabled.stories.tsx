import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { Button } from '../../../../src';
import { Provider as StyletronProvider } from 'styletron-react';
//import { host } from 'storybook-host';
import { engine } from '../../0-Welcome.stories';

export default {
	title: 'Button',
	component: Button,
};

storiesOf('Button', module)
	.addParameters({
		info: { disable: false, propTables: [Button], inline: false },
	})
	.add('Button Disabled', () => (
		<StyletronProvider value={engine}>
			<Button iconBefore="warning" disabled={true}>
				Button
			</Button>
		</StyletronProvider>
	));
