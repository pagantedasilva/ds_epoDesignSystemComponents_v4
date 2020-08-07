import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { Tabs } from '../index';
import { Provider as StyletronProvider } from 'styletron-react';
import { Client as Styletron } from 'styletron-engine-atomic';
export const engine = new Styletron({ prefix: 'epo-tabs-' });
import { State, Store } from '@sambego/storybook-state';
import { boolean, select, number } from '@storybook/addon-knobs';

export default {
	title: 'Tabs Motion',
	component: Tabs,
};
const store = new Store({
	title: 'text',
	value: 0,
});

const tabsHandler = (e: any) => {
	alert('tabsHandler');
	console.log('change' + e.target.value3);
	store.set({ value: e.target.value });
};

storiesOf('Tabs Motion', module)
	.addParameters({
		info: { disable: false, propTables: [Tabs], inline: false },
	})
	.add('Tabs Motion base', () => (
		<StyletronProvider value={engine}>
			<State store={store}>
				{(state: any) => {
					return (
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
								// {
								// 	content: 'Content Tab Link 003',
								// 	value: '3',
								// 	title: 'Tab Link 3',
								// 	allowed: boolean('allowed', true),
								// },
								// {
								// 	content: 'Content Tab Link 000',
								// 	value: '4',
								// 	title: 'Tab Link 0',
								// 	allowed: boolean('allowed', true),
								// },
								// {
								// 	content: 'Content Tab Link 001',
								// 	value: '5',
								// 	title: 'Tab Link 1',
								// 	allowed: boolean('allowed', true),
								// },
								// {
								// 	content: 'Content Tab Link 002',
								// 	value: '6',
								// 	title: 'Tab Link 2',
								// 	allowed: boolean('allowed', true),
								// },
								// {
								// 	content: 'Content Tab Link 003',
								// 	value: '7',
								// 	title: 'Tab Link 3',
								// 	allowed: boolean('allowed', true),
								// },
								// {
								// 	content: 'Content Tab Link 000',
								// 	value: '8',
								// 	title: 'Tab Link 0',
								// 	allowed: boolean('allowed', true),
								// },
								// {
								// 	content: 'Content Tab Link 001',
								// 	value: '9',
								// 	title: 'Tab Link 1',
								// 	allowed: boolean('allowed', true),
								// },
								// {
								// 	content: 'Content Tab Link 002',
								// 	value: '10',
								// 	title: 'Tab Link 2',
								// 	allowed: boolean('allowed', true),
								// },
								// {
								// 	content: 'Content Tab Link 003',
								// 	value: '11',
								// 	title: 'Tab Link 3',
								// 	allowed: boolean('allowed', true),
								// },
							]}
							displayMode={number('displayMode', 0)}
							activeKey={state.value}
							onChange={tabsHandler}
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
							// eslint-disable-next-line react/no-children-prop
							children={undefined}
						></Tabs>
					);
				}}
			</State>
		</StyletronProvider>
	));
