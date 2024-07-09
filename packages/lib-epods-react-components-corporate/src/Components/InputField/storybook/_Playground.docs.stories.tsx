import React from 'react';
import { InputField } from '..';
import { InputProps } from '../types';

export default {
	title: 'Forms/InputField',
	component: InputField,
	argTypes: {
		overrides: { table: { disable: false } },
	},
};

export const Playground = ({ ...args }: InputProps) => {
	return <InputField {...args}></InputField>;
};
