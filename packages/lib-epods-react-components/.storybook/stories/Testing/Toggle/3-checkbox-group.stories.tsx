/* eslint-disable @typescript-eslint/no-unused-vars */
import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import ToggleExample from '../../Examples/ToggleExample';
import { useStyletron } from 'baseui';
import { engine } from '../../0-Welcome.stories';
import { State, Store } from '@sambego/storybook-state';
import { Toggle } from 'components/toggle/index';

export default {
	title: 'Checkbox',
};

const store = new Store({
	checkA: true,
	checkB: false,
	allChecked: () => store.get('checkA') && store.get('checkB'),
	isIndeterminate: () => store.get('checkA') || store.get('checkB'),
});

//let expanded = false;
storiesOf('Checkbox', module).add('Checkbox Group', () => (
	<StyletronProvider value={engine}>
		<State store={store}>
			{(state: any) => {
				return (
					<div style={{ width: '40%' }}>
						<div>
							<Toggle
								checkmarkType="checkbox"
								onChange={(e: any) => {
									const target = e.target as HTMLInputElement;
									store.set({ checkA: target.checked });
									store.set({ checkB: target.checked });
								}}
								isIndeterminate={state.isIndeterminate()}
								checked={state.allChecked()}
							>
								Indeterminate checkbox if not all subcheckboxes are checked
							</Toggle>
							<div style={{ paddingLeft: 'var(--epods--space-inset-l)' }}>
								<Toggle
									checkmarkType="checkbox"
									checked={state.checkA}
									onChange={(e: any) => {
										const target = e.target as HTMLInputElement;
										store.set({ checkA: target.checked });
									}}
								>
									First subcheckbox
								</Toggle>
								<Toggle
									checkmarkType="checkbox"
									checked={state.checkB}
									onChange={(e: any) => {
										const target = e.target as HTMLInputElement;
										store.set({ checkB: target.checked });
									}}
								>
									Second subcheckbox
								</Toggle>
							</div>
						</div>
					</div>
				);
			}}
		</State>
	</StyletronProvider>
));
