import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { text, boolean, number, select } from '@storybook/addon-knobs';
import { Button } from '../../..';
import { Provider as StyletronProvider } from 'styletron-react';
import { engine } from './0-button-info.stories';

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
				isSelected={boolean('isSelected', false)}
				onFocus={(_e: any) => {
					console.log('onFocus event');
				}}
				onBlur={(_e: any) => {
					console.log('onBlur event');
				}}
				id="button-id"
				name="button-name"
				key={1}
				data-attr="data attribute"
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
				kind={select(
					'kind',
					{
						Primary: 'primary',
						Secondary: 'secondary',
						Tertiary: 'tertiary',
						Minimal: 'minimal',
						'Blue brand': 'bluebrand',
					},
					'normal primary',
				)}
				size={select(
					'size',
					{
						Large: 'large',
						Normal: '',
						Small: 'compact',
					},
					'normal primary',
				)}
				// onClick?: (e?: any) => void;
				// name?: string;
			>
				{text('text', 'Primary')}
			</Button>
			<p id="action-result"></p>
		</StyletronProvider>
	));
