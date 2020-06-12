import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { Button } from '../../../../src';
import { Provider as StyletronProvider } from 'styletron-react';
import { engine } from '../../0-Welcome.stories';
import { withKnobs } from '@storybook/addon-knobs';
import { State, Store } from '@sambego/storybook-state';

export default {
	title: 'States',
	component: Button,
};

const store = new Store({
	active: false,
	text: 'text',
	value: '',
});

const clicked = () => {
	store.set({ active: !store.get('active') });
};

const inputHandler = (e: any) => {
	store.set({ text: e.target.value });
};

storiesOf('States', module)
	.addParameters({
		info: { disable: false, propTables: [Button], inline: false },
	})
	.add('States base', () => (
		<StyletronProvider value={engine}>
			<State store={store}>
				{(state: any) => {
					return (
						<div>
							<Button onClick={clicked}>Change State</Button>
							<br />
							<input
								type="text"
								style={{ border: '1px solid #f2f2f2' }}
								onChange={inputHandler}
								placeholder={state.text}
							/>
							<p>State: {state.active.toString()}</p>
							<p>Text: {state.text}</p>
						</div>
					);
				}}
			</State>
		</StyletronProvider>
	));
