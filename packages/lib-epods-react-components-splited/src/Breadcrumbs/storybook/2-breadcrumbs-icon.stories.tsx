import React from 'react';
import { storiesOf } from '@storybook/react';

import { Breadcrumbs } from '../';
import { Link } from '../../Link';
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
storiesOf('Navigation/Breadcrumbs', module).add('Breadcrumb Icon', () => (
	<StyletronProvider value={engine}>
		<Breadcrumbs items={values}>
			<Link url="#parent" iconBefore="home"></Link>
		</Breadcrumbs>
	</StyletronProvider>
));
