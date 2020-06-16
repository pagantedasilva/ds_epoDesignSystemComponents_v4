import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { text, boolean, select, number } from '@storybook/addon-knobs';
import { Dropdown as EpoDropdown, DocDropdown } from '../../../../src';
import { engine } from '../../0-Welcome.stories';
import { action } from '@storybook/addon-actions';
import { FormControl } from 'components/index';
import { TYPE } from 'components/dropdown/types';
import { State, Store } from '@sambego/storybook-state';

export default {
	title: 'Playground/Form/Dropdown',
	component: DocDropdown,
};

const value: any[] = [];

const store = new Store({
	options: [
		{ label: 'BAliceBlue', id: '#F0F8FF' },
		{ label: 'AntiqueWhite', id: '#FAEBD7' },
		{ label: 'Aqua', id: '#00FFFF' },
		{ label: 'Aquamarine', id: '#7FFFD4' },
		{ label: 'Azure', id: '#F0FFFF' },
		{ label: 'Beige', id: '#F5F5DC' },
	],
});

const inputHandler = (e: any) => {
	console.log(':) - :) - :) - :) - :) - ', e);
	const nextOptions = store.get('options');
	if (!nextOptions.find((item: any) => item.id == e[0].id)) {
		//nextOptions.push(e[0]);
		nextOptions.push({ label: e[0].label, id: e[0].id });
	}
	store.set({ options: nextOptions });
};

storiesOf('Dropdown', module)
	.addParameters({
		info: { disable: false, propTables: [DocDropdown], inline: false },
	})
	.add('Creatable', () => (
		<StyletronProvider value={engine}>
			<State store={store}>
				{(state: any) => {
					return (
						<FormControl
							label={() => 'label'}
							caption={() => 'caption'}
							positive={boolean('positive', false, 'FormControl')}
							error={boolean('error', false, 'FormControl')}
							disabled={boolean('disabled', false, 'FormControl')}
						>
							<EpoDropdown
								options={state.options}
								value={value}
								// onChange={action('dropdown-onChange')}
								onInputChange={action('dropdown-onInputChange')}
								onOpen={action('dropdown-onOpen')}
								onClose={action('dropdown-onClose')}
								labelKey="label"
								valueKey="id"
								type={TYPE.search}
								clearable={true}
								creatable={true}
								onChange={({ value }: any) => inputHandler(value)}
							/>
						</FormControl>
					);
				}}
			</State>
		</StyletronProvider>
	));
