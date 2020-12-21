import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { RadioGroup } from '../';
import { Icon } from '../../Icon';
import { Provider as StyletronProvider } from 'styletron-react';
import { State, Store } from '@sambego/storybook-state';
import { boolean, number } from '@storybook/addon-knobs';
import { ALIGN } from 'baseui/radio';
import { engine } from './0-radio-info.stories';

export const RadioHorizontalStory = {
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

storiesOf('Form/Radio', module).add('RadioGroup horizontal', () => (
	<StyletronProvider value={engine}>
		<State store={store}>
			{(state: any) => {
				return (
					<RadioGroup
						name="option"
						align={ALIGN.horizontal}
						items={[
							{ label: 'label 001', value: '1', description: 'Description' },
							{ label: 'label 002', value: '2' },
							{ label: 'label 003', value: '3' },
						]}
						value={state.value}
						onChange={radioHandler}
						allowed={boolean('allowed', true)}
						displayMode={number('mode', 0)}
						denied={<Icon icon="warning" />}
					></RadioGroup>
				);
			}}
		</State>
	</StyletronProvider>
));
