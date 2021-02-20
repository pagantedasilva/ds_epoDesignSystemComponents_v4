import React from 'react';

import { DocBreadcrumbs as Breadcrumbs, IPropTypes } from './BreadcrumbsDoc';
import '@epo/css-framework-alpha/lib/index.min.css';
import { Link } from '../../Link';

export default {
	title: 'Navigation/Breadcrumbs',
	component: Breadcrumbs,
	// argTypes: { onClick: { action: 'clicked' } }
	argTypes: {
		collapse: { table: { category: 'Theming and layout' } },
		showTrailingSeparator: { table: { category: 'Theming and layout' } },
		items: { table: { category: 'Content' } },
		children: { table: { category: 'Content' } },
        'aria-attrs':       { table: { category: 'Element attributes' } },
        'data-attra':       { table: { category: 'Element attributes' } },
        id:       { table: { category: 'Element attributes' } },
        className:       { table: { category: 'Element attributes' } },
        HtmlKey:       { table: { category: 'Element attributes' } },
        HtmlRef:       { table: { category: 'Element attributes' } },
        HtmlTitle:       { table: { category: 'Element attributes' } },
        name:       { table: { category: 'Element attributes' } },
        tabIndex:       { table: { category: 'Element attributes' } },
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
				component:
					'',
			},
		},
	},
};

export const Info = ({ ...args }: IPropTypes) => {
    const myRef = React.createRef();
	return (<>
		<Breadcrumbs HtmlRef={myRef}  {...args}>
			<Link url="#parent">Home</Link>
			<Link url="#parent">Services</Link>
			<Link url="#parent">Platforms</Link>
			<Link url="#parent">Technologies</Link>
			<Link url="#parent">Prices</Link>
			<span>Current</span>
		</Breadcrumbs>
	</>)
};

export const Icon = ({ children = 'Breadcrumbs', ...args }: IPropTypes) => {
	return (<>
		<Breadcrumbs {...args}>
			<Link url="#parent" iconBefore="home"></Link>
			<Link url="#parent" >Link 1</Link>
			<Link url="#parent" >Link 2</Link>
			<span>current</span>
		</Breadcrumbs>
	</>)
};

const values = [
	{ label: 'Link 1', url: '#' },
	{ label: 'Link 2', url: '#' },
	{ label: 'Link 3', url: '#' },
	{ label: 'Link 4', url: '#' },
	{ label: 'Link 5', url: '#' },
	{ label: 'Link 6', url: '#' },
	{ label: 'Link 7', url: '#' },
	{ label: 'Link 8', url: '#' },
	{ label: 'Link 9', url: '#' },
	{ label: 'Link 10', url: '#' },
	{ label: 'Link 11', url: '#' },
];

export const Collapse = ({ children = 'Breadcrumbs', collapse = true,  ...args }: IPropTypes) => {
	return (<>
		<Breadcrumbs items={values} collapse={collapse} {...args}>
			<Link url="#parent" iconBefore="home"></Link>
		</Breadcrumbs>
	</>)
};

export const JsonItems = ({ children = 'Breadcrumbs', ...args }: IPropTypes) => {
	return (<>
		<Breadcrumbs items={values} {...args}>
			<Link url="#parent" iconBefore="home"></Link>
		</Breadcrumbs>
	</>)
};