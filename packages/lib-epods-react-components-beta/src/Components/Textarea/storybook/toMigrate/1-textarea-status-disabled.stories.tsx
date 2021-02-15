import * as React from 'react';
import { storiesOf } from '@storybook/react';

import { State, Store } from '@sambego/storybook-state';
import { Textarea } from '../..';
import { FormControl } from '../../../Form-control';


export default {
	title: 'toMigrate/Textarea',
	component: Textarea,
};

const store = new Store({
	value: '',
});

const textareaHandler = (e: any) => {
	store.set({ value: e.target.value });
};

storiesOf('ToMigrate/Form/Textarea', module).add('Textarea disabled', () => (
	<>
		<State store={store}>
			{(state: any) => {
				return (
					<>
						<div style={{ display: 'inline-block', width: '400px', marginRight: '16px' }}>
							<FormControl caption={"Value:" + state.value} label="Disabled:" disabled>
								<Textarea resizable placeholder="Placeholder"  value={state.value} onChange={textareaHandler} />
							</FormControl>
						</div>
					</>
				);
			}}
		</State >
	</>
));
