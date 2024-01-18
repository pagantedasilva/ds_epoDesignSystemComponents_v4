/* eslint-disable no-script-url */
import React from 'react';

import { Breadcrumbs } from '..';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';
import { IItems } from '../types';

export default {
	title: 'Navigation/Breadcrumbs/ThemeAndLayout/JSON',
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
	},
};

export const JSON = () => {
	const values: IItems[] = [
		{ home: true, href: 'javascript:void(0)' },
		{ label: 'Services', href: 'javascript:void(0)' },
		{ label: 'Platforms', href: 'javascript:void(0)' },
		{ label: 'Technologies', href: 'javascript:void(0)' },
	];

	return (
		<div className="p-s">
			<Breadcrumbs items={values} collapse uncollapsedItems={2} />
		</div>
	);
};
