import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { Textarea, Icon } from '../../..';
import { DocTextArea } from '../doc';
import { Provider as StyletronProvider } from 'styletron-react';
import { engine } from './0-textarea-info.stories';
import { State, Store } from '@sambego/storybook-state';
import { boolean, number } from '@storybook/addon-knobs';
import View from '../view';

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

storiesOf('Form/Textarea/Drupal', module).add('Textarea spacing', () => (
	<StyletronProvider value={engine}>
		<State store={store}>
			{(state: any) => {
				return (
					<>
						<View value={state.value} onChange={textareaHandler} spacing="space-inset-l" />
						<p>Value: {state.value}</p>
					</>
				);
			}}
		</State>
	</StyletronProvider>
));
