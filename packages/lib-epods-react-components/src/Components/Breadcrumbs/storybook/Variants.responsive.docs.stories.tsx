/* eslint-disable no-script-url */
import { ArgsTable, PRIMARY_STORY, Primary } from '@storybook/addon-docs';
import React from 'react';
import { Breadcrumbs, BreadcrumbsProps } from '..';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';

export default {
	title: 'Navigation/Breadcrumbs/Variants/Breadcrumbs Responsive',
	component: Breadcrumbs,
	argTypes: {
		collapse: { table: { category: 'Options', disable: true }, defaultValue: true },
		uncollapsedItems: { table: { category: 'Options', disable: true }, defaultValue: 2 },
		id: { table: { disable: true } },
		ref: { table: { disable: true } },
		displayHomeIcon: {
			control: { type: 'boolean' },
			table: { category: 'Non-properties' },
		},
		...getStorybookBaseTableConfig,
		'root-ref': { table: { disable: true } },
		'root-role': { table: { disable: true } },
		'root-tabindex': { table: { disable: true } },
		'root-props': { table: { disable: true } },
	},
	parameters: {
		docs: {
			source: {
				type: 'code', // It shows all code of story not only the button definition
				code: ``,
			},
			page: () => (
				<div className="docstable">
					<style>{playgroundStyles}</style>
					<Primary />
					<ArgsTable story={PRIMARY_STORY} />
				</div>
			),
		},
	},
};

export const BreadcrumbsResponsive = ({ displayHomeIcon }: { displayHomeIcon?: boolean }) => {
	const items = [
		{ label: 'Home', href: 'javascript:void(0)' },
		{ label: 'Services', href: 'javascript:void(0)' },
		{ label: 'Technologies', href: 'javascript:void(0)' },
		{ label: 'Prices', href: 'javascript:void(0)' },
		{ label: 'Offers', href: 'javascript:void(0)' },
		{ label: 'Current' },
	];
	const newItems = displayHomeIcon ? [{ home: true, href: 'javascript:void(0)' }, ...items.slice(1)] : items;

	return (
		<div className="p-s">
			<Breadcrumbs collapsePopover collapse items={newItems}></Breadcrumbs>
		</div>
	);
};
