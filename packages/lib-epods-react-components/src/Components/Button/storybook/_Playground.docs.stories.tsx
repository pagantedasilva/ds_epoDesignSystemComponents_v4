import React from 'react';

import { Button, ButtonProps } from '..';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { argTypes } from './config/argTypes'
import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';
import { examplesJson, infoDescription } from './config/DocsConfig'

export default {
	title: 'Basics/Button',
	component: Button,
	argTypes: argTypes,
	args: {
		story: "prod"
	},
	parameters: {
		...Decorator(Primary, ArgsTable, PRIMARY_STORY, examplesJson, infoDescription, argTypes)
	},
};

export const PlaygroundLite = ({ children, ...args }: ButtonProps) => (
	<div className="p-m">
		<Button {...args}>{children}</Button>
	</div>
);
