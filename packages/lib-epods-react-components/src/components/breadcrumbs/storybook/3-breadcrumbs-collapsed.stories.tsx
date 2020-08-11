import React from 'react';
import { storiesOf } from '@storybook/react';

import { Breadcrumbs as EpoBreadcrumbs } from '../';
import { Link } from '../../..';
import { Provider as StyletronProvider } from 'styletron-react';

import { Client as Styletron } from 'styletron-engine-atomic';
import { engine } from './0-breadcrumbs-info.stories';

export default {
	title: 'Breadcrumbs',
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

// TODO: Commented line because of a logic change
// const items = values.map((item, key) => <EpoLink key={Date.now() + '-' + key} {...item}></EpoLink>);

// let expanded = false;
storiesOf('Breadcrumbs', module)
	.addParameters({
		info: {
			disable: true,
		},
	})
	.add('Breadcrumb collapsed', () => (
		<StyletronProvider value={engine}>
			<EpoBreadcrumbs items={values} collapse>
				<Link url="#parent" iconBefore="home"></Link>
			</EpoBreadcrumbs>
			<br />
			<br />
			<EpoBreadcrumbs items={values} collapse></EpoBreadcrumbs>
		</StyletronProvider>
	));
