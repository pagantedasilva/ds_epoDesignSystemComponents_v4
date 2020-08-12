import React from 'react';
import { storiesOf } from '@storybook/react';

import { Breadcrumbs as EpoBreadcrumbs } from '../../..';
import { Link as EpoLink } from '../../..';
import { Provider as StyletronProvider } from 'styletron-react';
import { engine } from './0-breadcrumbs-info.stories';

export default {
	title: 'Breadcrumbs',
};

const values = [
	{ label: 'Link 1', url: '#' },
	{ label: 'Link 2', url: '#' },
	{ label: 'current', url: '#' },
];

// const items = values.map((item, key) => <EpoLink key={Date.now() + '-' + key} {...item}></EpoLink>);

// let expanded = false;
storiesOf('Breadcrumbs', module)
	.addParameters({
		info: {
			disable: true,
		},
	})
	.add('Breadcrumb Icon', () => (
		<StyletronProvider value={engine}>
			<EpoBreadcrumbs items={values}>
				<EpoLink url="#parent" iconBefore="home"></EpoLink>
			</EpoBreadcrumbs>
		</StyletronProvider>
	));
