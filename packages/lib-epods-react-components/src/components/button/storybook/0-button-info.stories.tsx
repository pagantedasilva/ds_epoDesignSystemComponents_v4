import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { Button } from '../../..';
import { Provider as StyletronProvider } from 'styletron-react';
import { Client as Styletron } from 'styletron-engine-atomic';
import DocButton from '../doc';
export const engine = new Styletron({ prefix: 'epo-button-' });

export default {
	title: 'Button',
	component: Button,
};

storiesOf('Doc|Basics|Button', module)
	.addParameters({
		info: {
			disable: false,
			propTables: [DocButton],
			inline: true,
			source: false,
			text: `
		export const Demo = () => {
			return (
				<Button>Primary</Button>
			);
		};`,
		},
	})
	.add('Button info', () => (
		<StyletronProvider value={engine}>
			<Button>Primary</Button>
		</StyletronProvider>
	));
