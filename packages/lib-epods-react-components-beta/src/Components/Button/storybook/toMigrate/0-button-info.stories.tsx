import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { Button } from '../';
import DocButton from '../doc';
import { Provider as StyletronProvider } from 'styletron-react';
import { Client as Styletron } from 'styletron-engine-atomic';
const engine = new Styletron({ prefix: 'epo-bt-info-' });

export default {
	title: 'Button',
	component: Button,
};

storiesOf('Basics/Button', module)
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
	.add('Button', () => (
		<StyletronProvider value={engine}>
			<Button className="manu">Primary</Button>
		</StyletronProvider>
	));
