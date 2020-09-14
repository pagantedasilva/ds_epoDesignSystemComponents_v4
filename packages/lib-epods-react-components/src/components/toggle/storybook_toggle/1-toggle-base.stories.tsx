import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import ToggleExample from './ToggleExample';
import { Client as Styletron } from 'styletron-engine-atomic';
import { DocCheckbox as DocToggle } from '../doc';
export const engine = new Styletron({ prefix: 'epo-toggle-' });

export default {
	title: 'Toggle',
};

//let expanded = false;
storiesOf('Form/Toggle', module)
	.addParameters({
		info: {
			disable: false,
			propTables: [DocToggle],
			inline: true,
			source: false,
			text: `
		export const Demo = () => {
			return (
				<ToggleExample checkmarkType="toggle" type="yesno" text="Toggle" />
			);
		};`,
		},
	})
	.add('Toggle info', () => (
		<StyletronProvider value={engine}>
			<div style={{ width: '40%' }}>
				<ToggleExample checkmarkType="toggle" type="yesno" text="Toggle" />
			</div>
		</StyletronProvider>
	));
