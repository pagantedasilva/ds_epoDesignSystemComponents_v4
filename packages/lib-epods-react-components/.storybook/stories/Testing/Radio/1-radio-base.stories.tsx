import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { RadioGroup, Icon } from '../../../../src';
import { Provider as StyletronProvider } from 'styletron-react';
import { engine } from '../../0-Welcome.stories';
import { State, Store } from '@sambego/storybook-state';
import { withKnobs, boolean, number } from '@storybook/addon-knobs';
import { ALIGN } from 'baseui/radio';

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

storiesOf('Radio', module)
	.addParameters({
		info: { disable: false, propTables: [RadioGroup], inline: false },
	})
	.add('RadioGroup base', () => (
		<StyletronProvider value={engine}>
			<State store={store}>
				{(state: any) => {
					return (
						<RadioGroup
							label="Label:"
							name="option"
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
			<hr />
			<State store={store}>
				{(state: any) => {
					return (
						<RadioGroup
							label="Label:"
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
