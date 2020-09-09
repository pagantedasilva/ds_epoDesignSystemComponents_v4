/* eslint-disable @typescript-eslint/no-unused-vars */
import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { engine } from './1-checkbox-base.stories';
import { State, Store } from '@sambego/storybook-state';
import { Checkbox, Toggle } from 'components/toggle/index';

export default {
	title: 'Checkbox',
};

const store = new Store({
	checkA: true,
	checkB: false,
	allChecked: () => store.get('checkA') && store.get('checkB'),
	isIndeterminate: () => store.get('checkA') || store.get('checkB'),
});

storiesOf('Form/Checkbox', module)
	.addParameters({ info: { disable: true } })
	.add('Checkbox Group', () => (
		<StyletronProvider value={engine}>
			<State store={store}>
				{(state: any) => {
					return (
						<div style={{ width: '40%' }}>
							<div>
								<Checkbox
									onChange={(e: any) => {
										const target = e.target as HTMLInputElement;
										store.set({ checkA: target.checked });
										store.set({ checkB: target.checked });
									}}
									isIndeterminate={state.isIndeterminate()}
									checked={state.allChecked()}
								>
									Indeterminate checkbox if not all subcheckboxes are checked
								</Checkbox>
								<div style={{ paddingLeft: 'var(--epods--space-inset-l)' }}>
									<Checkbox
										checked={state.checkA}
										onChange={(e: any) => {
											const target = e.target as HTMLInputElement;
											store.set({ checkA: target.checked });
										}}
									>
										First subcheckbox
									</Checkbox>
									<Checkbox
										checked={state.checkB}
										onChange={(e: any) => {
											const target = e.target as HTMLInputElement;
											store.set({ checkB: target.checked });
										}}
									>
										Second subcheckbox
									</Checkbox>
								</div>
							</div>
						</div>
					);
				}}
			</State>
		</StyletronProvider>
	));
