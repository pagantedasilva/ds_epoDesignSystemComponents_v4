import React from 'react';
import { Textarea } from '..';
import { argTypes } from './config/argTypes';
//TODO change for new input component
import { Input } from '@epo/epods-react-components/src/Components/Input';
import { TextareaProps } from '../types';
import { Label } from '../partials/label';
import { Tooltip } from '../partials/tooltip';

export default {
	title: 'Forms/Textarea',
	component: Textarea,
	argTypes: argTypes,
	args: {
		story: 'prod',
	},
};

export const Playground = ({ label, ...args }: TextareaProps) => {
	return (
		<div style={{ width: '200px' }}>
			<Textarea {...args} label={label}>
				<Input aria-label="Input label" id="hello-input"></Input>
			</Textarea>
			<Textarea
				{...args}
				label={
					<>
						<Label>Label</Label>
						<Tooltip>with Tooltip</Tooltip>
					</>
				}
			>
				<Input aria-label="Input label 2" id="hello-input-2"></Input>
			</Textarea>
		</div>
	);
};
