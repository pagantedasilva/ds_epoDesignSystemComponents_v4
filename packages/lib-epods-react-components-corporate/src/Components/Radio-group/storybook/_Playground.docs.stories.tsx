import React from 'react';
import { RadioGroup } from '../index';
import { RadioGroupProps } from '../types';
import { argTypes } from './config/argTypes';

export default {
	title: 'Basics/RadioGroup',
	component: RadioGroup,
	argTypes: argTypes,
};

export const Playground = ({ size, ...args }: RadioGroupProps) => {
	const [value, setValue] = React.useState('1');
	const radioHandler = (e: any) => {
		setValue(e.target.value);
	};

	return (
		<div className="p-m">
			<RadioGroup
				{...args}
				name="option"
				value={args.value || value}
				size={size}
				onChange={radioHandler}
			></RadioGroup>
		</div>
	);
};
