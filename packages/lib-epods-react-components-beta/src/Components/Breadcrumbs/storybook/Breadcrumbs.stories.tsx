import React from 'react';

import { DocBreadcrumbs as Breadcrumbs, IPropTypes } from './BreadcrumbsDoc';
import '@epo/css-framework-alpha/lib/index.min.css';
import { Link } from '../../Link';

export default {
	title: 'Components/Navigation/Breadcrumbs',
	component: Breadcrumbs,
	// argTypes: { onClick: { action: 'clicked' } }
	argTypes: {
		collapse: { table: { category: 'Theming and layout' } },
		showTrailingSeparator: { table: { category: 'Theming and layout' } },
		items: { table: { category: 'Content' } },
		children: { table: { category: 'Content' } },
		name: { table: { category: 'HTML attributes' } },
		ariaLabel: { table: { category: 'HTML attributes' } },
		className: { table: { category: 'HTML attributes' } },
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
					'Breadcrumbss provide cues for actions and events. These fundamental components allow users to process actions or navigate an experience.',
			},
		},
	},
};

export const Info = ({ children = 'Breadcrumbs', ...args }: IPropTypes) => {
	return (<>
		<Breadcrumbs {...args}>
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
		<Breadcrumbs>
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

export const Collapse = ({ children = 'Breadcrumbs', ...args }: IPropTypes) => {
	return (<>
		<Breadcrumbs items={values} collapse>
			<Link url="#parent" iconBefore="home"></Link>
		</Breadcrumbs>
	</>)
};

export const JsonItems = ({ children = 'Breadcrumbs', ...args }: IPropTypes) => {
	return (<>
		<Breadcrumbs items={values}>
			<Link url="#parent" iconBefore="home"></Link>
		</Breadcrumbs>
	</>)
};