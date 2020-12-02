import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { FormControl } from '../../Form-control';
import { RadioGroup } from '../';
import { Provider as StyletronProvider } from 'styletron-react';
import { State, Store } from '@sambego/storybook-state';
import { engine } from './0-radio-info.stories';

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

storiesOf('Form/Radio', module).add('Formcontrol', () => (
	<StyletronProvider value={engine}>
		<State store={store}>
			{(state: any) => {
				return (
					<FormControl label={'label'} caption={() => 'caption'}>
						<RadioGroup
							label="Label:"
							name="option"
							items={[
								{ label: 'label 001', value: '1' },
								{ label: 'label 002', value: '2', description: 'Description' },
							]}
							value={state.value}
							onChange={radioHandler}
						></RadioGroup>
					</FormControl>
				);
			}}
		</State>
	</StyletronProvider>
));
