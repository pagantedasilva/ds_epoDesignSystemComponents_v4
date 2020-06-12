import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { Textarea, Icon } from '../../../../src';
import { Provider as StyletronProvider } from 'styletron-react';
import { engine } from '../../0-Welcome.stories';
import { State, Store } from '@sambego/storybook-state';
import { useEffect } from 'react';
import { boolean, number } from '@storybook/addon-knobs';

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

storiesOf('Textarea', module)
	.addParameters({
		info: { disable: false, propTables: [Textarea], inline: false },
	})
	.add('Textarea base', () => (
		<StyletronProvider value={engine}>
			<State store={store}>
				{(state: any) => {
					return (
						<>
							<Textarea
								resizable={boolean('resizable', false)}
								clearable={boolean('clearable', false)}
								required={boolean('required', false)}
								disabled={boolean('disabled', false)}
								error={boolean('error', false)}
								positive={boolean('positive', false)}
								allowed={boolean('allowed', true)}
								displayMode={number('mode', 1)}
								denied={<Icon icon="warning" />}
								value={state.value}
								onChange={textareaHandler}
								placeholder="Controlled Input"
							/>
							<p>Value: {state.value}</p>
						</>
					);
				}}
			</State>
		</StyletronProvider>
	));
