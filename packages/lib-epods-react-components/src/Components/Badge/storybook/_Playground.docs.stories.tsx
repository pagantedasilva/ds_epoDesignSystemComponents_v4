import React from 'react';
import { Badge, BadgeProps } from '..';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs';
import { argTypes } from './config/argTypes';
import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';
import { examplesJson, infoDescription } from './config/DocsConfig';
export default {
	title: 'Information/Badge',
	component: Badge,
	argTypes: argTypes,
	args: {
		story: 'prod',
	},
	parameters: {
		...Decorator(Primary, ArgsTable, PRIMARY_STORY, examplesJson, infoDescription, argTypes),
	},
};

export const Playground = ({
	children = 50,
	theme,
	disabled,
	size = 'default',
	fontWeight = 'regular',
	...args
}: BadgeProps) => {
	return (
		<div className="p-m">
			<Badge theme={theme} disabled={disabled} size={size} fontWeight={fontWeight} {...args}>
				{children}
			</Badge>
		</div>
	);
};
