import { ArgsTable, PRIMARY_STORY, Primary } from '@storybook/addon-docs';
import React from 'react';
import { Breadcrumbs, BreadcrumbsProps } from '..';
import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';
import { examplesJson, infoDescription } from './config/DocsConfig';
import { argTypes } from './config/argTypes';
import { IItems } from '../types';

export default {
	title: 'Navigation/Breadcrumbs',
	component: Breadcrumbs,
	argTypes: argTypes,
	args: {
		story: 'prod',
	},
	parameters: {
		...Decorator(Primary, ArgsTable, PRIMARY_STORY, examplesJson, infoDescription, argTypes),
	},
};
export const PlaygroundLite = ({
	items = [
		{ label: 'Home', href: 'javascript:void(0)' },
		{ label: 'Services', href: 'javascript:void(0)' },
		{ label: 'Technologies', href: 'javascript:void(0)' },
		{ label: 'Prices', href: 'javascript:void(0)' },
		{ label: 'Offers', href: 'javascript:void(0)' },
		{ label: 'Current' },
	],
	displayHomeIcon,
	...args
}: BreadcrumbsProps & { displayHomeIcon?: boolean }) => {
	const newItems = displayHomeIcon ? [{ home: true, href: 'javascript:void(0)' }, ...items.slice(1)] : items;
	const values: IItems[] = [
		{ home: true, href: '#parent' },
		{ label: 'Link 1', href: '#parent' },
		{ label: 'Link 2', href: '#parent' },
		{ icon: 'search', label: 'Link 3', href: '#parent' },
		{ label: 'Link 4', href: '#parent' },
		{ label: 'Link 5', href: '#parent' },
		{ label: 'Link 6', href: '#parent' },
	];
	return (
		<div className="p-s">
			<Breadcrumbs items={values} collapsePopover={true} collapse />
		</div>
	);
};
