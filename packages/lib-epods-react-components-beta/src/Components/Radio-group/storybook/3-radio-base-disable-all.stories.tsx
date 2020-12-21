import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { Icon } from '../../Icon';
import { RadioGroup } from '../';
import { Provider as StyletronProvider } from 'styletron-react';
import { engine } from './0-radio-info.stories';
import { State, Store } from '@sambego/storybook-state';
import { boolean, number } from '@storybook/addon-knobs';

export const RadioDisableAllStory = {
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

storiesOf('Form/Radio', module).add('RadioGroup disable all', () => (
	<StyletronProvider value={engine}>
		<State store={store}>
			{(state: any) => {
				return (
					<RadioGroup
						name="option"
						value={state.value}
						onChange={radioHandler}
						allowed={boolean('allowed', true)}
						displayMode={number('mode', 0)}
						denied={<Icon icon="warning" />}
						disabled={true}
						items={[
							{ label: 'label 001', value: '1', description: 'Description' },
							{ label: 'label 002', value: '2', disabled: true },
							{ label: 'label 003', value: '3' },
						]}
					></RadioGroup>
				);
			}}
		</State>
	</StyletronProvider>
));
