import React from 'react';

import { DocBreadcrumbs as Breadcrumbs, IPropTypes } from './BreadcrumbsDoc';
import '@epo/css-framework/lib/index.min.css';
import { Link } from '../../Link';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';
import { Theme, useStyletron } from '../../../Themes';
import { MIcon } from '../../Icon';
import { IItems } from '..';

export default {
	title: 'Navigation/Breadcrumbs',
	component: Breadcrumbs,
	// argTypes: { onClick: { action: 'clicked' } }
	argTypes: {
		collapse: { table: { category: 'Theming and layout' } },
		showTrailingSeparator: { table: { category: 'Theming and layout' } },
		uncollapsedItems: { table: { category: 'Theming and layout' } },
		items: { table: { category: 'Content' } },
		children: { table: { category: 'Content' } },
		...getStorybookBaseTableConfig,
		id: { table: { disable: true } },
		ref: { table: { disable: true } },
	},
	parameters: {
		actions: {
			//argTypesRegex: '^on.*',
			//handles: ['mouseover', 'click .btn'],
		},
		docs: {
			source: {
				// type: 'code' // It shows all code of story not only the button definition
			},
			description: {
				component: '',
			},
		},
	},
};

export const Info = ({ ...args }: IPropTypes) => {
	const myRef = React.createRef();
	return (
		<>
			<Breadcrumbs {...args}>
				<Link href="javascript:void(0)">Home</Link>
				<Link href="javascript:void(0)">Services</Link>
				<Link href="javascript:void(0)">Platforms</Link>
				<Link href="javascript:void(0)">Technologies</Link>
				<Link href="javascript:void(0)">Prices</Link>
				<span>Current</span>
			</Breadcrumbs>
		</>
	);
};

export const Icon = ({ children = 'Breadcrumbs', ...args }: IPropTypes) => {
	return (
		<>
			<Breadcrumbs {...args}>
				<Link href="javascript:void(0)" iconBefore="home" className="icon-small text-brand-light" />
				<Link href="javascript:void(0)">Link 1</Link>
				<Link href="javascript:void(0)">Link 2</Link>
				<span>current</span>
			</Breadcrumbs>
		</>
	);
};

const values: IItems[] = [
	{ home: true, href: 'javascript:void(0)' },
	{ label: 'Link 1', href: 'javascript:void(0)' },
	{ label: 'Link 2', href: 'javascript:void(0)' },
	{ icon: 'search', label: 'Link 3', href: 'javascript:void(0)' },
	{ label: 'Link 4', href: 'javascript:void(0)' },
	{ label: 'Link 5', href: 'javascript:void(0)' },
	{ label: 'Link 6', href: 'javascript:void(0)' },
];

export const Collapse = ({ children = 'Breadcrumbs', collapse = true, ...args }: IPropTypes) => {
	return (
		<>
			<Breadcrumbs items={values} collapse={collapse} />
		</>
	);
};

export const JsonItems = ({ children = 'Breadcrumbs', ...args }: IPropTypes) => {
	return (
		<>
			<Breadcrumbs items={values} />
		</>
	);
};
