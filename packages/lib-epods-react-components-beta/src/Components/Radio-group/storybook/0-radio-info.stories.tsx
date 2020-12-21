import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { RadioGroup } from '../';
import { Provider as StyletronProvider } from 'styletron-react';
import { State, Store } from '@sambego/storybook-state';
import { Client as Styletron } from 'styletron-engine-atomic';
import { DocRadio } from '../doc';

export const engine = new Styletron({ prefix: 'epo-radio-' });

export const RadioInfoStory = {
	title: 'Radio group',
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

storiesOf('Doc|Form', module)
	.addParameters({
		info: {
			disable: false,
			propTables: [DocRadio],
			inline: true,
			source: false,
			text: `
		export const Demo = () => {
			const [value, setValue] = useState(null);
			return (
				<RadioGroup
					label="Label:"
					name="option"
					items={[
						{ label: 'label 001', value: '1' },
						{ label: 'label 002', value: '2', description: 'Description' },
					]}
					value={value}
					onChange={(e) => setValue(e.target.value)}
				></RadioGroup>
			);
		};`,
		},
	})
	.add('RadioGroup', () => (
		<StyletronProvider value={engine}>
			<State store={store}>
				{(state: any) => {
					return (
						<RadioGroup
							legend="radio labels"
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
