import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import ToggleExample from './ToggleExample';
import { engine } from './1-toggle-base.stories';
import { boolean, select, text, number } from '@storybook/addon-knobs';
import { DocCheckbox } from '../doc';
import { Toggle } from '..';
import { action } from '@storybook/addon-actions';

export default {
	title: 'Toggle',
};

storiesOf('Playground|Form/Toggle', module)
	.addParameters({
		info: {
			disable: false,
			propTables: [DocCheckbox],
			inline: true,
			text: `	[!] Events are shown in the console.log`,
		},
	})
	.add('Toggle playground', () => (
		<StyletronProvider value={engine}>
			<div style={{ width: '40%' }}>
				<Toggle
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
					onBlur={(e: Event) =>
						console.log('onBlur', e)
					} /* TODO: action plugin not working:  action('onBlur') */
					onChange={(e: Event) =>
						console.log('onChange', e)
					} /* TODO: action plugin not working:  action('onChange') */
					onFocus={(e: Event) =>
						console.log('onFocus', e)
					} /* TODO: action plugin not working:  action('onFocus') */
					onMouseDown={(e: Event) =>
						console.log('onMouseDown', e)
					} /* TODO: action plugin not working:  action('onMouseDown') */
					onMouseEnter={(e: Event) =>
						console.log('onMouseEnter', e)
					} /* TODO: action plugin not working:  action('onMouseEnter') */
					onMouseLeave={(e: Event) =>
						console.log('onMouseLeave', e)
					} /* TODO: action plugin not working:  action('onMouseLeave') */
				/>
			</div>
		</StyletronProvider>
	));
