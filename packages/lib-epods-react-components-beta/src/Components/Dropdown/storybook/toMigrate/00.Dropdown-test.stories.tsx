import React from 'react';
import { storiesOf } from '@storybook/react';

import { Dropdown } from '../..';
import { DocDropdown } from '../../doc';
import { State, Store } from '@sambego/storybook-state';
import { Button } from '../../../Button';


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

storiesOf('Form/Dropdown', module)
	.add('Dropdown test', () => (
		<>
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
				<br />
			<Button onClick={() => valueHandler([
						{ label: 'AntiqueWhite', id: '#FAEBD7' },
						{ label: 'Aqua', id: '#00FFFF' },
					])}>Change options from external event</Button>
			</div>
					</>
				);
			}}
		</State>
		</>
	));
