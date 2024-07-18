import React from 'react';
import { argTypes } from './config/argTypes';
import { Input } from '..';
import { Input as BaseWebInput } from 'baseui/input';
import { InputProps } from '../types';

export default {
	title: 'Forms/Input',
	component: Input,
	argTypes: argTypes,
};

export const Playground = ({ ...args }: InputProps) => {
	return (
		<div style={{ width: '200px' }}>
			<Input {...args}></Input>
		</div>
	);
};
