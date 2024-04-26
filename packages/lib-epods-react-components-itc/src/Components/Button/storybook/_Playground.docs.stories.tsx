import React from 'react';
import { Button, ButtonProps } from '..';
import { argTypes } from './config/argTypes';

export default {
	title: 'Basics/Button',
	component: Button,
	argTypes: argTypes,
	args: {
		story: "prod"
	},
};

export const PlaygroundLite = (args: ButtonProps) => {	
    const { children, ...rest } = args
	return (
	<div className="p-m">
		<Button {...rest}>{children}</Button>
	</div>
)};
