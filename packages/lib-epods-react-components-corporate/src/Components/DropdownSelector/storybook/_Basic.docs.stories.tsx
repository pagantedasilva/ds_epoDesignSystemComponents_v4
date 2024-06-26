import React from 'react';
import { DropdownSelector, DropdownSelectorOption } from '..';
import { DropdownSelectorProps } from '../types';

export default {
	title: 'Forms/Dropdown',
	component: DropdownSelector,
	argTypes: {
		onSelect: {
			description: 'Callback function when an option is selected',
			table: {
				type: { summary: 'function' },
			},
			action: 'selected',
		},
		children: {
			description: 'Options to be rendered inside the dropdown',
			table: {
				type: { summary: 'DropdownSelectorOption' },
			},
			control: { type: 'none' },
		},
	},
};

export const _Dropdown = ({ ...args }: DropdownSelectorProps) => {
	return (
		<div>
			<DropdownSelector {...args}>
				<DropdownSelectorOption>Option 1</DropdownSelectorOption>
				<DropdownSelectorOption>Option 2</DropdownSelectorOption>
				<DropdownSelectorOption>Option 3</DropdownSelectorOption>
				<DropdownSelectorOption defaultSelected>Option 4</DropdownSelectorOption>
			</DropdownSelector>
		</div>
	);
};
