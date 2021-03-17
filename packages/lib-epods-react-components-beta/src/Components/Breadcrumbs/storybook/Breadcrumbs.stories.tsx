import React from 'react';

import { DocBreadcrumbs as Breadcrumbs, IPropTypes } from './BreadcrumbsDoc';
import '@epo/css-framework-alpha/lib/index.min.css';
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
		id: { table: { category: 'Root item properties' } },
		ref: { table: { category: 'Root item properties' } },
		'aria-attr': { table: { category: 'Root item properties' } },
		ariaLabel: { table: { category: 'Root item properties' } },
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
				<Link href="#parent">Home</Link>
				<Link href="#parent">Services</Link>
				<Link href="#parent">Platforms</Link>
				<Link href="#parent">Technologies</Link>
				<Link href="#parent">Prices</Link>
				<span>Current</span>
			</Breadcrumbs>
		</>
	);
};

export const Icon = ({ children = 'Breadcrumbs', ...args }: IPropTypes) => {
	return (
		<>
			<Breadcrumbs {...args}>
				<Link href="#parent" iconBefore="home" className="icon-small text-brand-light" />
				<Link href="#parent">Link 1</Link>
				<Link href="#parent">Link 2</Link>
				<span>current</span>
			</Breadcrumbs>
		</>
	);
};

const values: IItems[] = [
	{ home: true, url: '#' },
	{ label: 'Link 1', url: '#' },
	{ label: 'Link 2', url: '#' },
	{ icon: 'search', label: 'Link 3', url: '#' },
	{ label: 'Link 4', url: '#' },
	{ label: 'Link 5', url: '#' },
	{ label: 'Link 6', url: '#' },
	{ label: 'Link 7', url: '#' },
	{ label: 'Link 8', url: '#' },
	{ label: 'Link 9', url: '#' },
	{ label: 'Link 10', url: '#' },
	{ label: 'Link 11', url: '#' },
];

export const Collapse = ({ children = 'Breadcrumbs', collapse = true, ...args }: IPropTypes) => {
	return (
		<>
			<Breadcrumbs items={values} collapse={collapse} {...args} />
		</>
	);
};

export const JsonItems = ({ children = 'Breadcrumbs', ...args }: IPropTypes) => {
	return (
		<>
			<Breadcrumbs items={values} {...args} />
		</>
	);
};
