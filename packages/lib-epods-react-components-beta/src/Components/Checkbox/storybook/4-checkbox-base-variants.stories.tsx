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
					</>
				);
			}}
		</State>
	</StyletronProvider>
));
