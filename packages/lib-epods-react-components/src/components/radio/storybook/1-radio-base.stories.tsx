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

<<<<<<< HEAD
storiesOf('Form/Radio', module)
.addParameters({
	info: {
		disable: false,
		propTables: [DocRadio],
		inline: true,
		source: false,
		text: `
=======
storiesOf('Radio', module)
	.addParameters({
		info: {
			disable: false,
			propTables: [DocRadio],
			inline: true,
			source: false,
			text: `
>>>>>>> 6d726e43b1a4a6827fc84f1189a1c71ab5c62da5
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
	.add('RadioGroup base', () => (
		<StyletronProvider value={engine}>
			<State store={store}>
				{(state: any) => {
					return (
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
					);
				}}
			</State>
		</StyletronProvider>
	));
