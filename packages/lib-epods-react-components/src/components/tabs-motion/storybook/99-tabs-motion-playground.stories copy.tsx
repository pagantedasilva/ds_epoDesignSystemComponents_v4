import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { Tabs } from '../index';
import { Provider as StyletronProvider } from 'styletron-react';
import { boolean, select, number } from '@storybook/addon-knobs';
import { engine } from './0-tabs-motion-info.stories';
import { DocTabs } from '../doc';
export default {
	title: 'Tabs Motion',
	component: Tabs,
};

storiesOf('Navigation/Tabs Motion/Examples', module)
	.addParameters({
		info: {
			disable: false,
			propTables: [DocTabs],
			inline: true,
			source: false,
			text: `
		export const Demo = () => {
			return (
				<Tabs
			items={[
				{
					content: 'Content Tab Link 000',
					value: '0',
					title: 'Tab Link 0 Largo',
					allowed: true,
				},
				{
					content: 'Content Tab Link 001',
					value: '1',
					title: 'Tab Link 1',
					allowed: true,
				},
				{
					content: 'Content Tab Link 002',
					value: '2',
					title: 'Tab Link 2',
					allowed: true,
				},
			]}
			// eslint-disable-next-line react/no-children-prop
			children={undefined}
		></Tabs>
			);
		};`,
		},
	})
	.add('Tabs Motion base', () => (
		<StyletronProvider value={engine}>
			<Tabs
				items={[
					{
						content: 'Content Tab Link 000',
						value: '0',
						title: 'Tab Link 0 Largo',
						allowed: boolean('allowed', true),
					},
					{
						content: 'Content Tab Link 001',
						value: '1',
						title: 'Tab Link 1',
						allowed: boolean('allowed', true),
					},
					{
						content: 'Content Tab Link 002',
						value: '2',
						title: 'Tab Link 2',
						allowed: boolean('allowed', true),
					},
				]}
				displayMode={number('displayMode', 0)}
				orientation={select(
					'orientation',
					{
						Vertical: 'vertical',
						Horizontal: 'horizontal',
					},
					'horizontal',
				)}
				fill={select(
					'fill',
					{
						fixed: 'fixed',
						default: 'default',
					},
					'default',
				)}
				disabled={boolean('disabled', false)}
			></Tabs>
		</StyletronProvider>
	));
