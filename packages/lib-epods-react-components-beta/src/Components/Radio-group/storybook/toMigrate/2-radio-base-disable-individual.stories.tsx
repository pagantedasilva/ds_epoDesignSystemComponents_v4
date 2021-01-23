import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { Icon } from '../../../Icon';
import { RadioGroup } from '../..';

import { State, Store } from '@sambego/storybook-state';


export const RadioDisableOneStory = {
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

storiesOf('Form/Radio', module).add('RadioGroup disable individual', () => (
	<>
		<State store={store}>
			{(state: any) => {
				return (
					<RadioGroup
						name="option"
						value={state.value}
						onChange={radioHandler}
						items={[
							{ label: 'label 001', value: '1' },
							{ label: 'label 002', value: '2', disabled: true },
							{ label: 'label 003', value: '3' },
						]}
					></RadioGroup>
				);
			}}
		</State>
	</>
));
