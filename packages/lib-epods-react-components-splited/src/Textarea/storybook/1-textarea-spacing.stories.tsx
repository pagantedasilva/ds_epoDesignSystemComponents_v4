import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { engine } from './0-textarea-info.stories';
import { State, Store } from '@sambego/storybook-state';
import { Textarea } from '../';

export default {
	title: 'Textarea',
	component: Textarea,
};

const store = new Store({
	value: 'Hello...',
});

const textareaHandler = (e: any) => {
	store.set({ value: e.target.value });
};

storiesOf('Spacing|Form/Textarea/Drupal', module).add('Textarea spacing', () => (
	<StyletronProvider value={engine}>
		<State store={store}>
			{(state: any) => {
				return (
					<>
						<Textarea value={state.value} onChange={textareaHandler} spacing="m-xl" />
						<p>Value: {state.value}</p>
					</>
				);
			}}
		</State>
	</StyletronProvider>
));
