import React from 'react';
import { storiesOf } from '@storybook/react';
import { Breadcrumbs as EpoBreadcrumbs } from '../../';
import { Link as EpoLink } from '../../../Link';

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
		<EpoBreadcrumbs items={values}>
			<EpoLink url="#parent" iconBefore="home"></EpoLink>
		</EpoBreadcrumbs>
));
