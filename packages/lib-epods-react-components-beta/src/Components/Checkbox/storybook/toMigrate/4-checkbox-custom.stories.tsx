/* eslint-disable @typescript-eslint/no-unused-vars */
import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { State, Store } from '@sambego/storybook-state';
import { Checkbox } from '../..';
import { engine } from '../../../../../.storybook/StyletronEngine';

export default {
	title: 'Checkbox',
	component: Checkbox,
};

const store = new Store({
	checkA: true,
	checkB: false,
	allChecked: () => store.get('checkA') && store.get('checkB'),
	isIndeterminate: () => store.get('checkA') || store.get('checkB'),
});

storiesOf('Form/Checkbox', module)
	.add('Checkbox Custom', () => (
		<StyletronProvider value={engine}>
			<State store={store}>
				{(state: any) => {
					return (
						<div style={{ width: '25px' }}>
							<div>
								<Checkbox
									checked={state.checkA}
									onChange={(e: any) => {
										const target = e.target as HTMLInputElement;
										store.set({ checkA: target.checked });
									}}
									checkmarkIcon="star"
								/>
							</div>
							<div>
								<Checkbox
									checked={state.checkB}
									onChange={(e: any) => {
										const target = e.target as HTMLInputElement;
										store.set({ checkB: target.checked });
									}}
									checkmarkIcon="star"
									checkmarkIconActive="orange"
								/>
							</div>
						</div>
					);
				}}
			</State>
		</StyletronProvider>
	));
