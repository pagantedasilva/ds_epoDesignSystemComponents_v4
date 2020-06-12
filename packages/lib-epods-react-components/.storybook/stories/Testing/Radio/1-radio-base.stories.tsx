import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { Radio, Icon } from '../../../../src';
import { Provider as StyletronProvider } from 'styletron-react';
import { engine } from '../../0-Welcome.stories';
import { State, Store } from '@sambego/storybook-state';
import { withKnobs, boolean, number } from '@storybook/addon-knobs';

export default {
	title: 'Radio',
	component: Radio,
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
		info: { disable: false, propTables: [Radio], inline: false },
	})
	.add('Radio base', () => (
		<StyletronProvider value={engine}>
			<State store={store}>
				{(state: any) => {
					return (
						<Radio
							label="Label:"
							items={[
								{ label: 'label 001', value: '1' },
								{ label: 'label 002', value: '2' },
								{ label: 'label 003', value: '3' },
							]}
							value={state.value}
							onChange={radioHandler}
							allowed={boolean('allowed', true)}
							displayMode={number('mode', 0)}
							denied={<Icon icon="warning" />}
						></Radio>
					);
				}}
			</State>
		</StyletronProvider>
	));
