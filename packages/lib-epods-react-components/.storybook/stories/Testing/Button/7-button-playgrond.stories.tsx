import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { text, boolean, number, select, object } from '@storybook/addon-knobs';
import { Button } from '../../../../src';
import { Provider as StyletronProvider } from 'styletron-react';
//import { host } from 'storybook-host';
import { withKnobs } from '@storybook/addon-knobs';
import { engine } from '../../0-Welcome.stories';

export default {
	title: 'Button',
	component: Button,
};

storiesOf('Button', module)
	.addParameters({
		info: { disable: false, propTables: [Button], inline: true },
	})
	.add('Button playground', () => (
		<StyletronProvider value={engine}>
			<Button
				allowed={boolean('allowed', true)}
				displayMode={number('mode', 0)}
				ariaLabel={text('ariaLabel', 'Primary')}
				//tooltip={object('tooltip', { content: 'I am a tooltip text' })}
				isLoading={boolean('isLoading', false)}
				disabled={boolean('disabled', false)}
				iconBefore={select(
					'iconBefore',
					{
						None: '',
						Warning: 'warning',
					},
					'',
				)}
				iconAfter={select(
					'iconAfter',
					{
						None: '',
						Warning: 'warning',
					},
					'',
				)}
				theme={select(
					'theme',
					{
						'Large Primary': 'large primary',
						'Normal Primary': 'normal primary',
						'Small Primary': 'small primary',
						'Large Secondary': 'large secondary',
						'Normal Secondary': 'normal secondary',
						'Small Secondary': 'small secondary',
						'Large Tertiary': 'large tertiary',
						'Normal Tertiary': 'normal tertiary',
						'Small Tertiary': 'small tertiary',
					},
					'normal primary',
				)}
				// onClick?: (e?: any) => void;
				// name?: string;
			>
				{text('text', 'Primary')}
			</Button>
		</StyletronProvider>
	));
