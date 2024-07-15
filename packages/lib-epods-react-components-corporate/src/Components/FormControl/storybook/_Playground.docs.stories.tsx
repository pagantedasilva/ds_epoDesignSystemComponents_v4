import React from 'react';
import { FormControl } from '..';
import { argTypes } from './config/argTypes';
//TODO change for new input component
import { Input } from '@epo/epods-react-components/src/Components/Input';
import { FormControlProps } from '../types';
import { Label } from '../partials/label';
import { Tooltip } from '../partials/tooltip';

export default {
	title: 'Forms/FormControl',
	component: FormControl,
	argTypes: argTypes,
	args: {
		story: 'prod',
	},
};

export const Playground = ({ label, ...args }: FormControlProps) => {
	return (
		<div style={{ width: '200px' }}>
			<FormControl {...args} label={label}>
				<Input></Input>
			</FormControl>
			<FormControl
				{...args}
				label={
					<>
						<Label>Label</Label>
						<Tooltip>with Tooltip</Tooltip>
					</>
				}
			>
				<Input id="id-input"></Input>
			</FormControl>
		</div>
	);
};
