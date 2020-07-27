import React from 'react';
import { storiesOf } from '@storybook/react';

//import { Toggle as EpoToggle } from '../../src/index';
import { Provider as StyletronProvider } from 'styletron-react';
import ToggleExample from './ToggleExample';

import { engine } from './1-toggle-base.stories';
import { boolean, select, text, number } from '@storybook/addon-knobs';

export default {
	title: 'Toggle',
};

//let expanded = false;
storiesOf('Toggle', module)
	.addParameters({
		info: { disable: false, propTables: [ToggleExample], inline: true },
	})
	.add('Toggle-Checkbox Playground', () => (
		<StyletronProvider value={engine}>
			<div style={{ width: '40%' }}>
				<ToggleExample
					checkmarkType={select(
						'displayMode',
						{
							Toggle: '',
							Checkbox: 'Checkbox',
						},
						'toggle',
					)}
					type={select(
						'Type',
						{
							'Yes/No': 'yesno',
							'On/Off': 'onoff',
						},
						'yesno',
					)}
					disabled={boolean('disabled', false)}
					text={text('Text', 'Toggle')}
					allowed={boolean('allowed', true)}
					displayMode={number('mode', 0)}
				/>
			</div>
		</StyletronProvider>
	));
