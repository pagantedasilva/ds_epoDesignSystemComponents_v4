import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { object } from '@storybook/addon-knobs';
import { Dropdown } from '../';
import { DocDropdown } from '../doc';
import { State, Store } from '@sambego/storybook-state';
import { Client as Styletron } from 'styletron-engine-atomic';
import { Button } from '../../Button';
const engine = new Styletron({ prefix: 'epo-dd-' });

export default {
	title: 'Dropdown',
	component: DocDropdown,
};

const store = new Store({
	options: [
		{ label: 'AntiqueWhite', id: '#FAEBD7' },
		{ label: 'Aqua', id: '#00FFFF' },
		{ label: 'Aquamarine', id: '#7FFFD4' },
		{ label: 'Azure', id: '#F0FFFF' },
		{ label: 'Beige', id: '#F5F5DC' },
	],
});

const valueHandler = (data: any) => {
	store.set({ options: data });
};

storiesOf('Doc|Form', module)
	.add('Dropdown test', () => (
		<StyletronProvider value={engine}>
		<State store={store}>
			{(state: any) => {
				return (
					<>
			<div style={{ width: '900px', padding: '8px' }}>
				<Dropdown
					data-attr="asdf"
					aria-label="Real label"
					name="name"
					id="id"
					preset={'select'}
					clearable
					options={state.options}
				/>
			</div>
			<Button onClick={() => valueHandler([
						{ label: 'AntiqueWhite', id: '#FAEBD7' },
						{ label: 'Aqua', id: '#00FFFF' },
					])}>lalal</Button>
					</>
				);
			}}
		</State>
		</StyletronProvider>
	));
