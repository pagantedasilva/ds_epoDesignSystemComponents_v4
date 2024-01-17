/* eslint-disable no-script-url */
import React from 'react';

import { Breadcrumbs } from '..';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';
import { Link } from '../../Link';

export default {
	title: 'Navigation/Breadcrumbs/ThemeAndLayout/Links',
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

export const Links = () => {
	return (
		<div className="p-s">
			<Breadcrumbs>
				<Link href="javascript:void(0)">Home</Link>
				<Link href="javascript:void(0)">Services</Link>
				<Link href="javascript:void(0)">Platforms</Link>
				<Link href="javascript:void(0)">Technologies</Link>
			</Breadcrumbs>
		</div>
	);
};
