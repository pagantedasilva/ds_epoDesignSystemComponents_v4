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

storiesOf('Form/Checkbox', module).add('Checkbox variants', () => (
	<StyletronProvider value={engine}>
		<State store={store}>
			{(state: any) => {
				return (
					<>
						<h3>Default ButtonGroup</h3>
						<div style={{ display: 'inline-block', width: '300px' }}>
							<FormControl label="Default:">
								<>
									<Checkbox description="Description with a not so quite long text, keep going">
										Checkbox
									</Checkbox>
									<Checkbox
										description="Description with a not so quite long text, keep going"
										checked
									>
										Checkbox
									</Checkbox>
									<Checkbox
										description="Description with a not so quite long text, keep going"
										isIndeterminate
									>
										Checkbox
									</Checkbox>
									<Checkbox>Checkbox</Checkbox>
									<Checkbox checked>Checkbox</Checkbox>
									<Checkbox isIndeterminate>Checkbox</Checkbox>
								</>
							</FormControl>
						</div>
						<div style={{ display: 'inline-block', width: '300px' }}>
							<FormControl label="Error:">
								<>
									<Checkbox description="Description with a not so quite long text, keep going" error>
										Checkbox
									</Checkbox>
									<Checkbox
										description="Description with a not so quite long text, keep going"
										error
										checked
									>
										Checkbox
									</Checkbox>
									<Checkbox
										description="Description with a not so quite long text, keep going"
										error
										isIndeterminate
									>
										Checkbox
									</Checkbox>
									<Checkbox error>Checkbox</Checkbox>
									<Checkbox error checked>
										Checkbox
									</Checkbox>
									<Checkbox error isIndeterminate>
										Checkbox
									</Checkbox>
								</>
							</FormControl>
						</div>
						<div style={{ display: 'inline-block', width: '300px' }}>
							<FormControl label="Disabled:">
								<>
									<Checkbox
										description="Description with a not so quite long text, keep going"
										disabled
									>
										Checkbox
									</Checkbox>
									<Checkbox
										description="Description with a not so quite long text, keep going"
										disabled
										checked
									>
										Checkbox
									</Checkbox>
									<Checkbox
										description="Description with a not so quite long text, keep going"
										disabled
										isIndeterminate
									>
										Checkbox
									</Checkbox>
									<Checkbox disabled>Checkbox</Checkbox>
									<Checkbox disabled checked>
										Checkbox
									</Checkbox>
									<Checkbox disabled isIndeterminate>
										Checkbox
									</Checkbox>
								</>
							</FormControl>
						</div>
						<br />
						<br />
						<br />
						<h3>Horizontal ButtonGroup</h3>
						<div style={{ display: 'inline-block', width: '900px' }}>
							<FormControl label="Default:">
								<div style={{ display: 'flex' }}>
									<Checkbox description="Description">
										Checkbox with a not so quite long text, keep going
									</Checkbox>
									<Checkbox
										description="Description with a not so quite long text, keep going"
										checked
									>
										Checkbox
									</Checkbox>
									<Checkbox
										description="Description with a not so quite long text, keep going"
										isIndeterminate
									>
										Checkbox
									</Checkbox>
								</div>
							</FormControl>
						</div>
						<div style={{ display: 'inline-block', width: '900px' }}>
							<FormControl label="Error:">
								<div style={{ display: 'flex' }}>
									<Checkbox description="Description with a not so quite long text, keep going" error>
										Checkbox
									</Checkbox>
									<Checkbox
										description="Description with a not so quite long text, keep going. Description with a not so quite long text, keep going"
										error
										checked
									>
										Checkbox
									</Checkbox>
									<Checkbox
										description="Description with a not so quite long text, keep going"
										error
										isIndeterminate
									>
										Checkbox
									</Checkbox>
								</div>
							</FormControl>
						</div>
						<div style={{ display: 'inline-block', width: '900px' }}>
							<FormControl label="Disabled:">
								<div style={{ display: 'flex' }}>
									<Checkbox
										description="Description with a not so quite long text, keep going"
										disabled
									>
										Checkbox
									</Checkbox>
									<Checkbox
										description="Description with a not so quite long text, keep going"
										disabled
										checked
									>
										Checkbox
									</Checkbox>
									<Checkbox
										description="Description with a not so quite long text, keep going"
										disabled
										isIndeterminate
									>
										Checkbox
									</Checkbox>
								</div>
							</FormControl>
						</div>
						<br />
						<br />
						<br />
						<h3>Group ButtonGroup</h3>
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
						<h3>Group ButtonGroup</h3>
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
