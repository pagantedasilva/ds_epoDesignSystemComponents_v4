import React from 'react';

import { Breadcrumbs, BreadcrumbsProps } from '..';

import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { argTypes } from './config/argTypes'
import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';
import { examplesJson, infoDescription } from './config/DocsConfig'
export default {
	title: 'Navigation/Breadcrumbs',
	component: Breadcrumbs,
	argTypes: argTypes,
	args: {
		story: "prod"
	},
	parameters: {
		...Decorator(Primary, ArgsTable, PRIMARY_STORY, examplesJson, infoDescription, argTypes)
	},
};
export const PlaygroundLite = ({
	items = [
		{ label: 'Home' },
		{ label: 'Services' },
		{ label: 'Technologies' },
		{ label: 'Prices' },
		{ label: 'Offers' },
		{ label: 'Current' },
	],
	displayHomeIcon,
	...args
}: BreadcrumbsProps & { displayHomeIcon?: boolean }) => {
	const newItems = displayHomeIcon ? [{ home: true, href: 'javascript:void(0)' }, ...items.slice(1)] : items;

	return (
		<div className="p-s">
			<Breadcrumbs items={newItems} {...args}></Breadcrumbs>
		</div>
	);
};
