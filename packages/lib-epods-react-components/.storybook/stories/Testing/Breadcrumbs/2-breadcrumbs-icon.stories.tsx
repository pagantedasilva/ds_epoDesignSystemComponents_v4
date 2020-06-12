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
	{ label: 'Link one 1', url: 'https://www.wikipedia.org' },
	{ label: 'Link two 2', url: '#' },
	{ label: 'Link three 3', url: '#' },
	{ label: 'Link two 3', url: '#' },
	{ label: 'Link two', url: '#' },
];

// const items = values.map((item, key) => <EpoLink key={Date.now() + '-' + key} {...item}></EpoLink>);

// let expanded = false;
storiesOf('Breadcrumbs', module).add('Breadcrumb Icon', () => (
	<StyletronProvider value={engine}>
		<EpoBreadcrumbs items={values} collapse>
			<EpoLink url="#parent" iconBefore="home"></EpoLink>
			{/* {items}
			<span>Current</span> */}
		</EpoBreadcrumbs>
	</StyletronProvider>
));
