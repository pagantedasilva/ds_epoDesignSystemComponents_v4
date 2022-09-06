/* eslint-disable no-script-url */
import React from 'react';

import { Breadcrumbs, BreadcrumbsResponsive } from '..';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';
import { IItems } from '..';
import { Breadcrumbs as _Breadcrumbs } from '..';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';

export default {
	title: 'Experimental/Breadcrumbs Responsive Demo',
	component: Breadcrumbs,
	argTypes: {
		collapse: { table: { category: 'Options' }, defaultValue: true },
		uncollapsedItems: { table: { category: 'Options' }, defaultValue: 2 },
		items: { table: { category: 'Content' } },
		children: { table: { category: 'Content' } },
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

export const BreadcrumbsResponsiveDemo = () => {

	const values: IItems[] = [
		{ home: true, href: 'javascript:void(0)' },
		{ label: 'Services', href: 'javascript:void(0)' },
		{ label: 'Platforms', href: 'javascript:void(0)' },
		{ label: 'Technologies', href: 'javascript:void(0)' },
		{ label: 'Whats so hard to add an aria-label?', href: 'javascript:void(0)' },
	];

	return (
		<div className="p-s">
			<BreadcrumbsResponsive items={values} collapse uncollapsedItems={2} />
		</div>
	);
};