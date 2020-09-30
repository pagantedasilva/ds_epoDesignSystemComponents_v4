import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { RadioGroup, Icon } from '../../..';
import { Provider as StyletronProvider } from 'styletron-react';
import { State, Store } from '@sambego/storybook-state';
import { boolean, number } from '@storybook/addon-knobs';
import { Client as Styletron } from 'styletron-engine-atomic';
import { DocRadio } from '../doc';
export const engine = new Styletron({ prefix: 'epo-radio-' });

export default {
	title: 'Radio',
	component: RadioGroup,
};

const store = new Store({
	active: false,
	text: 'text',
	value: '',
});

const radioHandler = (e: any) => {
	store.set({ value: e.target.value });
};

storiesOf('Form/Radio', module).add('RadioGroup spacing', () => (
	<StyletronProvider value={engine}>
		<State store={store}>
			{(state: any) => {
				return (
					<RadioGroup
						spacing="space-inset-l"
						label="Label:"
						name="option"
						items={[
							{ label: 'label 001', value: '1' },
							{ label: 'label 002', value: '2', description: 'Description' },
						]}
						value={state.value}
						onChange={radioHandler}
					></RadioGroup>
				);
			}}
		</State>
	</StyletronProvider>
));
