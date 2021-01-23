import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { RadioGroup } from '../..';

import { State, Store } from '@sambego/storybook-state';


export const RadioBaseStory = {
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

storiesOf('Form/Radio', module).add('RadioGroup base', () => (
	<>
		<State store={store}>
			{(state: any) => {
				return (
					<RadioGroup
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
	</>
));
