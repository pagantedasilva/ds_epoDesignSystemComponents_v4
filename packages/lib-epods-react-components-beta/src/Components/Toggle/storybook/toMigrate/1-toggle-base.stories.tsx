import React from 'react';
import { storiesOf } from '@storybook/react';
import ToggleExample from './ToggleExample';

export default {
	title: 'Toggle',
};

//let expanded = false;
storiesOf('Form/Toggle', module)
	.addParameters({
		info: {
			disable: false,
			propTables: [],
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
	.add('Toggle', () => (
			<div style={{ width: '40%' }}>
				<ToggleExample checkmarkType="toggle" type="yesno" text="Toggle" />
			</div>
	));
