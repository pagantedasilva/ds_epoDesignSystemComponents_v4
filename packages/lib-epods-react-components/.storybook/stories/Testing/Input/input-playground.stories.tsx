import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Input as EpoTextField } from '../../../../src';
import { State, Store } from '@sambego/storybook-state';
import { engine } from '../../0-Welcome.stories';
import { text, boolean, number, object, select } from '@storybook/addon-knobs';

export default {
	title: 'Input',
};

const store = new Store({
	value: '',
});

const textareaHandler = (e: any) => {
	store.set({ value: e.target.value });
};

storiesOf('Input', module)
	.addParameters({
		info: { disable: false, propTables: [EpoTextField], inline: true },
	})
	.add('Input Playground', () => (
		<StyletronProvider value={engine}>
			<State store={store}>
				{(state: any) => {
					return (
						<EpoTextField
							allowed={boolean('allowed', true)}
							displayMode={number('displayMode', 0)}
							label={text('label', 'Input label')}
							placeholder={text('placeholder', 'Placeholder')}
							value={state.value}
							onChange={textareaHandler}
							required={boolean('required', true)}
							iconBefore={text('iconBefore', '')}
							iconAfter={text('iconAfter', '')}
							caption={text('caption', '')}
							size={select(
								'size',
								{
									default: 'default',
									large: 'large',
									compact: 'compact',
								},
								'default',
							)}
							errorMessage={text('error', '')}
							disabled={boolean('disabled', false)}
						/>
					);
				}}
			</State>
		</StyletronProvider>
	));
