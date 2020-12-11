import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { FormControl } from '../../Form-control';
// import { Textarea } from '../../Textarea';
import { Provider as StyletronProvider } from 'styletron-react';
import { State, Store } from '@sambego/storybook-state';
import { Textarea } from '../';
import { engine } from './0-textarea-info.stories';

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

storiesOf('Form/Textarea/Drupal', module).add('Formcontrol', () => (
	<StyletronProvider value={engine}>
		<State store={store}>
			{(state: any) => {
				return (
					<>
						<FormControl label={'label'} caption={() => 'Value: ' + state.value}>
							<Textarea value={state.value} onChange={textareaHandler} />
						</FormControl>
						<Textarea value={state.value} onChange={textareaHandler} />
					</>
				);
			}}
		</State>
	</StyletronProvider>
));
