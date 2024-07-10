import React from 'react';
import { FormControl } from '..';
import { argTypes } from './config/argTypes';
//TODO change for new input component
import { Input } from '@epo/epods-react-components/src/Components/Input';
import { FormControlProps } from '../types';

export default {
	title: 'Forms/FormControl',
	component: FormControl,
	argTypes: argTypes,
	args: {
		story: 'prod',
	},
};

export const Playground = ({ ...args }: FormControlProps) => {
	return (
		<div style={{ width: '200px' }}>
			<FormControl {...args}>
				<Input></Input>
			</FormControl>
		</div>
	);
};
