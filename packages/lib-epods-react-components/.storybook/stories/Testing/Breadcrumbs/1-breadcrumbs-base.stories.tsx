import React from 'react';
import { storiesOf } from '@storybook/react';

import { Breadcrumbs as EpoBreadcrumbs } from '../../../../src';
import { Link as EpoLink } from '../../../../src';
import { Provider as StyletronProvider } from 'styletron-react';

import { text } from '@storybook/addon-knobs';

import { engine } from '../../0-Welcome.stories';

export default {
	title: 'Breadcrumbs',
};

const values = [
	{ label: 'Link 1', url: 'https://www.wikipedia.org' },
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
storiesOf('Breadcrumbs', module).add('Breadcrumb Base', () => (
	<StyletronProvider value={engine}>
		<EpoBreadcrumbs items={values} collapse collapseItems={5}>
			{/* {items} */}
			{/* <span>Current</span> */}
		</EpoBreadcrumbs>
	</StyletronProvider>
));
