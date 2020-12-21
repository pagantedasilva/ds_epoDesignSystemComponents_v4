import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { Icon } from '../../Icon';
import { Provider as StyletronProvider } from 'styletron-react';
import { engine } from './1-checkbox-base.stories';
import { State, Store } from '@sambego/storybook-state';
import { boolean, number } from '@storybook/addon-knobs';
import { Checkbox } from '../../Checkbox';
import { FormControl } from '../../Form-control';

export default {
	title: 'Checkbox',
	component: Checkbox,
};

const store = new Store({
	active: false,
	text: 'text',
	value: '',
	checkA: true,
	checkB: false,
	allChecked: () => store.get('checkA') && store.get('checkB'),
	isIndeterminate: () => store.get('checkA') || store.get('checkB'),
});

const radioHandler = (e: any) => {
	store.set({ value: e.target.value });
};

storiesOf('Form/Checkbox', module).add('Checkbox variants nested', () => (
	<StyletronProvider value={engine}>
		<State store={store}>
			{(state: any) => {
				return (
					<>
						<div style={{ display: 'inline-block', width: '300px' }}>
							<FormControl label="Default:">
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
							</FormControl>
						</div>
						<div style={{ display: 'inline-block', width: '300px' }}>
							<FormControl label="Error:">
								<div>
									<Checkbox
										error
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
											error
											checked={state.checkA}
											onChange={(e: any) => {
												const target = e.target as HTMLInputElement;
												store.set({ checkA: target.checked });
											}}
										>
											First subcheckbox
										</Checkbox>
										<Checkbox
											error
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
							</FormControl>
						</div>
						<div style={{ display: 'inline-block', width: '300px' }}>
							<FormControl label="Disabled:">
								<div>
									<Checkbox
										disabled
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
											disabled
											checked={state.checkA}
											onChange={(e: any) => {
												const target = e.target as HTMLInputElement;
												store.set({ checkA: target.checked });
											}}
										>
											First subcheckbox
										</Checkbox>
										<Checkbox
											disabled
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
							</FormControl>
						</div>
						<br />
						<br />
						<br />
						<div style={{ display: 'inline-block', width: '300px' }}>
							<FormControl label="Default:">
								<div>
									<Checkbox
										description="Description with a not so quite long text, keep going"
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
											description="Description with a not so quite long text, keep going"
											checked={state.checkA}
											onChange={(e: any) => {
												const target = e.target as HTMLInputElement;
												store.set({ checkA: target.checked });
											}}
										>
											First subcheckbox
										</Checkbox>
										<Checkbox
											description="Description with a not so quite long text, keep going"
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
							</FormControl>
						</div>
						<div style={{ display: 'inline-block', width: '300px' }}>
							<FormControl label="Error:">
								<div>
									<Checkbox
										description="Description with a not so quite long text, keep going"
										error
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
											description="Description with a not so quite long text, keep going"
											error
											checked={state.checkA}
											onChange={(e: any) => {
												const target = e.target as HTMLInputElement;
												store.set({ checkA: target.checked });
											}}
										>
											First subcheckbox
										</Checkbox>
										<Checkbox
											description="Description with a not so quite long text, keep going"
											error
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
							</FormControl>
						</div>
						<div style={{ display: 'inline-block', width: '300px' }}>
							<FormControl label="Disabled:">
								<div>
									<Checkbox
										description="Description with a not so quite long text, keep going"
										disabled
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
											description="Description with a not so quite long text, keep going"
											disabled
											checked={state.checkA}
											onChange={(e: any) => {
												const target = e.target as HTMLInputElement;
												store.set({ checkA: target.checked });
											}}
										>
											First subcheckbox
										</Checkbox>
										<Checkbox
											description="Description with a not so quite long text, keep going"
											disabled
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
							</FormControl>
						</div>
					</>
				);
			}}
		</State>
	</StyletronProvider>
));
