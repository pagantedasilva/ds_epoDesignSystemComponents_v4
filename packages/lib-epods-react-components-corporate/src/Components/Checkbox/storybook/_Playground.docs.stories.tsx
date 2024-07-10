import React from 'react';
import { Checkbox } from '../index';
import { CheckboxProps } from '../types';
import { argTypes } from './config/argTypes';

export default {
	title: 'Basics/Checkbox',
	component: Checkbox,
	argTypes: argTypes,
	args: {
		story: 'prod',
	},
};

export const PlaygroundLite = ({ children, ...args }: CheckboxProps) => {
	const [value, setValue] = React.useState(false);
	return (
		<div
			className="p-m my-0"
			style={{
				width: 'fit-content',
			}}
		>
			<Checkbox
				{...args}
				checked={value}
				onChange={(e: any) => {
					setValue(e.target.checked);
				}}
			>
				This is a checkbox!
			</Checkbox>
		</div>
	);
};
