import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { engine } from './1-checkbox-base.stories';
import { boolean, select, text, number } from '@storybook/addon-knobs';
import { DocCheckbox } from '../doc';
import { Checkbox } from 'components/toggle/index';

export default {
	title: 'Checkbox',
};

storiesOf('Playground|Form/Checkbox', module)
	.addParameters({
		info: {
			disable: false,
			propTables: [DocCheckbox],
			inline: true,
			text: `	[!] Events are shown in the console.log`,
		},
	})
	.add('Checkbox playground', () => (
		<StyletronProvider value={engine}>
			<div style={{ width: '40%' }}>
				<Checkbox
					isIndeterminate={boolean('isIndeterminate', false)}
					labelPlacement={select(
						'labelPlacement',
						{
							left: 'left',
							right: 'right',
						},
						'right',
					)}
					disabled={boolean('disabled', false)}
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
