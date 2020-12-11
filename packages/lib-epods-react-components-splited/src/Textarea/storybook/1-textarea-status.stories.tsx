import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { engine } from './0-textarea-info.stories';
import { State, Store } from '@sambego/storybook-state';
import { Textarea } from '../';
import { FormControl } from '../../Form-control';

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

storiesOf('Form/Textarea/Drupal', module).add('Textarea status', () => (
	<StyletronProvider value={engine}>
		<State store={store}>
			{(state: any) => {
				return (
					<div style={{ padding: '16px' }}>
						<Textarea value={state.value} onChange={textareaHandler} />
						<p>Value: {state.value}</p>
						<hr />
						<Textarea error value={state.value} onChange={textareaHandler} />
						<p>Value: {state.value}</p>
						<br />
						<Textarea positive value={state.value} onChange={textareaHandler} />
						<p>Value: {state.value}</p>
						<br />
						<Textarea disabled value={state.value} onChange={textareaHandler} />
						<p>Value: {state.value}</p>
						<br />
						<Textarea readonly value={state.value} onChange={textareaHandler} />
						<p>Value: {state.value}</p>
						<hr />
						<Textarea placeholder="Placeholder" value={state.value} onChange={textareaHandler} />
						<p>Value: {state.value}</p>
						<Textarea disabled placeholder="Placeholder" value={state.value} onChange={textareaHandler} />
						<p>Value: {state.value}</p>
						<hr />
						<FormControl label={'label'} caption={() => 'Value: ' + state.value}>
							<Textarea value={state.value} onChange={textareaHandler} />
						</FormControl>
						<br />
						<FormControl disabled label={'label'} caption={() => 'Value: ' + state.value}>
							<Textarea value={state.value} onChange={textareaHandler} />
						</FormControl>
						<hr />
					</div>
				);
			}}
		</State>
	</StyletronProvider>
));
