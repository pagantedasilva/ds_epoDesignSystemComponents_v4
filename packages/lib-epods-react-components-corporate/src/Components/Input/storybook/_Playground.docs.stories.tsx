import React from 'react';
import { Input } from '..';
import { InputProps } from '../types';

export default {
	title: 'Forms/Input',
	component: Input,
	argTypes: {
		overrides: { table: { disable: false } },
	},
};

export const Playground = ({ ...args }: InputProps) => {
	return <Input {...args}></Input>;
};
