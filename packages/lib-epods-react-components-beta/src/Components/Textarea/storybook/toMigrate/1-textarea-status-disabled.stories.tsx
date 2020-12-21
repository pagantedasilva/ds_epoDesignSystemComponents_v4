import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { State, Store } from '@sambego/storybook-state';
import { Textarea } from '../..';
import { FormControl } from '../../../Form-control';
import { engine } from '../../../../../.storybook/StyletronEngine';

export default {
	title: 'Textarea',
	component: Textarea,
};

const store = new Store({
	value: '',
});

const textareaHandler = (e: any) => {
	store.set({ value: e.target.value });
};

storiesOf('Form/Textarea', module).add('Textarea disabled', () => (
	<StyletronProvider value={engine}>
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
	</StyletronProvider >
));
